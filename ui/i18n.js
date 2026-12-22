(() => {
  const rows = [
    ['Подтверждён Twitch','Confirmed by Twitch','Підтверджено Twitch'],
    ['Нужно повторно войти в Twitch','Twitch sign-in required','Потрібно знову ввійти у Twitch'],
    ['Проверяем сохранённый вход','Checking saved sign-in','Перевіряємо збережений вхід'],
    ['Нет соединения с Twitch. Повторяем автоматически; вход сохранён.','Twitch is unreachable. Retrying automatically; sign-in is saved.','Немає зв’язку з Twitch. Повторюємо автоматично; вхід збережено.'],
    ['Рейды','Raids','Рейди'],['Рейд','Raid','Рейд'],['Автоотметки за рейды','Automatic raid shoutouts','Автовідмітки за рейди'],
    ["Последняя категория в чате","Last category in chat","Остання категорія в чаті"],
    ["Категории эфира в чате","Stream categories in chat","Категорії ефіру в чаті"],
    ["Добавлять фолловеров","Include follower count","Додавати фоловерів"],
    ["В чат попадут только известные категории этого эфира. Число фолловеров добавим, если до следующей сотни не хватает от 1 до 9.","Only known categories from this stream are listed. The follower count is added only when the next hundred is 1 to 9 followers away.","У чат потраплять лише відомі категорії цього ефіру. Кількість фоловерів додамо, якщо до наступної сотні бракує від 1 до 9."],
    ["Рейдер получает приоритет, даже если уже отмечался. Наш таймаут игнорируется; лимиты Twitch 2 и 60 минут сохраняются. Начальное ожидание 20 секунд; отметка другого бота после рейда отменяет дубль.","Raiders take priority, even after an earlier shoutout. Our personal timeout is bypassed; Twitch limits of 2 and 60 minutes remain. Waits at least 20 seconds; another bot shouting out this raid cancels the duplicate.","Рейдер має пріоритет, навіть якщо вже був відмічений. Наш таймаут ігнорується; ліміти Twitch 2 і 60 хвилин зберігаються. Початкове очікування 20 секунд; відмітка іншого бота після рейду скасовує дубль."],
    ['Уведомлять о новых версиях','Notify about new versions','Сповіщати про нові версії'],['Доступно обновление','Update available','Доступне оновлення'],
    ['Люди','People','Люди'],['История','History','Історія'],['Настройки','Settings','Налаштування'],['Подключение','Connection','Підключення'],
    ['РАБОЧАЯ ОБЛАСТЬ','WORKSPACE','РОБОЧИЙ ПРОСТІР'],['АВТОШОТАУТЫ','AUTO SHOUTOUTS','АВТОВІДМІТКИ'],['ЖУРНАЛ','ACTIVITY','ЖУРНАЛ'],['ПАРАМЕТРЫ','PREFERENCES','ПАРАМЕТРИ'],
    ['Добавить','Add','Додати'],['Ник или ссылка Twitch','Nickname or Twitch URL','Нік або посилання Twitch'],['Добавить ник','Add nickname','Додати нік'],['Поиск по нику','Search nickname','Пошук за ніком'],
    ['Сначала новые','Newest first','Спочатку нові'],['Сначала старые','Oldest first','Спочатку старі'],['По нику','By nickname','За ніком'],['Сортировка','Sort','Сортування'],
    ['Фильтр по дате добавления','Filter by date added','Фільтр за датою додавання'],['Добавлены с','Added from','Додані з'],['по','to','до'],['Сбросить фильтры','Reset filters','Скинути фільтри'],
    ['Включены','Enabled','Увімкнено'],['На паузе','Paused','На паузі'],['В списке','In list','У списку'],['Список','List','Список'],['Список каналов','Channel list','Список каналів'],
    ['Ничего не найдено','No results','Нічого не знайдено'],['Список пуст','No people yet','Список порожній'],['Готов к отметке','Ready for shoutout','Готовий до відмітки'],['В очереди','Queued','У черзі'],
    ['Очередь','Queue','Черга'],['Нет ожидающих','No pending shoutouts','Немає очікувань'],['Ожидание отправки','Waiting to send','Очікування надсилання'],
    ['Добавлен','Added','Доданий'],['Последняя отметка / попытка','Last shoutout / attempt','Остання відмітка / спроба'],['Следующая доступна','Next available','Наступна доступна'],['После нового сообщения в чате','After a new chat message','Після нового повідомлення в чаті'],['Ещё не отмечали','Not shouted out yet','Ще не відмічали'],
    ['Время','Time','Час'],['Канал','Channel','Канал'],['Результат','Result','Результат'],['Все результаты','All results','Усі результати'],['Отправлены','Sent','Надіслані'],['Ошибки','Errors','Помилки'],['Без подтверждения','Unconfirmed','Без підтвердження'],['Пропущены','Skipped','Пропущені'],['Пока нет событий','No events yet','Поки немає подій'],['Поиск в истории','Search history','Пошук в історії'],
    ['Отправлен','Sent','Надіслано'],['Ошибка','Error','Помилка'],['Нет подтверждения','Unconfirmed','Без підтвердження'],['Пропущен','Skipped','Пропущено'],['Отправляется','Sending','Надсилається'],
    ['Один канал: один активный экземпляр','One channel: one active instance','Один канал: один активний екземпляр'],
    ['Используйте приложение или OBS-плагин. Локальные таймауты между экземплярами не синхронизируются.','Use the app or the OBS plugin. Local cooldowns are not synchronized between instances.','Використовуйте програму або OBS-плагін. Локальні таймаути між екземплярами не синхронізуються.'],
    ['Способ подключения','Connection method','Спосіб підключення'],['Через Streamer.bot','Via Streamer.bot','Через Streamer.bot'],['Самостоятельно','Direct Twitch','Напряму'],['Twitch напрямую','Twitch directly','Twitch напряму'],['Переподключиться','Reconnect','Перепідключитися'],
    ['Настроить Streamer.bot','Set up Streamer.bot','Налаштувати Streamer.bot'],['Выбрать Streamer.bot.exe','Select Streamer.bot.exe','Вибрати Streamer.bot.exe'],['Путь к Streamer.bot.exe','Path to Streamer.bot.exe','Шлях до Streamer.bot.exe'],
    ['Войти через Twitch','Sign in with Twitch','Увійти через Twitch'],['Выйти из Twitch','Sign out of Twitch','Вийти з Twitch'],['Вход не выполнен','Not signed in','Вхід не виконано'],
    ['Повторная отметка','Repeat shoutouts','Повторна відмітка'],['Таймаут для каждого человека','Cooldown per person','Таймаут для кожної людини'],['1 час','1 hour','1 година'],['7 дней','7 days','7 днів'],
    ['Сбрасывать таймауты после долгого закрытия','Reset cooldowns after a long shutdown','Скидати таймаути після тривалого закриття'],
    ['Если приложение было закрыто больше 60 минут, персональные таймауты сбросятся при следующем запуске. История сохранится; нужны новые сообщения в чате.','If the app was closed for more than 60 minutes, personal cooldowns reset on its next launch. History stays; new chat messages are required.','Якщо програму було закрито понад 60 хвилин, особисті таймаути скинуться під час наступного запуску. Історія збережеться; потрібні нові повідомлення в чаті.'],
    ['Сбросить все таймауты','Reset all cooldowns','Скинути всі таймаути'],['Данные','Data','Дані'],['Импорт','Import','Імпорт'],['Экспорт','Export','Експорт'],['Папка данных','Data folder','Папка даних'],
    ['Приложение','Application','Програма'],['Запускать сразу свёрнутой в трей','Start minimized to tray','Запускати згорнутою в трей'],['Проверить обновления','Check for updates','Перевірити оновлення'],['Язык','Language','Мова'],
    ['Свернуть в трей','Minimize to tray','Згорнути в трей'],['Свернуть','Minimize','Згорнути'],['Развернуть','Maximize','Розгорнути'],['Восстановить','Restore','Відновити'],['Закрыть приложение','Quit application','Закрити програму'],
    ['Не подключён','Disconnected','Не підключено'],['Не подключено','Disconnected','Не підключено'],['Не настроен','Not configured','Не налаштовано'],['Не в эфире','Offline','Не в ефірі'],['В эфире','Live','В ефірі'],['Эфир активен','Stream is live','Ефір активний'],['Эфир не идёт','Stream is offline','Ефір не йде'],['Локальная база','Local database','Локальна база'],['Связь установлена','Connected','Зв’язок встановлено'],['Тестовый режим: сеть отключена','Offline test: networking disabled','Тестовий режим: мережу вимкнено'],
    ['Streamer.bot сейчас открыт','Streamer.bot is open','Streamer.bot зараз відкрито'],['Закройте его через Exit в меню значка трея, затем нажмите «Продолжить». Сохранится резервная копия, установится связка, и Streamer.bot запустится снова.','Choose Exit in the Streamer.bot tray menu, then Continue. Setup creates a backup, installs the bridge and starts Streamer.bot again.','Закрийте його через Exit у меню трея, потім натисніть «Продовжити». Буде створено резервну копію, встановлено міст і знову запущено Streamer.bot.'],
    ['Пока бот закрыт, его действия недоступны. OBS и трансляция не затрагиваются.','Bot actions are unavailable while it is closed. OBS and your stream are not changed.','Поки бот закрито, його дії недоступні. OBS та трансляція не змінюються.'],
    ['Отмена','Cancel','Скасувати'],['Продолжить','Continue','Продовжити'],['Готово','Done','Готово'],['Подключиться','Connect','Підключитися'],['Назад','Back','Назад'],['Закрыть настройку','Close setup','Закрити налаштування'],['Приложение Twitch','Twitch application','Застосунок Twitch'],['Вход через Twitch','Twitch sign-in','Вхід через Twitch'],['Ваш канал','Your channel','Ваш канал'],['Проверка подключения','Connection check','Перевірка підключення'],
    ['Разрешите чтение чата и отправку шотаутов в своём канале. Пароль вводится только на сайте Twitch.','Allow reading chat and sending shoutouts in your own channel. Enter your password only on Twitch.','Дозвольте читати чат і надсилати відмітки у своєму каналі. Пароль вводиться лише на сайті Twitch.'],
    ['Код подтверждения','Confirmation code','Код підтвердження'],['Скопировать код','Copy code','Скопіювати код'],['Открыть страницу Twitch','Open Twitch','Відкрити Twitch'],
    ['Для этого канала должен работать только один экземпляр автоотметок: приложение или OBS-плагин.','Run only one auto-shoutout instance for this channel: the app or the OBS plugin.','Для цього каналу має працювати лише один екземпляр автовідміток: програма або OBS-плагін.'],
    ['Проверяем авторизацию и подписку на события чата. Тестовые шотауты не отправляются.','Checking sign-in and chat subscriptions. No test shoutouts are sent.','Перевіряємо вхід і підписку на події чату. Тестові відмітки не надсилаються.'],['Повторить подключение','Retry connection','Повторити підключення'],['Подключаемся к Twitch','Connecting to Twitch','Підключаємося до Twitch'],['Код скопирован','Code copied','Код скопійовано'],['Установлена актуальная версия.','You are up to date.','Встановлено актуальну версію.']
  ];
  rows.push(
    ['Защита источника OBS','OBS source protection','Захист джерела OBS'],
    ['Об автовосстановлении OBS','About OBS recovery','Про автовідновлення OBS'],
    ['Автоматически восстанавливать источник','Automatically recover the source','Автоматично відновлювати джерело'],
    ['Настроить защиту OBS','Set up OBS protection','Налаштувати захист OBS'],
    ['Источник OBS подключён','OBS source connected','Джерело OBS підключено'],
    ['Источник OBS не подключён','OBS source disconnected','Джерело OBS не підключено'],
    ['В OBS старая страница источника','OBS source page is outdated','Сторінка джерела OBS застаріла'],
    ['Не настроено','Not configured','Не налаштовано'],
    ['Защита выключена','Protection disabled','Захист вимкнено'],
    ['Защита OBS включена','OBS protection enabled','Захист OBS увімкнено'],
    ['Защита настроена. Запустите OBS','Protection ready. Start OBS','Захист налаштовано. Запустіть OBS'],
    ['Источник OBS отвечает','OBS source is responding','Джерело OBS відповідає'],
    ['Ожидание источника OBS','Waiting for OBS source','Очікування джерела OBS'],
    ['Источник не восстановлен: проверьте OBS','Source not recovered: check OBS','Джерело не відновлено: перевірте OBS'],
    ['Источник обновлён; ожидание подключения','Source refreshed; waiting for connection','Джерело оновлено; очікування підключення'],
    ['Источник с текущим URL не найден в OBS','No OBS source uses the current URL','Джерело з поточним URL не знайдено в OBS'],
    ['Источник неактивен в текущей сцене','Source is inactive in the current scene','Джерело неактивне в поточній сцені'],
    ['Бейджики · по умолчанию 560 × 560','Badges · default 560 × 560','Бейджі · за замовчуванням 560 × 560'],
    ['Клипы · по умолчанию 1280 × 720','Clips · default 1280 × 720','Кліпи · за замовчуванням 1280 × 720'],
    ['Источник клипов подключён','Clip source connected','Джерело кліпів підключено'],
    ['Источник клипов не подключён','Clip source disconnected','Джерело кліпів не підключено'],
    ['В OBS старая страница источника клипов','Clip source page is outdated','Сторінка джерела кліпів застаріла'],
    ['Ссылка источника клипов','Clip source URL','Посилання джерела кліпів'],
    ['Скопировать ссылку клипов','Copy clip URL','Скопіювати посилання кліпів'],
    ['Ссылка источника бейджиков','Badge source URL','Посилання джерела бейджів'],
    ['Скопировать ссылку','Copy URL','Скопіювати посилання'],['Ссылка скопирована','URL copied','Посилання скопійовано'],
    ['Ручное подключение','Manual connection','Ручне підключення'],['Порт OBS','OBS port','Порт OBS'],['Пароль OBS','OBS password','Пароль OBS'],['Подключить OBS','Connect OBS','Підключити OBS'],
    ['Для каждого источника: обновление после 20 секунд без ответа, не чаще раза в минуту и до трёх попыток за пять минут. Сцены и эфир не меняются.','For each source: refresh after 20 seconds without a response, at most once a minute and three times in five minutes. Scenes and streaming stay unchanged.','Для кожного джерела: оновлення після 20 секунд без відповіді, не частіше разу на хвилину й до трьох спроб за п’ять хвилин. Сцени й ефір не змінюються.']
  );
  const map=new Map(rows.map(row=>[row[0],row]));let language='ru-RU';
  const originals=new WeakMap(),attributes=new WeakMap();
  function translate(value){
    const column=language==='en-US'?1:language==='uk-UA'?2:0;if(!column)return value;
    const trimmed=value.trim(),row=map.get(trimmed);if(row)return value.replace(trimmed,row[column]);
    const patterns=[[/^(\d+) ч (\d+) мин$/,column===1?'$1 h $2 min':'$1 год $2 хв'],[/^(\d+) ч$/,column===1?'$1 h':'$1 год'],[/^(\d+) мин$/,column===1?'$1 min':'$1 хв'],[/^Таймаут (\d+) ч$/,column===1?'Cooldown $1 h':'Таймаут $1 год'],[/^(\d+) записей$/,column===1?'$1 entries':'$1 записів'],[/^ШАГ (\d+) ИЗ (\d+)$/,column===1?'STEP $1 OF $2':'КРОК $1 З $2'],[/^Канал (.+)$/,column===1?'Channel $1':'Канал $1'],[/^Удалить (.+)$/,column===1?'Remove $1':'Видалити $1'],[/^Добавить (.+) в список$/,column===1?'Add $1 to list':'Додати $1 до списку'],[/^Свой канал: (.+)$/,column===1?'Your channel: $1':'Свій канал: $1']];
    for(const [pattern,replacement] of patterns)if(pattern.test(trimmed))return value.replace(trimmed,trimmed.replace(pattern,replacement).replace(/\s+(min|хв)$/,' $1'));
    return value;
  }
  function update(){
    observer.disconnect();
    const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;
    while((node=walk.nextNode())){
      if(['SCRIPT','STYLE'].includes(node.parentElement?.tagName))continue;
      const saved=originals.get(node),source=saved&&node.nodeValue===saved.translated?saved.source:node.nodeValue,translated=translate(source);
      if(node.nodeValue!==translated)node.nodeValue=translated;originals.set(node,{source,translated});
    }
    for(const element of document.querySelectorAll('[title],[placeholder],[aria-label]')){
      const saved=attributes.get(element)||{};
      for(const key of ['title','placeholder','aria-label']){if(!element.hasAttribute(key))continue;const value=element.getAttribute(key),old=saved[key],source=old&&value===old.translated?old.source:value,translated=translate(source);if(value!==translated)element.setAttribute(key,translated);saved[key]={source,translated};}
      attributes.set(element,saved);
    }
    observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','aria-label']});
  }
  const observer=new MutationObserver(update);
  window.deskI18n={setLanguage(value){if(language!==value){language=value;document.documentElement.lang=value;update();}}};update();
})();
