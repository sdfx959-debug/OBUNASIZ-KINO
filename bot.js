import { Bot, Keyboard, InlineKeyboard } from 'grammy';
import { config } from './config.js';
import { locales } from './locales.js';
import {
  initDb,
  getUser,
  saveUser,
  updateUserLanguage,
  getAllUsers,
  getUsersCount,
  getMovie,
  searchMovies,
  addMovie,
  deleteMovie,
  getMoviesCount,
  getChannels,
  addChannel,
  removeChannel
} from './database.js';

if (!config.botToken || config.botToken === 'YOUR_BOT_TOKEN_HERE') {
  console.error("FATAL ERROR: BOT_TOKEN is not defined or is placeholder in .env file.");
  process.exit(1);
}

const bot = new Bot(config.botToken);

// In-memory admin state tracking
const adminStates = {};

// Keyboard helper functions
function getLanguageKeyboard() {
  return new InlineKeyboard()
    .text("🇺🇿 O'zbekcha", "set_lang_uz")
    .text("🇷🇺 Русский", "set_lang_ru")
    .row()
    .text("🇬🇧 English", "set_lang_en");
}

function getMainMenuKeyboard(lang) {
  const t = locales[lang] || locales['uz'];
  return new Keyboard()
    .text(t.btn_search).row()
    .text(t.btn_about).text(t.btn_lang)
    .resized();
}

function getAdminKeyboard(lang) {
  const t = locales[lang] || locales['uz'];
  return new Keyboard()
    .text(t.admin_btn_add).text(t.admin_btn_del).row()
    .text(t.admin_btn_stats).text(t.admin_btn_channels).row()
    .text(t.admin_btn_broadcast).row()
    .text("🏠 Asosiy menyu / Main Menu")
    .resized();
}

// Bot logic helpers
async function sendLanguageSelection(ctx) {
  await ctx.reply("Assalomu alaykum! Bot tilini tanlang:\n\nSelect the bot language:\n\nВыберите язык бота:", {
    reply_markup: getLanguageKeyboard(),
  });
}

async function verifySubscription(ctx, userId) {
  // Admin is always verified
  if (userId === config.adminId) return true;

  const channels = await getChannels();
  if (channels.length === 0) return true;

  for (const ch of channels) {
    try {
      const member = await ctx.api.getChatMember(`@${ch.username}`, userId);
      const allowed = ['member', 'administrator', 'creator'];
      if (!allowed.includes(member.status)) {
        return false;
      }
    } catch (e) {
      console.error(`Error checking subscription for @${ch.username} (User ${userId}):`, e.message);
      // In case of error (e.g. channel not found or bot not admin), treat as not joined
      return false;
    }
  }
  return true;
}

async function sendSubscriptionRequired(ctx, lang) {
  const t = locales[lang] || locales['uz'];
  const channels = await getChannels();
  
  const keyboard = new InlineKeyboard();
  
  channels.forEach((ch, idx) => {
    keyboard.url(`📢 ${idx + 1}-kanal`, `https://t.me/${ch.username}`).row();
  });
  
  keyboard.text(t.btn_verify, "verify_sub");
  
  await ctx.reply(t.must_subscribe, {
    reply_markup: keyboard,
    parse_mode: "Markdown"
  });
}

async function sendMovie(ctx, movie, lang) {
  try {
    if (movie.file_type === 'video') {
      await ctx.replyWithVideo(movie.file_id, { caption: movie.caption });
    } else if (movie.file_type === 'photo') {
      await ctx.replyWithPhoto(movie.file_id, { caption: movie.caption });
    } else if (movie.file_type === 'document') {
      await ctx.replyWithDocument(movie.file_id, { caption: movie.caption });
    } else {
      await ctx.reply(movie.caption || 'Movie found');
    }
  } catch (err) {
    console.error(`Error sending movie for code ${movie.code}:`, err.message);
    const errorMsg = lang === 'uz' ? "Kino faylini yuborishda xatolik yuz berdi. Iltimos, keyinroq urunib ko'ring." : 
                     lang === 'ru' ? "Произошла ошибка при отправке файла фильма. Пожалуйста, попробуйте позже." :
                     "An error occurred while sending the movie file. Please try again later.";
    await ctx.reply(errorMsg);
  }
}

function getMovieTitle(movie) {
  let title = '';
  if (movie.caption) {
    title = movie.caption.split('\n')[0].trim();
  }
  if (!title) {
    title = `Kino`;
  }
  if (title.length > 30) {
    title = title.substring(0, 27) + '...';
  }
  return `🎬 ${title} [${movie.code}]`;
}

