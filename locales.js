export const locales = {
  uz: {
    welcome: "Assalomu alaykum! Xush kelibsiz. Botdan foydalanish uchun tilni tanlang:",
    main_menu: "Asosiy menyu:",
    btn_search: "🔍 Kino qidirish",
    btn_about: "ℹ️ Bot haqida",
    btn_lang: "🌐 Tilni o'zgartirish",
    lang_changed: "Til muvaffaqiyatli o'zgartirildi! 🇺🇿",
    send_code: "Kinoni topish uchun kino kodi yoki nomini yozing (Masalan: 105 yoki O'rgimchak odam):",
    movie_not_found: "Kino topilmadi 😔\nIltimos, kod yoki nom to'g'ri kiritilganini tekshiring.",
    about_text: "🤖 *Kino Botga xush kelibsiz!*\n\nBu bot orqali siz kinolar nomi bo'yicha qidirishingiz yoki kanallarimizda joylashtirilgan qisqa ma'lumotlar ostidagi kodlarni yozib, kinolarning to'liq qismini osongina yuklab olishingiz mumkin.\n\n*Kino qidirish uchun:* Shunchaki kino kodi yoki nomini yozib yuboring (masalan: `100` yoki `O'rgimchak odam`).",
    multiple_found: "Bir nechta kino topildi. Kerakli kinoni tanlang:",
    too_many_results: "Jami {total} ta kino topildi. Quyida dastlabki {count} tasi ko'rsatilmoqda. Aniqroq qidirib ko'ring:",
    must_subscribe: "⚠️ *Diqqat!*\n\nBotdan foydalanish uchun quyidagi kanallarga a'zo bo'lishingiz shart. Kanallarga a'zo bo'lib, so'ng *\"✅ Tasdiqlash\"* tugmasini bosing:",
    btn_verify: "✅ Tasdiqlash",
    subscribe_fail: "❌ Siz hali barcha kanallarga a'zo bo'lmadingiz. Iltimos, a'zo bo'ling va qaytadan urining!",
    subscribe_success: "Shartlar bajarildi! Botdan foydalanishingiz mumkin. 🎉",
    
    // Admin translations (only in UZ/RU/EN as preferred, let's keep it user-friendly)
    admin_welcome: "⚙️ *Admin boshqaruv paneli*\nFoydalanuvchilar soni: {users}\nKinolar soni: {movies}",
    admin_btn_add: "➕ Kino qo'shish",
    admin_btn_del: "❌ Kino o'chirish",
    admin_btn_stats: "📊 Statistika",
    admin_btn_broadcast: "📢 Reklama jo'natish",
    admin_btn_channels: "🔗 Kanallar sozlamalari",
    
    admin_add_code: "Kino uchun yangi kod kiriting (faqat raqamlar yoki harflar):",
    admin_code_exists: "⚠️ Bu kod bilan allaqachon kino saqlangan. Iltimos boshqa kod tanlang yoki uni o'chiring.",
    admin_send_media: "Endi kino faylini (Video, Rasm, Hujjat) yoki tavsif matnini yuboring. Unda siz yozgan tavsif bilan birga saqlanadi:",
    admin_add_success: "✅ Kino muvaffaqiyatli saqlandi! Kodi: *{code}*",
    
    admin_del_code: "O'chirmoqchi bo'lgan kino kodini kiriting:",
    admin_del_not_found: "❌ Bu kodga ega kino topilmadi.",
    admin_del_success: "✅ Kodi *{code}* bo'lgan kino o'chirildi.",
    
    admin_send_broadcast: "Barcha foydalanuvchilarga yuboriladigan reklama xabarini yuboring (bu matn, rasm, video bo'lishi mumkin):",
    admin_broadcast_started: "📢 Reklama tarqatish boshlandi. Bu biroz vaqt olishi mumkin...",
    admin_broadcast_finished: "✅ Reklama yakunlandi!\nMuvaffaqiyatli: {success} ta user\nXatolik: {failed} ta user",
    
    admin_channels_list: "🔗 *Majburiy a'zolik kanallari:*\n\n{channels}\n\nYangi kanal qo'shish uchun: `+@kanal_usernami` formatida yozing.\nKanalni o'chirish uchun: `-@kanal_usernami` formatida yozing.",
    admin_channel_invalid: "❌ Xato format. Misol: `+@kino_kanali` yoki `-@kino_kanali`",
    admin_channel_added: "✅ Kanal muvaffaqiyatli qo'shildi: @{username}",
    admin_channel_removed: "✅ Kanal majburiy a'zolikdan olib tashlandi: @{username}",
    
    cancel: "Bekor qilish ❌",
    cancelled: "Amal bekor qilindi."
  },
  ru: {
    welcome: "Здравствуйте! Добро пожаловать. Для использования бота выберите язык:",
    main_menu: "Главное меню:",
    btn_search: "🔍 Поиск фильма",
    btn_about: "ℹ️ О боте",
    btn_lang: "🌐 Сменить язык",
    lang_changed: "Язык успешно изменен! 🇷🇺",
    send_code: "Чтобы найти фильм, введите его код или название (Например: 105 или Человек-паук):",
    movie_not_found: "Фильм не найден 😔\nПожалуйста, убедитесь, что код или название введены верно.",
    about_text: "🤖 *Добро пожаловать в Кино Бот!*\n\nС помощью этого бота вы можете искать фильмы по названию или быстро скачать полную версию фильма по коду, указанному под коротким обзором на наших каналах.\n\n*Для поиска фильма:* Просто отправьте код или название фильма в чат (например: `100` или `Человек-паук`).",
    multiple_found: "Найдено несколько фильмов. Выберите нужный:",
    too_many_results: "Найдено всего {total} фильмов. Ниже показаны первые {count}. Уточните свой запрос:",
    must_subscribe: "⚠️ *Внимание!*\n\nДля использования бота вы должны подписаться на следующие каналы. Подпишитесь и нажмите кнопку *\"✅ Проверить подписку\"*:",
    btn_verify: "✅ Проверить подписку",
    subscribe_fail: "❌ Вы еще не подписались на все каналы. Пожалуйста, подпишитесь и попробуйте снова!",
    subscribe_success: "Условия выполнены! Вы можете пользоваться ботом. 🎉",
    
    // Admin
    admin_welcome: "⚙️ *Панель администратора*\nПользователей: {users}\nФильмов: {movies}",
    admin_btn_add: "➕ Добавить фильм",
    admin_btn_del: "❌ Удалить фильм",
    admin_btn_stats: "📊 Статистика",
    admin_btn_broadcast: "📢 Рассылка",
    admin_btn_channels: "🔗 Настройка каналов",
    
    admin_add_code: "Введите новый код для фильма (только цифры или буквы):",
    admin_code_exists: "⚠️ Фильм с таким кодом уже существует. Выберите другой код или удалите старый.",
    admin_send_media: "Теперь отправьте файл фильма (Видео, Фото, Документ) или описание. Он будет сохранен с отправленным вами описанием:",
    admin_add_success: "✅ Фильм успешно сохранен! Код: *{code}*",
    
    admin_del_code: "Введите код фильма, который хотите удалить:",
    admin_del_not_found: "❌ Фильм с таким кодом не найден.",
    admin_del_success: "✅ Фильм с кодом *{code}* был удален.",
    
    admin_send_broadcast: "Отправьте рекламное сообщение для рассылки всем пользователям (это может быть текст, фото, видео и т.д.):",
    admin_broadcast_started: "📢 Рассылка началась. Это может занять некоторое время...",
    admin_broadcast_finished: "✅ Рассылка завершена!\nУспешно: {success}\nОшибок: {failed}",
    
    admin_channels_list: "🔗 *Каналы обязательной подписки:*\n\n{channels}\n\nЧтобы добавить канал: отправьте в формате `+@юзернейм_канала`.\nЧтобы удалить канал: отправьте в формате `-@юзернейм_канала`.",
    admin_channel_invalid: "❌ Неверный формат. Пример: `+@имя_канала` или `-@имя_канала`",
    admin_channel_added: "✅ Канал успешно добавлен: @{username}",
    admin_channel_removed: "✅ Канал удален из обязательной подписки: @{username}",
    
    cancel: "Отмена ❌",
    cancelled: "Действие отменено."
  },
  en: {
    welcome: "Hello! Welcome. Please select a language to use the bot:",
    main_menu: "Main menu:",
    btn_search: "🔍 Search Movie",
    btn_about: "ℹ️ About",
    btn_lang: "🌐 Change Language",
    lang_changed: "Language successfully changed! 🇬🇧",
    send_code: "Enter the movie code or title to find the movie (e.g. 105 or Spider-Man):",
    movie_not_found: "Movie not found 😔\nPlease double-check the code or title and try again.",
    about_text: "🤖 *Welcome to Movie Bot!*\n\nWith this bot, you can search for movies by title or easily download full versions of movies by sending the code found under the movie descriptions on our channels.\n\n*To search for a movie:* Simply send the movie code or title in the chat (e.g., `100` or `Spider-Man`).",
    multiple_found: "Multiple movies found. Choose the one you want:",
    too_many_results: "Total of {total} movies found. Below are the first {count}. Please refine your search:",
    must_subscribe: "⚠️ *Attention!*\n\nTo use this bot, you must subscribe to the following channels. Subscribe and then click the *\"✅ Verify Subscription\"* button:",
    btn_verify: "✅ Verify Subscription",
    subscribe_fail: "❌ You have not subscribed to all channels yet. Please subscribe and try again!",
    subscribe_success: "Conditions met! You can now use the bot. 🎉",
    
    // Admin
    admin_welcome: "⚙️ *Admin Control Panel*\nTotal Users: {users}\nTotal Movies: {movies}",
    admin_btn_add: "➕ Add Movie",
    admin_btn_del: "❌ Delete Movie",
    admin_btn_stats: "📊 Statistics",
    admin_btn_broadcast: "📢 Broadcast Message",
    admin_btn_channels: "🔗 Channel Settings",
    
    admin_add_code: "Enter a new code for the movie (alphanumeric only):",
    admin_code_exists: "⚠️ A movie with this code already exists. Please choose another code or delete the existing one.",
    admin_send_media: "Now send the movie file (Video, Photo, Document) or description. It will be saved with the description you provide:",
    admin_add_success: "✅ Movie successfully saved! Code: *{code}*",
    
    admin_del_code: "Enter the code of the movie you want to delete:",
    admin_del_not_found: "❌ Movie with this code not found.",
    admin_del_success: "✅ Movie with code *{code}* has been deleted.",
    
    admin_send_broadcast: "Send the broadcast message to send to all users (it can be text, photo, video, etc.):",
    admin_broadcast_started: "📢 Broadcasting started. This might take a while...",
    admin_broadcast_finished: "✅ Broadcast completed!\nSuccess: {success}\nFailed: {failed}",
    
    admin_channels_list: "🔗 *Mandatory Subscription Channels:*\n\n{channels}\n\nTo add a channel: write in the format `+@channel_username`.\nTo remove a channel: write in the format `-@channel_username`.",
    admin_channel_invalid: "❌ Invalid format. Example: `+@my_channel` or `-@my_channel`",
    admin_channel_added: "✅ Channel successfully added: @{username}",
    admin_channel_removed: "✅ Channel removed from mandatory list: @{username}",
    
    cancel: "Cancel ❌",
    cancelled: "Action cancelled."
  }
};