// Helper to check button translation matches
const matchBtn = (key) => {
  return [locales.uz[key], locales.ru[key], locales.en[key]];
};

// 1. MIDDLEWARE: Access Control, Language & Subscription check
bot.use(async (ctx, next) => {
  const userId = ctx.from?.id;
  if (!userId) return;

  const text = ctx.message?.text || '';
  const data = ctx.callbackQuery?.data || '';

  // Bypass for Admin operations
  if (userId === config.adminId) {
    return await next();
  }

  // Bypass for /start and choosing language callback
  if (text.startsWith('/start') || data.startsWith('set_lang_')) {
    return await next();
  }

  // Fetch user from database
  const user = await getUser(userId);

  // If user has not chosen a language, force language selection
  if (!user) {
    return await sendLanguageSelection(ctx);
  }

  const lang = user.language || 'uz';
  ctx.state = ctx.state || {};
  ctx.state.lang = lang;
  ctx.state.user = user;

  // Bypass subscription check when clicking the check/verify button itself
  if (data === 'verify_sub') {
    return await next();
  }

  // Check mandatory subscription
  const isSubscribed = await verifySubscription(ctx, userId);
  if (!isSubscribed) {
    return await sendSubscriptionRequired(ctx, lang);
  }

  await next();
});

// 2. HANDLERS: Start Command
bot.command('start', async (ctx) => {
  const userId = ctx.from.id;
  const username = ctx.from.username || '';
  
  // Reset any admin states
  if (adminStates[userId]) delete adminStates[userId];

  const user = await getUser(userId);
  if (!user) {
    await sendLanguageSelection(ctx);
  } else {
    const isSubscribed = await verifySubscription(ctx, userId);
    const lang = user.language || 'uz';
    if (!isSubscribed) {
      await sendSubscriptionRequired(ctx, lang);
    } else {
      const t = locales[lang];
      await ctx.reply(`${t.welcome}\n\n${t.main_menu}`, {
        reply_markup: getMainMenuKeyboard(lang)
      });
    }
  }
});

// 3. HANDLERS: Admin Command
bot.command('admin', async (ctx) => {
  const userId = ctx.from.id;
  if (userId !== config.adminId) return;

  // Clear any existing admin states
  delete adminStates[userId];

  const usersCount = await getUsersCount();
  const moviesCount = await getMoviesCount();
  const t = locales['uz']; // default admin to uzbek

  const welcomeText = t.admin_welcome
    .replace('{users}', usersCount)
    .replace('{movies}', moviesCount);

  await ctx.reply(welcomeText, {
    reply_markup: getAdminKeyboard('uz'),
    parse_mode: "Markdown"
  });
});

// 4. CALLBACKS: Language Selection
bot.callbackQuery(/^set_lang_(uz|ru|en)$/, async (ctx) => {
  const lang = ctx.match[1];
  const userId = ctx.from.id;
  const username = ctx.from.username || '';

  // Save or update user
  await saveUser(userId, username, lang);
  await ctx.answerCallbackQuery();
  
  const t = locales[lang];
  await ctx.reply(t.lang_changed);

  const isSubscribed = await verifySubscription(ctx, userId);
  if (!isSubscribed) {
    await sendSubscriptionRequired(ctx, lang);
  } else {
    await ctx.reply(t.main_menu, {
      reply_markup: getMainMenuKeyboard(lang)
    });
  }
});

// 5. CALLBACKS: Verify subscription status
bot.callbackQuery("verify_sub", async (ctx) => {
  const userId = ctx.from.id;
  const user = await getUser(userId);
  const lang = user ? user.language : 'uz';
  const t = locales[lang];

  const isSubscribed = await verifySubscription(ctx, userId);
  if (isSubscribed) {
    await ctx.answerCallbackQuery({ text: t.subscribe_success });
    await ctx.reply(t.subscribe_success, {
      reply_markup: getMainMenuKeyboard(lang)
    });
  } else {
    await ctx.answerCallbackQuery({
      text: t.subscribe_fail,
      show_alert: true
    });
  }
});

// 5b. CALLBACKS: Send movie selected from search results
bot.callbackQuery(/^m:(.+)$/, async (ctx) => {
  const code = ctx.match[1];
  const user = await getUser(ctx.from.id);
  const lang = user ? user.language : 'uz';
  const t = locales[lang];

  const movie = await getMovie(code);
  if (movie) {
    await sendMovie(ctx, movie, lang);
  } else {
    await ctx.reply(t.movie_not_found);
  }
  await ctx.answerCallbackQuery();
});

// 6. ADMIN BUTTONS HEARS
bot.hears(matchBtn('admin_btn_add'), async (ctx) => {
  if (ctx.from.id !== config.adminId) return;
  adminStates[ctx.from.id] = { action: 'adding_code' };
  
  await ctx.reply(locales.uz.admin_add_code, {
    reply_markup: new Keyboard().text(locales.uz.cancel).resized()
  });
});

bot.hears(matchBtn('admin_btn_del'), async (ctx) => {
  if (ctx.from.id !== config.adminId) return;
  adminStates[ctx.from.id] = { action: 'deleting_code' };
  
  await ctx.reply(locales.uz.admin_del_code, {
    reply_markup: new Keyboard().text(locales.uz.cancel).resized()
  });
});

bot.hears(matchBtn('admin_btn_stats'), async (ctx) => {
  if (ctx.from.id !== config.adminId) return;
  
  const users = await getUsersCount();
  const movies = await getMoviesCount();
  const channels = await getChannels();
  
  let statsText = `📊 *Bot statistikasi:*\n\n`;
  statsText += `👥 Jami foydalanuvchilar: *${users}*\n`;
  statsText += `🎬 Jami kinolar: *${movies}*\n`;
  statsText += `📢 Majburiy kanallar: *${channels.length}* ta\n`;
  
  await ctx.reply(statsText, { parse_mode: "Markdown" });
});

bot.hears(matchBtn('admin_btn_channels'), async (ctx) => {
  if (ctx.from.id !== config.adminId) return;
  
  const channels = await getChannels();
  const chList = channels.length > 0 
    ? channels.map((c, i) => `${i+1}. @${c.username}`).join('\n')
    : "Kanallar yo'q.";
    
  const text = locales.uz.admin_channels_list.replace('{channels}', chList);
  
  await ctx.reply(text, {
    parse_mode: "Markdown",
    reply_markup: new Keyboard().text(locales.uz.cancel).resized()
  });
  
  adminStates[ctx.from.id] = { action: 'managing_channels' };
});

bot.hears(matchBtn('admin_btn_broadcast'), async (ctx) => {
  if (ctx.from.id !== config.adminId) return;
  
  adminStates[ctx.from.id] = { action: 'broadcasting' };
  await ctx.reply(locales.uz.admin_send_broadcast, {
    reply_markup: new Keyboard().text(locales.uz.cancel).resized()
  });
});

bot.hears(matchBtn('cancel'), async (ctx) => {
  if (ctx.from.id !== config.adminId) return;
  delete adminStates[ctx.from.id];
  await ctx.reply(locales.uz.cancelled, {
    reply_markup: getAdminKeyboard('uz')
  });
});

bot.hears("🏠 Asosiy menyu / Main Menu", async (ctx) => {
  const user = await getUser(ctx.from.id);
  const lang = user ? user.language : 'uz';
  await ctx.reply(locales[lang].main_menu, {
    reply_markup: getMainMenuKeyboard(lang)
  });
});

// 7. GENERIC MESSAGES HANDLER
bot.on('message', async (ctx) => {
  const userId = ctx.from.id;
  const text = ctx.message.text || '';

  // A. Admin state workflow
  if (userId === config.adminId && adminStates[userId]) {
    const state = adminStates[userId];

    if (text === locales.uz.cancel) {
      delete adminStates[userId];
      return await ctx.reply(locales.uz.cancelled, {
        reply_markup: getAdminKeyboard('uz')
      });
    }

    if (state.action === 'adding_code') {
      const code = text.trim();
      if (!code) {
        return await ctx.reply("Iltimos, faqat matn formatida kod yuboring.");
      }

      const existing = await getMovie(code);
      if (existing) {
        return await ctx.reply(locales.uz.admin_code_exists);
      }

      adminStates[userId] = { action: 'adding_media', data: { code } };
      return await ctx.reply(locales.uz.admin_send_media, {
        reply_markup: new Keyboard().text(locales.uz.cancel).resized()
      });
    }

    if (state.action === 'adding_media') {
      const code = state.data.code;
      let fileId = '';
      let fileType = 'text';
      let caption = ctx.message.caption || ctx.message.text || '';

      if (ctx.message.video) {
        fileId = ctx.message.video.file_id;
        fileType = 'video';
      } else if (ctx.message.photo) {
        fileId = ctx.message.photo[ctx.message.photo.length - 1].file_id;
        fileType = 'photo';
      } else if (ctx.message.document) {
        fileId = ctx.message.document.file_id;
        fileType = 'document';
      } else if (ctx.message.text) {
        fileId = '';
        fileType = 'text';
        caption = ctx.message.text;
      } else {
        return await ctx.reply("Ruxsat berilmagan media turi. Video, Rasm, Hujjat yoki oddiy matn yuboring.");
      }

      await addMovie(code, fileId, fileType, caption);
      delete adminStates[userId];

      return await ctx.reply(
        locales.uz.admin_add_success.replace('{code}', code),
        {
          reply_markup: getAdminKeyboard('uz'),
          parse_mode: "Markdown"
        }
      );
    }

    if (state.action === 'deleting_code') {
      const code = text.trim();
      const movie = await getMovie(code);
      if (!movie) {
        return await ctx.reply(locales.uz.admin_del_not_found);
      }

      await deleteMovie(code);
      delete adminStates[userId];

      return await ctx.reply(
        locales.uz.admin_del_success.replace('{code}', code),
        {
          reply_markup: getAdminKeyboard('uz'),
          parse_mode: "Markdown"
        }
      );
    }

    if (state.action === 'managing_channels') {
      const input = text.trim();
      const match = input.match(/^([+-])@?([a-zA-Z0-9_]{5,32})$/);

      if (!match) {
        return await ctx.reply(locales.uz.admin_channel_invalid);
      }

      const operation = match[1];
      const username = match[2];

      if (operation === '+') {
        await addChannel(username);
        await ctx.reply(locales.uz.admin_channel_added.replace('{username}', username));
      } else {
        await removeChannel(username);
        await ctx.reply(locales.uz.admin_channel_removed.replace('{username}', username));
      }

      const channels = await getChannels();
      const chList = channels.length > 0
        ? channels.map((c, i) => `${i+1}. @${c.username}`).join('\n')
        : "Kanallar yo'q.";

      const chText = locales.uz.admin_channels_list.replace('{channels}', chList);

      return await ctx.reply(chText, {
        parse_mode: "Markdown",
        reply_markup: new Keyboard().text(locales.uz.cancel).resized()
      });
    }

    if (state.action === 'broadcasting') {
      delete adminStates[userId];

      await ctx.reply(locales.uz.admin_broadcast_started);

      const users = await getAllUsers();
      let success = 0;
      let failed = 0;

      for (const u of users) {
        try {
          await ctx.api.copyMessage(u.telegram_id, ctx.chat.id, ctx.message.message_id);
          success++;
        } catch (err) {
          console.error(`Broadcast failed to user ${u.telegram_id}:`, err.message);
          failed++;
        }
        await new Promise(resolve => setTimeout(resolve, 50));
      }

      const finishText = locales.uz.admin_broadcast_finished
        .replace('{success}', success)
        .replace('{failed}', failed);

      return await ctx.reply(finishText, {
        reply_markup: getAdminKeyboard('uz')
      });
    }
  }

  // B. Standard user handling
  const user = await getUser(userId);
  const lang = user ? user.language : 'uz';
  const t = locales[lang];

  // Main menu button triggers
  if (text === t.btn_lang) {
    return await sendLanguageSelection(ctx);
  }

  if (text === t.btn_about) {
    return await ctx.reply(t.about_text, { parse_mode: "Markdown" });
  }

  if (text === t.btn_search) {
    return await ctx.reply(t.send_code);
  }

  // Otherwise, treat input text as a movie code or search query
  if (text) {
    const query = text.trim();
    // 1. Try to find the movie by exact code
    const movie = await getMovie(query);

    if (movie) {
      await sendMovie(ctx, movie, lang);
    } else {
      // 2. Try to search by name/caption
      const searchResults = await searchMovies(query);
      if (searchResults.length === 1) {
        await sendMovie(ctx, searchResults[0], lang);
      } else if (searchResults.length > 1) {
        const limit = 10;
        const displayList = searchResults.slice(0, limit);
        const keyboard = new InlineKeyboard();
        for (const item of displayList) {
          keyboard.text(getMovieTitle(item), `m:${item.code}`).row();
        }

        let msgText = t.multiple_found;
        if (searchResults.length > limit) {
          msgText = t.too_many_results
            .replace('{total}', searchResults.length)
            .replace('{count}', limit);
        }
        await ctx.reply(msgText, { reply_markup: keyboard });
      } else {
        await ctx.reply(t.movie_not_found);
      }
    }
  }
});

// Start function
async function start() {
  console.log("Initializing database...");
  await initDb();

  console.log("Starting Telegram Bot...");
  bot.start({
    onStart: (botInfo) => {
      console.log(`Bot @${botInfo.username} is successfully running!`);
    }
  });
}

start().catch((err) => {
  console.error("Critical error starting bot:", err);
});
