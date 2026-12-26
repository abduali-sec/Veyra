const LANGUAGE_STORAGE_KEY = "veyra-language-v1";
const THEME_STORAGE_KEY = "veyra-theme-v1";

const translations = [
  ["Язык сайта", "Site language", "网站语言"],
  ["РАБОЧЕЕ ПРОСТРАНСТВО", "WORKSPACE", "工作区"],
  ["Обзор", "Overview", "概览"],
  ["Мой чек-лист", "My checklist", "我的安全清单"],
  ["Разборы угроз", "Threat guides", "威胁解析"],
  ["Планы действий", "Response plans", "应急指南"],
  ["Новости", "News", "安全资讯"],
  ["ИИ-ассистент", "AI assistant", "AI 助手"],
  ["Скоро", "Coming soon", "即将推出"],
  ["Тёмная тема", "Dark theme", "深色主题"],
  ["Светлая тема", "Light theme", "浅色主题"],
  ["Переключить тему оформления", "Toggle color theme", "切换颜色主题"],
  ["Тема не сохранена. Настройка действует до закрытия вкладки.", "Theme preference was not saved. It will last until this tab is closed.", "主题设置未能保存，关闭此标签页后将失效。"],
  ["Ваши данные — ваши", "Your data stays yours", "您的数据由您掌控"],
  ["Не просим пароли и не отправляем отметки на сервер.", "We never ask for passwords or send your checklist progress to a server.", "我们不会索要密码，也不会将清单进度发送到服务器。"],
  ["Новости — из официального каталога. Личные данные не нужны.", "News comes from the official catalog. No personal data is needed.", "资讯来自官方目录，无需提供个人信息。"],
  ["Секреты не нужны", "No secrets needed", "无需提供机密信息"],
  ["Не отправляйте пароли, коды и личные данные.", "Do not send passwords, verification codes, or personal data.", "请勿发送密码、验证码或个人信息。"],
  ["Ваш профиль", "Your profile", "您的个人资料"],
  ["Личная безопасность", "Personal security", "个人安全"],
  ["Открыть профиль", "Open profile", "打开个人资料"],
  ["ПРОФИЛЬ VEYRA", "VEYRA PROFILE", "VEYRA 个人资料"],
  ["Ваш профиль безопасности", "Your security profile", "您的安全资料"],
  ["Закрыть профиль", "Close profile", "关闭个人资料"],
  ["ВАШ УРОВЕНЬ", "YOUR LEVEL", "您的等级"],
  ["Уровень", "Level", "等级"],
  ["Всего опыта", "Total experience", "总经验值"],
  ["Опыт до следующего уровня", "Experience to next level", "升级所需经验"],
  ["До следующего уровня", "To next level", "距离下一级"],
  ["Достижения", "Achievements", "成就"],
  ["Открыто достижений", "Achievements unlocked", "已解锁成就"],
  ["Получено", "Unlocked", "已解锁"],
  ["Пока закрыто", "Locked", "未解锁"],
  ["Первый шаг", "First step", "初步行动"],
  ["Выполните любое действие на сайте и получите первые очки опыта.", "Complete an activity on the site to earn your first experience points.", "完成一项网站任务，获得您的第一份经验值。"],
  ["Базовая защита", "Security basics", "基础防护"],
  ["Отметьте все пять пунктов чек-листа.", "Complete all five checklist items.", "完成安全清单中的全部五项。"],
  ["Путь знаний", "Learning path", "学习之路"],
  ["Изучите все три материала в разделе «Разборы угроз».", "Complete all three guides in Threat guides.", "阅读“威胁解析”中的全部三篇材料。"],
  ["Внимательный аналитик", "Alert analyst", "敏锐分析员"],
  ["Наберите 3 из 3 в Signal Lab.", "Score 3 out of 3 in Signal Lab.", "在 Signal Lab 中取得 3 分（满分 3 分）。"],
  ["Готов к действию", "Ready to respond", "应对准备就绪"],
  ["Выполните все шаги хотя бы одного плана.", "Complete every step in at least one response plan.", "完成至少一个应急计划中的所有步骤。"],
  ["Как начисляется опыт", "How experience is earned", "经验值获取方式"],
  ["Чек-лист: 10 XP за каждый новый пункт", "Checklist: 10 XP for each new item", "安全清单：每完成一个新项目获得 10 XP"],
  ["Обучение: 15 XP за каждую новую тему", "Learning: 15 XP for each new topic", "学习：每完成一个新主题获得 15 XP"],
  ["План действий: 5 XP за каждый новый шаг", "Response plans: 5 XP for each new step", "应急计划：每完成一个新步骤获得 5 XP"],
  ["Signal Lab: 10 XP за каждый новый рекорд", "Signal Lab: 10 XP for each new best result", "Signal Lab：每次刷新最佳成绩获得 10 XP"],
  ["Опыт хранится только в этом браузере.", "Experience is stored only in this browser.", "经验值仅保存在此浏览器中。"],
  ["Хранится локально", "Stored locally", "仅在本地保存"],
  ["Всё работает", "All systems ready", "一切运行正常"],
  ["Учебные материалы", "Learning resources", "学习资料"],
  ["3 коротких разбора", "3 short guides", "3 篇简短解析"],
  ["ВАШ ПУТЬ ОБУЧЕНИЯ", "YOUR LEARNING PATH", "您的学习路径"],
  ["Прогресс обучения", "Learning progress", "学习进度"],
  ["0 из 3 тем изучено", "0 of 3 topics completed", "已完成 0/3 个主题"],
  ["Закрепить знания в тренажёре", "Practice what you learned", "通过训练巩固知识"],
  ["Отметить как пройдено", "Mark as completed", "标记为已完成"],
  ["Пройдено", "Completed", "已完成"],
  ["УЧЕБНЫЙ РАЗБОР · ЗАЩИТА ВХОДА", "LEARNING GUIDE · SIGN-IN SECURITY", "学习解析 · 登录安全"],
  ["Второй фактор: дополнительный замок для аккаунта", "A second factor: an extra lock for your account", "第二重验证：为账户再加一道锁"],
  ["Чем отличаются коды, приложения-аутентификаторы и ключи безопасности.", "Learn how codes, authenticator apps, and security keys differ.", "了解验证码、身份验证器应用和安全密钥的区别。"],
  ["Если пароль украли или угадали, второй фактор помогает остановить вход. Он не заменяет уникальный пароль, но добавляет отдельную проверку.", "If your password is stolen or guessed, a second factor can help stop the sign-in. It does not replace a unique password; it adds another check.", "如果密码被盗或猜中，第二重验证可以阻止登录。它不能替代唯一密码，但能增加一道独立验证。"],
  ["Включите MFA сначала для почты, менеджера паролей и финансовых аккаунтов.", "Enable MFA first for email, your password manager, and financial accounts.", "优先为邮箱、密码管理器和金融账户启用 MFA。"],
  ["Приложение-аутентификатор или физический ключ обычно устойчивее к фишингу, чем SMS. Если доступен только SMS, это всё равно лучше, чем один пароль.", "An authenticator app or physical security key is generally more resistant to phishing than SMS. If SMS is the only option, it is still better than using a password alone.", "身份验证器应用或实体安全密钥通常比短信更能抵御网络钓鱼。如果只能使用短信，它仍然比只用密码更安全。"],
  ["Сохраните резервные коды восстановления отдельно от телефона и никогда не сообщайте коды из запроса на вход.", "Store recovery codes separately from your phone, and never share codes from a sign-in request.", "将恢复码保存在手机之外的安全位置，切勿透露登录请求中的验证码。"],
  ["Настраивайте второй фактор только в официальном приложении или на сайте сервиса.", "Set up a second factor only through the service's official app or website.", "仅通过服务的官方应用或网站设置第二重验证。"],
  ["Не удалось прочитать прогресс обучения. Его можно отметить заново.", "Could not read saved learning progress. You can mark lessons again.", "无法读取已保存的学习进度。你可以重新标记课程。"],
  ["Браузер не сохранил прогресс обучения.", "The browser could not save your learning progress.", "浏览器无法保存学习进度。"],
  ["Всё проходит локально", "Runs locally", "在本地运行"],
  ["Без паники, по шагам", "Stay calm. Follow the steps.", "保持冷静，按步骤操作"],
  ["Официальный источник", "Official source", "官方来源"],
  ["Veyra — обзор безопасности", "Veyra — Security overview", "Veyra — 安全概览"],
  ["Мой чек-лист — Veyra", "My checklist — Veyra", "我的安全清单 — Veyra"],
  ["Разборы угроз — Veyra", "Threat guides — Veyra", "威胁解析 — Veyra"],
  ["Планы действий — Veyra", "Response plans — Veyra", "应急指南 — Veyra"],
  ["Новости безопасности — Veyra", "Security news — Veyra", "安全资讯 — Veyra"],
  ["Veyra Signal Lab — практика безопасности", "Veyra Signal Lab — Security practice", "Veyra Signal Lab — 安全训练"],
  ["ИИ-ассистент — Veyra", "AI assistant — Veyra", "AI 助手 — Veyra"],
  ["Основная навигация", "Main navigation", "主导航"],
  ["Veyra — на главную", "Veyra — home", "Veyra — 首页"],
  ["Разделы сайта", "Site sections", "网站栏目"],
  ["Сводка безопасности", "Security summary", "安全概览"],
  ["Выполнение плана", "Plan progress", "计划进度"],
  ["Выберите ситуацию", "Choose a scenario", "选择一种情况"],
  ["Что делать сейчас", "What should I do now?", "现在该怎么办？"],
  ["Что делать сейчас?", "What should I do now?", "现在该怎么办？"],
  ["Новости CISA", "CISA news", "CISA 资讯"],
  ["Прогресс базовой защиты", "Basic protection progress", "基础防护进度"],
  ["Прогресс рекомендаций", "Checklist progress", "清单进度"],
  ["Фильтр рекомендаций", "Checklist filters", "清单筛选"],
  ["Найти продукт или CVE", "Search products or CVEs", "搜索产品或 CVE"],
  ["Например, CVE-2026 или название продукта", "For example, CVE-2026 or a product name", "例如 CVE-2026 或产品名称"],
  ["Отметить: использую уникальные пароли", "Mark: I use unique passwords", "标记：我使用唯一密码"],
  ["Отметить: включена двухфакторная аутентификация", "Mark: two-factor authentication is enabled", "标记：已启用双重身份验证"],
  ["Отметить: устройства и приложения обновляются", "Mark: devices and apps are up to date", "标记：设备和应用已更新"],
  ["Отметить: настроено резервное копирование", "Mark: backups are configured", "标记：已设置备份"],
  ["Отметить: проверяю ссылки и отправителей", "Mark: I check links and senders", "标记：我会核验链接和发件人"],
  ["Фильтр рекомендаций", "Checklist filters", "清单筛选"],
  ["Всё работает", "All systems ready", "一切运行正常"],
  ["Хорошо, что вы здесь", "Good to have you here", "很高兴你来到这里"],
  ["Небольшие привычки сегодня — больше спокойствия в сети завтра.", "Small habits today mean greater peace of mind online tomorrow.", "今天养成小习惯，明天上网更安心。"],
  ["Продолжить настройку", "Continue setup", "继续设置"],
  ["ВАША ЦИФРОВАЯ БЕЗОПАСНОСТЬ", "YOUR DIGITAL SECURITY", "您的数字安全"],
  ["ВАШ ПРОГРЕСС", "YOUR PROGRESS", "您的进度"],
  ["Базовая защита", "Basic protection", "基础防护"],
  ["Каждый шаг имеет значение", "Every step matters", "每一步都很重要"],
  ["Отличная работа — базовый план выполнен", "Great work — the basic plan is complete", "做得很好，基础计划已完成"],
  ["Хорошее начало — продолжайте", "A good start — keep going", "开了个好头，继续加油"],
  ["Открыть чек-лист", "Open checklist", "打开安全清单"],
  ["СОВЕТ VEYRA", "VEYRA TIP", "VEYRA 提示"],
  ["Начните с самого важного", "Start with what matters most", "从最重要的事情开始"],
  ["Уникальные пароли и двухфакторная аутентификация заметно усложняют доступ к вашим аккаунтам.", "Unique passwords and two-factor authentication make your accounts much harder to access without permission.", "使用唯一密码和双重身份验证，可以显著提高账户安全性。"],
  ["Перейти к рекомендациям", "View recommendations", "查看建议"],
  ["ВЫБЕРИТЕ, ЧТО ПРОВЕРИТЬ", "CHOOSE WHAT TO REVIEW", "选择要查看的内容"],
  ["Ваши разделы", "Your sections", "功能栏目"],
  ["Личный чек-лист", "Personal checklist", "个人安全清单"],
  ["Пройдите пять понятных шагов и отметьте свой прогресс.", "Follow five clear steps and track your progress.", "完成五个简单步骤并记录进度。"],
  ["Узнайте, как распознавать фишинг и защищать аккаунты.", "Learn how to spot phishing and protect your accounts.", "学习识别网络钓鱼并保护账户。"],
  ["Тренируйтесь замечать подозрительные сообщения на примерах.", "Practice spotting suspicious messages in examples.", "通过示例练习识别可疑信息。"],
  ["Пошаговая помощь при ссылке, взломе или потере устройства.", "Step-by-step help for suspicious links, account compromise, or a lost device.", "遇到可疑链接、账户被盗或设备丢失时，获取分步指引。"],
  ["Новости безопасности", "Security news", "安全资讯"],
  ["Свежие записи об уязвимостях из каталога CISA.", "Recent vulnerability entries from the CISA catalog.", "CISA 漏洞目录中的最新条目。"],
  ["Veyra AI", "Veyra AI", "Veyra AI"],
  ["Помощник готовится к запуску. Пока доступны чек-лист и планы действий.", "The assistant is in development. Checklists and response plans are available now.", "助手正在开发中。您现在可以使用安全清单和应急指南。"],
  ["Понятная безопасность — для каждого.", "Security made clear, for everyone.", "让每个人都能轻松理解安全。"],
  ["Отмечайте выполненные шаги — прогресс сохраняется в этом браузере.", "Check off completed steps. Your progress is saved in this browser.", "勾选已完成的步骤，进度保存在此浏览器中。"],
  ["Изучить разборы", "Explore threat guides", "阅读威胁解析"],
  ["ПРОСТЫЕ ШАГИ — СИЛЬНЕЕ ЗАЩИТА", "SIMPLE STEPS. STRONGER PROTECTION.", "简单步骤，强化防护"],
  ["План защиты", "Protection plan", "防护计划"],
  ["05 пунктов", "05 items", "05 项"],
  ["Отметки хранятся только в этом браузере", "Progress stays in this browser", "进度仅保存在此浏览器中"],
  ["СЛЕДУЮЩИЙ ШАГ VEYRA", "YOUR NEXT VEYRA STEP", "VEYRA 下一步建议"],
  ["Используйте уникальные пароли", "Use unique passwords", "使用唯一密码"],
  ["Начните с почты и важных аккаунтов: используйте для каждого отдельный длинный пароль. Менеджер паролей поможет не повторять их.", "Start with your email and important accounts. Use a separate, long password for each; a password manager can help you avoid reuse.", "从邮箱和重要账户开始，为每个账户设置独立且较长的密码。密码管理器可以帮助你避免重复使用密码。"],
  ["Перейти в Signal Lab", "Go to Signal Lab", "前往 Signal Lab"],
  ["Все", "All", "全部"],
  ["К выполнению", "To do", "待完成"],
  ["Готово", "Done", "已完成"],
  ["Скачать мой план", "Download my plan", "下载我的计划"],
  ["Очистить данные Veyra", "Clear Veyra data", "清除 Veyra 数据"],
  ["РЕКОМЕНДАЦИЯ", "RECOMMENDATION", "安全建议"],
  ["СТАТУС", "STATUS", "状态"],
  ["Для каждого аккаунта — свой, длинный пароль или фраза.", "Use a different, long password or passphrase for every account.", "为每个账户使用不同的长密码或密码短语。"],
  ["Включите двухфакторную аутентификацию", "Enable two-factor authentication", "启用双重身份验证"],
  ["Добавьте второй способ подтверждения входа, где это возможно.", "Add a second sign-in verification method wherever available.", "在可用的服务中添加第二种登录验证方式。"],
  ["Обновляйте устройства и приложения", "Keep devices and apps updated", "及时更新设备和应用"],
  ["Включите автоматические обновления для важных устройств.", "Turn on automatic updates for important devices.", "为重要设备启用自动更新。"],
  ["Настройте резервное копирование", "Set up backups", "设置备份"],
  ["Сделайте копии важных файлов и проверьте, что их можно восстановить.", "Back up important files and check that you can restore them.", "备份重要文件，并确认可以成功恢复。"],
  ["Проверяйте ссылки и отправителей", "Check links and senders", "核验链接和发件人"],
  ["Не спешите открывать неожиданные ссылки и вложения.", "Pause before opening unexpected links or attachments.", "打开意外收到的链接或附件前，请先确认。"],
  ["В этом фильтре пока нет пунктов.", "There are no items in this filter yet.", "此筛选条件下暂无项目。"],
  ["Не знаете, с чего начать? Включите двухфакторную аутентификацию для почты.", "Not sure where to start? Enable two-factor authentication for your email.", "不知道从哪里开始？先为邮箱启用双重身份验证。"],
  ["ЗНАТЬ УГРОЗУ — ЗНАЧИТ БЫТЬ ГОТОВЫМ", "KNOW THE THREAT. BE READY.", "了解威胁，做好准备"],
  ["Разборы угроз", "Threat guides", "威胁解析"],
  ["Понятные примеры и практические советы, чтобы увереннее распознавать риски.", "Clear examples and practical tips to help you recognize risks with confidence.", "通过清晰示例和实用建议，更有信心地识别风险。"],
  ["Попробовать тренажёр", "Try the practice lab", "试试安全训练"],
  ["УЧЕБНЫЕ МАТЕРИАЛЫ VEYRA", "VEYRA LEARNING RESOURCES", "VEYRA 学习资料"],
  ["Выберите тему", "Choose a topic", "选择主题"],
  ["2 коротких разбора", "2 short guides", "2 篇简短解析"],
  ["ФИШИНГ", "PHISHING", "网络钓鱼"],
  ["4 МИН ЧТЕНИЯ", "4 MIN READ", "阅读约 4 分钟"],
  ["«Срочная доставка»: как распознать поддельное сообщение", "“Urgent delivery”: how to spot a fake message", "“快递紧急通知”：如何识别伪造信息"],
  ["На что обратить внимание, прежде чем нажать на ссылку или вводить данные.", "What to check before clicking a link or entering information.", "点击链接或输入信息前，需要注意什么。"],
  ["Открыть разбор", "Read the guide", "阅读解析"],
  ["ЗАЩИТА АККАУНТА", "ACCOUNT SECURITY", "账户安全"],
  ["5 МИН ЧТЕНИЯ", "5 MIN READ", "阅读约 5 分钟"],
  ["Один пароль на всё: почему это риск", "One password for everything: why it is risky", "一个密码走天下：为什么有风险"],
  ["Разбираемся, как менеджер паролей помогает не полагаться на память.", "See how a password manager helps you avoid relying on memory.", "了解密码管理器如何帮助你不再依赖记忆。"],
  ["УЧЕБНЫЙ РАЗБОР · ФИШИНГ", "LEARNING GUIDE · PHISHING", "学习解析 · 网络钓鱼"],
  ["В сообщении могут торопить оплатить небольшую «комиссию» или подтвердить адрес по ссылке. Само имя отправителя и логотип не доказывают, что сообщение настоящее.", "A message may pressure you to pay a small “fee” or confirm an address through a link. A sender name or logo alone does not prove that the message is genuine.", "信息可能催促你支付一笔小额“费用”，或通过链接确认地址。发件人名称或徽标本身不能证明信息真实。"],
  ["Проверьте адрес отправителя и домен ссылки, не переходя по ней.", "Check the sender address and link domain without opening the link.", "不要打开链接，先检查发件人地址和链接域名。"],
  ["Откройте приложение или сайт службы доставки самостоятельно.", "Open the delivery service's app or website yourself.", "自行打开快递公司的应用或官方网站。"],
  ["Не вводите пароль, код подтверждения или данные карты по ссылке из неожиданного сообщения.", "Do not enter a password, verification code, or card details through a link in an unexpected message.", "不要通过意外信息中的链接输入密码、验证码或银行卡信息。"],
  ["Если сомневаетесь — свяжитесь с компанией через официальный канал, который нашли самостоятельно.", "If in doubt, contact the company through an official channel you found yourself.", "如有疑问，请通过自己找到的官方渠道联系该公司。"],
  ["УЧЕБНЫЙ РАЗБОР · АККАУНТЫ", "LEARNING GUIDE · ACCOUNTS", "学习解析 · 账户"],
  ["Если один и тот же пароль используется в нескольких местах, утечка в одном сервисе может поставить под угрозу и другие аккаунты.", "Reusing a password means a breach at one service can put your other accounts at risk too.", "如果多个服务使用同一个密码，一个服务发生泄露就可能危及其他账户。"],
  ["Используйте уникальный пароль для каждого важного аккаунта.", "Use a unique password for every important account.", "为每个重要账户使用唯一密码。"],
  ["Менеджер паролей может помочь создавать и хранить разные пароли.", "A password manager can help you create and store different passwords.", "密码管理器可以帮助你创建并保存不同的密码。"],
  ["Включите двухфакторную аутентификацию, особенно для почты и финансовых сервисов.", "Enable two-factor authentication, especially for email and financial services.", "启用双重身份验证，尤其是邮箱和金融服务。"],
  ["Никогда не сообщайте пароль или одноразовый код человеку, который просит их в сообщении или по телефону.", "Never share a password or one-time code with someone who asks for it by message or phone.", "不要向通过信息或电话索要密码或一次性验证码的人透露这些信息。"],
  ["Это образовательные разборы типичных сценариев, а не оперативные сводки об инцидентах.", "These are educational guides to common scenarios, not real-time incident reports.", "这些内容用于讲解常见情景，并非实时事件通报。"],
  ["VEYRA SIGNAL LAB · ТРЕНИРУЙТЕ ВНИМАНИЕ", "VEYRA SIGNAL LAB · TRAIN YOUR ATTENTION", "VEYRA SIGNAL LAB · 训练安全意识"],
  ["Пауза — тоже", "A pause is also", "暂停一下"],
  ["защита.", "a form of protection.", "也是一种保护。"],
  ["Три короткие ситуации помогут заметить сигналы обмана и выбрать безопасный следующий шаг.", "Three short scenarios help you spot signs of deception and choose a safer next step.", "三个简短情景将帮助你识别欺骗信号，并选择更安全的下一步。"],
  ["УЧЕБНЫЙ", "LEARNING", "学习"],
  ["РЕЖИМ", "MODE", "模式"],
  ["МИНИ-ТРЕНИРОВКА", "MINI PRACTICE", "迷你训练"],
  ["СООБЩЕНИЕ · ДОСТАВКА", "MESSAGE · DELIVERY", "信息 · 快递"],
  ["Вымышленный пример", "Fictional example", "虚构示例"],
  ["Сначала прочитайте сообщение", "Read the message first", "请先阅读信息"],
  ["Неизвестный отправитель", "Unknown sender", "未知发件人"],
  ["СЕЙЧАС", "NOW", "现在"],
  ["Посылка задержана", "Delivery delayed", "包裹已延误"],
  ["Чтобы курьер доставил посылку сегодня, оплатите небольшой сбор в течение 30 минут.", "Pay a small fee within 30 minutes to have your parcel delivered today.", "请在 30 分钟内支付一笔小额费用，以便快递员今天送达包裹。"],
  ["Кнопка «Оплатить» ведёт на parcel-post-help.example", "The “Pay” button leads to parcel-post-help.example", "“支付”按钮指向 parcel-post-help.example"],
  ["Какой следующий шаг будет безопаснее?", "Which next step is safer?", "哪一个下一步更安全？"],
  ["Открыть официальное приложение службы и проверить статус там.", "Open the delivery service's official app and check the status there.", "打开快递公司的官方应用并在那里查询状态。"],
  ["Перейти по ссылке: сумма небольшая, а сообщение срочное.", "Follow the link: the amount is small and the message is urgent.", "点击链接：金额不大，而且信息很紧急。"],
  ["Ответить отправителю и уточнить данные своей карты.", "Reply to the sender and provide your card details.", "回复发件人并提供银行卡信息。"],
  ["Ответы не отправляются и не привязаны к аккаунту.", "Answers are not sent or linked to an account.", "答案不会发送，也不会关联到账户。"],
  ["Проверить ответ", "Check answer", "查看答案"],
  ["Следующая ситуация", "Next scenario", "下一个情景"],
  ["Узнать результат", "See results", "查看结果"],
  ["ТРЕНИРОВКА ЗАВЕРШЕНА", "PRACTICE COMPLETE", "训练完成"],
  ["Пройти ещё раз", "Try again", "再试一次"],
  ["Тренажёр — это безопасная симуляция.", "This practice lab is a safe simulation.", "此训练是安全模拟。"],
  ["Все имена и сообщения вымышлены. Не открывайте реальные неожиданные ссылки и не сообщайте никому коды подтверждения.", "All names and messages are fictional. Do not open unexpected real links or share verification codes with anyone.", "所有姓名和信息均为虚构。不要打开现实中意外收到的链接，也不要向任何人透露验证码。"],
  ["ЗАКРЕПИТЕ ПОЛЕЗНУЮ ПРИВЫЧКУ", "BUILD A GOOD HABIT", "养成良好习惯"],
  ["Разобраться подробнее", "Learn more", "深入了解"],
  ["Откройте учебные разборы угроз.", "Explore the threat guides.", "阅读威胁解析。"],
  ["Проверить свою защиту", "Review your protection", "检查您的防护"],
  ["Пройдите личный чек-лист Veyra.", "Complete your Veyra personal checklist.", "完成 Veyra 个人安全清单。"],
  ["КОГДА НУЖЕН ПОНЯТНЫЙ ПЛАН", "WHEN YOU NEED A CLEAR PLAN", "需要清晰的应急方案时"],
  ["Что делать сейчас?", "What should I do now?", "现在该怎么办？"],
  ["Выберите ситуацию. Идите по шагам в удобном темпе — отметки сохраняются только в этом браузере.", "Choose a situation and work through the steps at your own pace. Progress is saved only in this browser.", "选择一种情况，按自己的节奏逐步处理。进度仅保存在此浏览器中。"],
  ["Проверить защиту", "Review your security", "检查安全设置"],
  ["Открыл подозрительную ссылку", "I opened a suspicious link", "我打开了可疑链接"],
  ["Ссылка, письмо или вложение", "Link, email, or attachment", "链接、邮件或附件"],
  ["Возможный взлом аккаунта", "Possible account compromise", "账户可能被盗"],
  ["Необычный вход или потеря доступа", "Unusual sign-in or lost access", "异常登录或无法访问"],
  ["Потерял устройство", "I lost a device", "我丢失了设备"],
  ["Телефон, планшет или ноутбук", "Phone, tablet, or laptop", "手机、平板电脑或笔记本"],
  ["СНАЧАЛА ОСТАНОВИТЕСЬ", "FIRST, PAUSE", "首先，暂停操作"],
  ["Дальнейшие шаги зависят от того, вводили ли вы данные или открывали файл.", "What to do next depends on whether you entered information or opened a file.", "下一步取决于你是否输入了信息或打开了文件。"],
  ["Не вводите больше никаких данных и не взаимодействуйте с сообщением. Если просто открыли страницу, закройте её.", "Do not enter any more information or interact with the message. If you only opened a page, close it.", "不要再输入任何信息，也不要与该信息互动。如果只是打开了网页，请关闭它。"],
  ["Закройте страницу или сообщение. Не вводите дополнительные данные и не скачивайте предложенные файлы.", "Close the page or message. Do not enter more information or download suggested files.", "关闭网页或信息。不要输入更多信息，也不要下载对方提供的文件。"],
  ["Если ввели пароль или код: откройте сервис через официальное приложение, смените пароль и завершите неизвестные сеансы. Повторно использованный пароль смените и в других сервисах.", "If you entered a password or code: open the service through its official app, change the password, and end unknown sessions. Change that password on any other service where you reused it.", "如果输入了密码或验证码：通过官方应用打开该服务，更改密码并结束未知会话。如果在其他服务重复使用了该密码，也请一并更改。"],
  ["Если вводили данные карты или переводили деньги: свяжитесь с банком через его официальное приложение или номер на карте и следуйте его рекомендациям.", "If you entered card details or sent money: contact your bank through its official app or the number on your card, and follow its guidance.", "如果输入了银行卡信息或转了钱：通过银行官方应用或银行卡上的电话联系银行，并按照其建议处理。"],
  ["Если скачали или открыли файл либо установили приложение: не запускайте его снова. Запустите проверку встроенными средствами защиты; на рабочем устройстве сразу сообщите IT-службе.", "If you downloaded or opened a file, or installed an app: do not run it again. Scan with built-in security tools; on a work device, notify IT immediately.", "如果下载或打开了文件，或安装了应用：不要再次运行。使用系统内置安全工具扫描；如果是工作设备，请立即通知 IT 部门。"],
  ["Проверьте способы восстановления доступа и двухфакторную аутентификацию для затронутого аккаунта.", "Check recovery methods and two-factor authentication for the affected account.", "检查受影响账户的恢复方式和双重身份验证设置。"],
  ["Открыл подозрительную ссылку", "I opened a suspicious link", "我打开了可疑链接"],
  ["Действуйте через официальный сервис с устройства, которому доверяете.", "Use the official service from a device you trust.", "请使用可信设备访问官方服务。"],
  ["Не переходите по ссылкам из тревожного письма. Откройте приложение или сайт сервиса самостоятельно.", "Do not follow links in alarming emails. Open the service's app or website yourself.", "不要点击令人担忧的邮件中的链接。请自行打开该服务的应用或网站。"],
  ["С доверенного устройства откройте официальный сайт или приложение и проверьте состояние аккаунта.", "From a trusted device, open the official website or app and check your account.", "使用可信设备打开官方网站或应用并检查账户。"],
  ["Смените затронутый пароль на уникальный. Если он повторялся, смените его и в других аккаунтах.", "Change the affected password to a unique one. If you reused it, change it on those other accounts too.", "将受影响账户的密码更改为唯一密码。如果重复使用过，也请更改其他账户的密码。"],
  ["Завершите неизвестные активные сеансы и удалите незнакомые подключённые приложения.", "End unknown active sessions and remove unfamiliar connected apps.", "结束未知的活动会话，并移除不熟悉的已连接应用。"],
  ["Проверьте резервный адрес и номер телефона, правила пересылки почты и настройки двухфакторной аутентификации.", "Check your recovery email and phone, email forwarding rules, and two-factor authentication settings.", "检查备用邮箱和电话号码、邮件转发规则以及双重身份验证设置。"],
  ["Если доступ потерян, свяжитесь с официальной поддержкой. При риске для платежей — обратитесь в банк через официальный канал.", "If you have lost access, contact official support. If payments may be at risk, contact your bank through an official channel.", "如果无法访问账户，请联系官方客服。如果付款可能存在风险，请通过官方渠道联系银行。"],
  ["Сначала защитите устройство и номер телефона с другого доверенного устройства.", "Use another trusted device to secure your device and phone number first.", "先使用另一台可信设备保护设备和电话号码。"],
  ["Если устройство не у вас, не пытайтесь самостоятельно встречаться с тем, кто его нашёл. Используйте официальный сервис поиска устройства.", "If you do not have the device, do not try to meet whoever found it. Use the manufacturer's official device-finding service.", "如果设备不在你手中，不要尝试与拾到设备的人见面。请使用制造商的官方设备查找服务。"],
  ["Через официальный сервис производителя найдите устройство и удалённо заблокируйте его, если такая возможность доступна.", "Use the manufacturer's official service to locate and remotely lock the device if available.", "如果可以，请通过制造商的官方服务定位并远程锁定设备。"],
  ["Если устройство украдено, свяжитесь с оператором через официальный канал и попросите приостановить SIM-карту.", "If the device was stolen, contact your carrier through an official channel and ask them to suspend the SIM.", "如果设备被盗，请通过官方渠道联系运营商并申请暂停 SIM 卡。"],
  ["С другого доверенного устройства смените пароль основной почты, завершите неизвестные сеансы и проверьте способы восстановления.", "From another trusted device, change your primary email password, end unknown sessions, and check recovery methods.", "使用另一台可信设备更改主要邮箱密码、结束未知会话并检查恢复方式。"],
  ["Если на устройстве были платёжные приложения или замечены незнакомые операции, немедленно свяжитесь с банком официальным способом.", "If the device had payment apps or you notice unfamiliar transactions, contact your bank immediately through an official channel.", "如果设备上有支付应用，或发现不熟悉的交易，请立即通过官方渠道联系银行。"],
  ["Удалённое стирание данных необратимо для несинхронизированных файлов. Перед этим оцените последствия и сверьтесь с инструкциями производителя.", "Remote wiping permanently deletes files that are not synced. Consider the consequences and check the manufacturer's instructions first.", "远程擦除会永久删除尚未同步的文件。操作前请评估后果并查阅制造商说明。"],
  ["Отмечайте только те шаги, которые действительно выполнили. При угрозе устройству вашей организации следуйте её правилам и обратитесь в IT-службу.", "Check only the steps you have actually completed. If an organization device is at risk, follow its policy and contact IT.", "只勾选你确实已完成的步骤。如果组织设备受到威胁，请遵循组织规定并联系 IT 部门。"],
  ["Снять отметки этого плана", "Reset this plan's checkmarks", "清除此方案的勾选项"],
  ["Это общие рекомендации, не замена поддержке сервиса, банка или специалиста по безопасности. Не сообщайте пароли и коды подтверждения — даже тому, кто представляется сотрудником поддержки.", "These general recommendations do not replace help from a service, bank, or security professional. Never share passwords or verification codes, even with someone claiming to be support.", "这些通用建议不能替代服务提供商、银行或安全专业人员的帮助。切勿透露密码或验证码，即使对方自称客服人员。"],
  ["Скоро", "Coming soon", "即将推出"],
  ["ГОТОВИМ К ЗАПУСКУ", "COMING SOON", "即将推出"],
  ["ИИ-помощник появится здесь позже. Сейчас чат отключён, сообщения не отправляются.", "The AI assistant will appear here later. Chat is currently disabled; no messages are sent.", "AI 助手稍后将在此推出。目前聊天功能已关闭，不会发送任何消息。"],
  ["РАЗДЕЛ В РАЗРАБОТКЕ", "IN DEVELOPMENT", "开发中"],
  ["ИИ-ассистент — скоро", "AI assistant — coming soon", "AI 助手 — 即将推出"],
  ["Пока помощник готовится, воспользуйтесь проверенными инструментами Veyra. Ваши отметки и сохранённые новости остаются только в этом браузере.", "While the assistant is in development, use Veyra's available tools. Your checklist and saved news stay in this browser.", "助手开发期间，请使用 Veyra 现有工具。清单进度和已保存资讯仅保留在此浏览器中。"],
  ["Нужна помощь сейчас?", "Need help now?", "现在需要帮助？"],
  ["Пошаговые планы при взломе, подозрительной ссылке и потере устройства.", "Step-by-step plans for account compromise, suspicious links, and lost devices.", "账户被盗、遇到可疑链接或设备丢失时的分步指南。"],
  ["Укрепить аккаунты", "Strengthen your accounts", "加强账户安全"],
  ["Проверьте пароли, MFA, резервные копии и обновления.", "Review passwords, MFA, backups, and updates.", "检查密码、多重身份验证、备份和更新。"],
  ["Читайте и сохраняйте записи об известных уязвимостях.", "Read and save entries about known vulnerabilities.", "阅读并保存已知漏洞条目。"],
  ["Читать разборы", "Read threat guides", "阅读威胁解析"],
  ["Записи из официального каталога CISA.", "Entries from the official CISA catalog.", "来自 CISA 官方目录的条目。"],
  ["ВАЖНОЕ ИЗ ПЕРВОИСТОЧНИКА", "IMPORTANT UPDATES FROM THE SOURCE", "来自一手来源的重要信息"],
  ["Свежие добавления", "Latest additions", "最新收录"],
  ["Новые записи каталога CISA об уязвимостях, которые уже замечены в реальных атаках.", "Recent CISA catalog entries for vulnerabilities observed in real-world attacks.", "CISA 漏洞目录近期收录的、已在真实攻击中出现的漏洞。"],
  ["Открыть каталог CISA", "Open the CISA catalog", "打开 CISA 目录"],
  ["CISA · КАТАЛОГ KEV", "CISA · KEV CATALOG", "CISA · KEV 目录"],
  ["Последние добавления", "Latest entries", "最新条目"],
  ["Каталог подтверждает эксплуатацию уязвимости. Это не означает, что затронуты ваши устройства.", "The catalog confirms exploitation of a vulnerability. It does not mean your devices are affected.", "该目录确认漏洞已遭利用，但这并不意味着你的设备受到影响。"],
  ["Обновить", "Refresh", "刷新"],
  ["Найти продукт или CVE", "Find a product or CVE", "搜索产品或 CVE"],
  ["Фильтр новостей", "News filters", "资讯筛选"],
  ["Все записи", "All entries", "全部记录"],
  ["Связаны с ransomware", "Ransomware-related", "与勒索软件攻击有关"],
  ["CISA отмечает использование в ransomware-кампаниях", "CISA reports known use in ransomware campaigns", "CISA 确认该漏洞曾用于勒索软件攻击"],
  ["Показать ещё", "Show more", "显示更多"],
  ["Сохранённые", "Saved", "已保存"],
  ["Управление сохранёнными новостями", "Manage saved news", "管理已保存的资讯"],
  ["Скачать список", "Download list", "下载列表"],
  ["Очистить список", "Clear list", "清空列表"],
  ["Источник: каталог CISA · обновлено", "Source: CISA catalog · updated", "来源：CISA 目录 · 更新于"],
  ["Источник: CISA ↗", "Source: CISA ↗", "来源：CISA ↗"],
  ["Сохранено", "Saved", "已保存"],
  ["Сохранить", "Save", "保存"],
  ["По вашему запросу ничего не найдено.", "No results match your search.", "没有找到符合搜索条件的结果。"],
  ["Сохранённых записей пока нет. Добавляйте их кнопкой «Сохранить» в карточках CISA.", "No saved entries yet. Save items from the CISA cards to add them here.", "暂无已保存条目。点击 CISA 卡片上的“保存”即可添加。"],
  ["Источник данных —", "Data source —", "数据来源 —"],
  ["официальный каталог CISA KEV", "the official CISA KEV catalog", "CISA KEV 官方目录"],
  ["Записи относятся преимущественно к программам и устройствам организаций. Если продукт вам незнаком, не устанавливайте ничего по новости; обновляйте программы через встроенную функцию или официальный сайт производителя. Описания публикуются CISA на английском.", "These entries mainly concern software and devices used by organizations. If you do not recognize a product, do not install anything from a news item; update software through its built-in feature or the vendor's official website. CISA publishes descriptions in English.", "这些条目主要涉及组织使用的软件和设备。如果你不认识某个产品，请勿根据新闻安装任何内容；请通过软件内置功能或厂商官网更新。CISA 的描述以英文发布。"],
  [". Записи относятся преимущественно к программам и устройствам организаций. Если продукт вам незнаком, не устанавливайте ничего по новости; обновляйте программы через встроенную функцию или официальный сайт производителя. Описания публикуются CISA на английском.", ". These entries mainly concern software and devices used by organizations. If you do not recognize a product, do not install anything from a news item; update software through its built-in feature or the vendor's official website. CISA publishes descriptions in English.", "。这些条目主要涉及组织使用的软件和设备。如果你不认识某个产品，请勿根据新闻安装任何内容；请通过软件内置功能或厂商官网更新。CISA 的描述以英文发布。"],
  ["СЕКРЕТЫ НЕ НУЖНЫ", "NO SECRETS NEEDED", "无需提供机密信息"],
  ["ЗНАТЬ УГРОЗУ — ЗНАЧИТ БЫТЬ ГОТОВЫМ", "KNOW THE THREAT. BE READY.", "了解威胁，做好准备"],
  ["СНАЧАЛА ОСТАНОВИТЕСЬ", "FIRST, PAUSE", "首先，暂停操作"],
  ["Не удалось прочитать сохранённые отметки. Их можно отметить заново.", "Could not read saved checklist progress. You can mark the steps again.", "无法读取已保存的清单进度。你可以重新勾选步骤。"],
  ["Браузер не сохранил отметки. Прогресс останется до закрытия страницы.", "The browser could not save your progress. It will remain until you close this page.", "浏览器无法保存进度。关闭此页面前，进度仍会保留。"],
  ["Не удалось подготовить файл. Попробуйте ещё раз в другом браузере.", "Could not prepare the file. Try again in another browser.", "无法准备文件。请尝试使用其他浏览器。"],
  ["Удалить данные Veyra из этого браузера? Будут удалены отметки чек-листа, результаты Signal Lab, очки опыта и достижения, прогресс обучения, планы действий и сохранённые записи CISA. Это действие нельзя отменить.", "Delete Veyra data from this browser? This removes checklist progress, Signal Lab results, experience points, achievements, learning progress, response plans, and saved CISA entries. This cannot be undone.", "要从此浏览器删除 Veyra 数据吗？这将删除清单进度、Signal Lab 成绩、经验值、成就、学习进度、应急方案和已保存的 CISA 条目。此操作无法撤销。"],
  ["Не удалось очистить данные Veyra. Проверьте настройки хранения браузера и попробуйте ещё раз.", "Could not clear Veyra data. Check your browser's storage settings and try again.", "无法清除 Veyra 数据。请检查浏览器存储设置后重试。"],
  ["Удалить все сохранённые записи CISA из этого браузера?", "Delete all saved CISA entries from this browser?", "要从此浏览器删除所有已保存的 CISA 条目吗？"],
  ["Список сохранённых записей очищен в этом браузере.", "Saved entries were cleared from this browser.", "已清除此浏览器中保存的条目。"],
  ["Не удалось прочитать сохранённые планы. Отметки можно поставить заново.", "Could not read saved plans. You can check the steps again.", "无法读取已保存的方案。你可以重新勾选步骤。"],
  ["Браузер не сохранил отметки. Они останутся только до закрытия страницы.", "The browser could not save your progress. It will remain only until you close this page.", "浏览器无法保存进度。关闭此页面前，进度仍会保留。"],
  ["Снять отметки только у этого плана?", "Reset checkmarks for this plan only?", "仅清除此方案的勾选项吗？"],
  ["Не удалось прочитать сохранённые новости. Их можно добавить заново.", "Could not read saved news. You can save the items again.", "无法读取已保存的资讯。你可以重新保存条目。"],
  ["Браузер не сохранил список новостей.", "The browser could not save the news list.", "浏览器无法保存资讯列表。"],
  ["Дата не указана", "Date not provided", "未提供日期"],
  ["CVE не указан", "CVE not provided", "未提供 CVE"],
  ["CISA включила эту уязвимость в каталог KEV.", "CISA added this vulnerability to the KEV catalog.", "CISA 已将此漏洞加入 KEV 目录。"],
  ["Рекомендация CISA", "CISA recommendation", "CISA 建议"],
  ["Сохранённые записи относятся к публичному каталогу CISA и не содержат данных об устройстве пользователя.", "Saved entries come from CISA's public catalog and contain no information about the user's devices.", "已保存条目来自 CISA 公共目录，不包含用户设备信息。"],
  ["Не удалось скачать список. Попробуйте ещё раз.", "Could not download the list. Please try again.", "无法下载列表，请重试。"],
  ["Не удалось загрузить каталог CISA.", "Could not load the CISA catalog.", "无法加载 CISA 目录。"],
  ["Сервер вернул данные каталога в неизвестном формате.", "The server returned catalog data in an unknown format.", "服务器返回了无法识别格式的目录数据。"],
  ["Загружаем свежие записи CISA…", "Loading the latest CISA entries…", "正在加载 CISA 最新条目…"],
  ["Данные загружены из официального каталога CISA.", "Data loaded from the official CISA catalog.", "数据已从 CISA 官方目录加载。"],
  ["Не удалось связаться с локальным сервером. Запустите server.ps1 и попробуйте снова.", "Could not reach the local server. Start server.ps1 and try again.", "无法连接本地服务器。请启动 server.ps1 后重试。"],
  ["Дата", "Date", "日期"],
  ["Прогресс", "Progress", "进度"],
  ["Создано в этом браузере. Пароли и другие секреты в файл не включаются.", "Created in this browser. Passwords and other secrets are not included.", "此文件由本浏览器生成，不包含密码或其他机密信息。"],
  ["VEYRA — ЛИЧНЫЙ ПЛАН ЦИФРОВОЙ БЕЗОПАСНОСТИ", "VEYRA — PERSONAL DIGITAL SECURITY PLAN", "VEYRA — 个人数字安全计划"],
  ["VEYRA — СОХРАНЁННЫЕ ЗАПИСИ CISA KEV", "VEYRA — SAVED CISA KEV ENTRIES", "VEYRA — 已保存的 CISA KEV 条目"],
  ["Дата экспорта", "Export date", "导出日期"],
  ["Количество записей", "Number of entries", "条目数量"],
  ["Название не указано", "Title not provided", "未提供标题"],
  ["Производитель и продукт", "Vendor and product", "厂商和产品"],
  ["Не указаны", "Not provided", "未提供"],
  ["Дата добавления в каталог", "Date added to catalog", "加入目录日期"],
  ["Описание", "Description", "描述"],
  ["Не указано", "Not provided", "未提供"],
  ["Смотрите рекомендации производителя.", "See the vendor's recommendations.", "请查看厂商建议。"],
  ["Ситуация", "Scenario", "情景"],
  ["УЧЕБНЫЙ РЕЖИМ", "LEARNING MODE", "学习模式"],
  ["Прогресс тренировки", "Practice progress", "训练进度"],
  ["Учебный режим", "Learning mode", "学习模式"],
  ["Учебное сообщение", "Practice message", "练习信息"],
  ["СРОЧНОЕ ПИСЬМО · ВХОД В АККАУНТ", "EMAIL · ACCOUNT SIGN-IN", "邮件 · 账户登录"],
  ["Служба поддержки", "Support team", "客服团队"],
  ["Письмо, которого вы не ждали", "An email you were not expecting", "一封意料之外的邮件"],
  ["Подтвердите отмену входа", "Confirm sign-in cancellation", "确认取消登录"],
  ["Мы заметили новый вход. Ответьте на это письмо одноразовым кодом, чтобы поддержка отменила его.", "We noticed a new sign-in. Reply to this email with your one-time code so support can cancel it.", "我们发现了一次新的登录。请回复此邮件并提供一次性验证码，以便客服取消登录。"],
  ["Запрашивается код подтверждения из SMS", "A verification code from SMS is requested", "对方正在索要短信验证码"],
  ["Отправить код: он нужен поддержке, чтобы защитить аккаунт.", "Send the code; support needs it to protect the account.", "发送验证码，客服需要它来保护账户。"],
  ["Не сообщать код; открыть сервис напрямую и проверить активные сеансы.", "Do not share the code. Open the service directly and check active sessions.", "不要透露验证码；直接打开服务并检查活动会话。"],
  ["Переслать письмо друзьям и спросить, выглядит ли оно настоящим.", "Forward the email to friends and ask if it looks genuine.", "把邮件转发给朋友，询问它看起来是否真实。"],
  ["Одноразовый код предназначен только для вас. Не пересылайте его даже человеку, который представляется поддержкой; состояние аккаунта проверяйте через официальный сайт или приложение.", "A one-time code is for you only. Never forward it, even to someone claiming to be support; check your account through the official website or app.", "一次性验证码仅供本人使用。即使对方自称客服，也不要转发；请通过官方网站或应用检查账户状态。"],
  ["ВЛОЖЕНИЕ · РАБОЧИЙ ЧАТ", "ATTACHMENT · WORK CHAT", "附件 · 工作聊天"],
  ["Коллега", "Colleague", "同事"],
  ["Неожиданное личное сообщение", "Unexpected direct message", "意外的私信"],
  ["Срочно посмотри таблицу", "Please check this spreadsheet urgently", "请紧急查看这份表格"],
  ["Во вложении таблица с расписанием. Открой её и нажми «Включить содержимое», иначе документ не покажет данные.", "The schedule is attached. Open it and click “Enable content” or the document will not show the data.", "附件中有一份日程表。打开后请点击“启用内容”，否则文档不会显示数据。"],
  ["Вложение: schedule.xlsm · включение макросов", "Attachment: schedule.xlsm · asks to enable macros", "附件：schedule.xlsm · 要求启用宏"],
  ["Включить содержимое, раз файл пришёл от знакомого имени.", "Enable content because the file came from a familiar name.", "文件来自熟悉的名字，因此启用内容。"],
  ["Скачать файл на телефон и открыть там.", "Download the file to your phone and open it there.", "将文件下载到手机并在那里打开。"],
  ["Не включать макросы; уточнить у коллеги по известному каналу и следовать правилам организации.", "Do not enable macros. Verify with your colleague through a known channel and follow your organization's policy.", "不要启用宏。通过已知渠道向同事核实，并遵循组织规定。"],
  ["Знакомое имя отправителя не гарантирует, что сообщение подлинное. Неожиданные вложения и просьба включить макросы требуют проверки по отдельному, уже известному каналу.", "A familiar sender name does not prove a message is genuine. Verify unexpected attachments and requests to enable macros through a separate, trusted channel.", "熟悉的发件人名称并不能证明信息真实。遇到意外附件或启用宏的请求，请通过独立且可信的渠道核实。"],
  ["Сначала включите второй способ входа для почты: через настройки безопасности официального приложения или сайта.", "First, enable a second sign-in method for your email through the security settings in its official app or website.", "首先通过邮箱官方应用或网站的安全设置，启用第二种登录验证方式。"],
  ["Проверьте настройки телефона и компьютера. Включите автоматические обновления системы и приложений.", "Check your phone and computer settings. Turn on automatic updates for the operating system and apps.", "检查手机和电脑设置，并为操作系统和应用启用自动更新。"],
  ["Сохраните важные файлы в отдельную резервную копию и убедитесь, что сможете восстановить хотя бы один файл.", "Keep a separate backup of important files and make sure you can restore at least one file.", "将重要文件单独备份，并确认至少可以恢复一个文件。"],
  ["Перед действием проверьте отправителя и адрес сайта. При сомнении откройте нужный сервис самостоятельно, а не по ссылке из сообщения.", "Before taking action, check the sender and website address. If unsure, open the service yourself instead of following a message link.", "操作前请核验发件人和网站地址。如有疑问，请自行打开相关服务，不要点击信息中的链接。"],
  ["Отличный результат. Закрепите привычки в Signal Lab: пройдите короткую практику на вымышленных примерах.", "Excellent result. Reinforce these habits in Signal Lab with a short practice using fictional examples.", "表现出色。通过 Signal Lab 的虚构案例练习，巩固这些习惯。"],
  ["Хорошее начало. В реальной ситуации не спешите и проверяйте неожиданные просьбы через известный вам канал.", "A good start. In real situations, pause and verify unexpected requests through a channel you already trust.", "开了个好头。在现实情境中，请不要急于行动，并通过可信渠道核实意外请求。"],
  ["Это навык, который можно натренировать. Просмотрите объяснения и попробуйте ещё раз.", "This is a skill you can practice. Review the explanations and try again.", "这项技能可以通过练习提升。请查看说明后再试一次。"],
  ["Результат не сохранён — тренировка остаётся только в этой вкладке.", "Your score was not saved. This practice remains only in this tab.", "成绩未保存。本次训练仅在此标签页中保留。"],
  ["Браузер не сохранил результат тренировки.", "The browser could not save your practice score.", "浏览器无法保存训练成绩。"],
  ["Верно — хороший выбор.", "Correct — good choice.", "正确，选择得很好。"],
  ["Ничего страшного — это и есть тренировка.", "That's okay — this is what practice is for.", "没关系，这正是练习的意义。"],
  ["Срочность, неожиданный платёж и незнакомый адрес — повод остановиться. Проверьте доставку через приложение или сайт, который открыли самостоятельно.", "Urgency, an unexpected payment, and an unfamiliar address are reasons to pause. Check the delivery in an app or website you opened yourself.", "紧迫语气、意外付款和陌生地址都是需要暂停的信号。请通过自行打开的应用或网站查询快递。"],
  ["Не удалось очистить данные Veyra. Проверьте настройки хранения браузера и попробуйте ещё раз.", "Could not clear Veyra data. Check your browser's storage settings and try again.", "无法清除 Veyra 数据。请检查浏览器存储设置后重试。"],
  ["Не удалось обновить CISA; показаны ранее загруженные данные от", "CISA could not be refreshed; showing previously loaded data from", "无法刷新 CISA；正在显示之前加载的数据，时间："],
  ["Данные загружены из официального каталога CISA.", "Data loaded from the official CISA catalog.", "数据已从 CISA 官方目录加载。"],
  ["Не удалось скачать список. Попробуйте ещё раз.", "Could not download the list. Please try again.", "无法下载列表，请重试。"],
  ["Язык не сохранён. Настройка действует до закрытия вкладки.", "Language preference was not saved. It will last until this tab is closed.", "语言设置未能保存，关闭此标签页后将失效。"],
  ["Veyra помогает спокойно и понятно заботиться о личной цифровой безопасности.", "Veyra helps you take care of your personal digital security with clarity and confidence.", "Veyra 帮助你清晰、安心地维护个人数字安全。"],
  ["Личный чек-лист цифровой безопасности Veyra: пароли, двухфакторная аутентификация, обновления, копии и ссылки.", "Veyra's personal digital security checklist: passwords, two-factor authentication, updates, backups, and links.", "Veyra 个人数字安全清单：密码、双重身份验证、更新、备份和链接。"],
  ["Понятные учебные разборы киберугроз и советы по личной цифровой безопасности от Veyra.", "Clear educational guides to cyber threats and personal digital security tips from Veyra.", "Veyra 提供清晰的网络威胁解析和个人数字安全建议。"],
  ["Veyra Signal Lab — короткая интерактивная тренировка внимательности к подозрительным сообщениям.", "Veyra Signal Lab — a short interactive exercise in spotting suspicious messages.", "Veyra Signal Lab — 识别可疑信息的简短互动训练。"],
  ["Пошаговые планы Veyra: что делать при подозрительной ссылке, возможном взломе аккаунта или потере устройства.", "Veyra step-by-step plans for suspicious links, possible account compromise, or a lost device.", "Veyra 分步指南：遇到可疑链接、账户可能被盗或设备丢失时该怎么办。"],
  ["Свежие официальные сообщения CISA о подтверждённо эксплуатируемых уязвимостях.", "Latest official CISA notices about vulnerabilities confirmed to be exploited.", "CISA 关于已确认遭利用漏洞的最新官方通知。"],
  ["ИИ-помощник Veyra скоро появится. Пока доступны чек-лист, новости CISA и планы действий.", "The Veyra AI assistant is coming soon. The checklist, CISA news, and response plans are available now.", "Veyra AI 助手即将推出。目前可使用安全清单、CISA 资讯和应急指南。"],
  ["Снять отметки только у этого плана действий?", "Reset checkmarks for this response plan only?", "仅清除此应急方案的勾选项吗？"],
  ["Снять отметки только у этого плана действий?", "Reset checkmarks for this response plan only?", "仅清除此应急方案的勾选项吗？"],
  ["шагов выполнено", "steps completed", "项已完成"],
  ["ГОТОВО", "DONE", "已完成"],
  ["Базовый план выполнен", "Basic plan complete", "基础计划已完成"],
  ["ЗАЩИТА УЧЁТНОЙ ЗАПИСИ", "ACCOUNT SECURITY", "账户安全"],
  ["ЗАЩИТА УСТРОЙСТВА", "DEVICE SECURITY", "设备安全"],
  ["Снять отметки только у этого плана?", "Reset this plan's checkmarks?", "清除此方案的勾选项吗？"],
  ["СКОРО", "COMING SOON", "即将推出"],
];

const localeNames = {
  ru: "ru-RU",
  en: "en-US",
  "zh-CN": "zh-CN",
};

const dictionaries = {
  en: new Map(translations.map(([source, english]) => [source, english])),
  "zh-CN": new Map(translations.map(([source, , chinese]) => [source, chinese])),
};

const originalText = new WeakMap();
const originalAttributes = new WeakMap();
const pageTitle = document.title;
const metaDescription = document.querySelector('meta[name="description"]');
const originalDescription = metaDescription ? metaDescription.content : "";
let language = "ru";
let languageStorageUnavailable = false;

function getStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return Object.prototype.hasOwnProperty.call(localeNames, stored) ? stored : "ru";
  } catch (error) {
    languageStorageUnavailable = true;
    return "ru";
  }
}

function localizeDate(value, targetLanguage) {
  const months = {
    января: 0, февраля: 1, марта: 2, апреля: 3, мая: 4, июня: 5,
    июля: 6, августа: 7, сентября: 8, октября: 9, ноября: 10, декабря: 11,
  };
  const match = value.match(/^(\d{1,2}) ([а-яё]+) (\d{4}) г\.$/i);
  if (!match || !Object.prototype.hasOwnProperty.call(months, match[2].toLocaleLowerCase("ru"))) {
    return value;
  }

  const date = new Date(Number(match[3]), months[match[2].toLocaleLowerCase("ru")], Number(match[1]));
  return new Intl.DateTimeFormat(localeNames[targetLanguage], {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function translateDynamic(value, targetLanguage) {
  if (targetLanguage === "ru") {
    return value;
  }

  let match = value.match(/^Отметить шаг (\d+): (.+)$/);
  if (match) {
    const translatedStep = translateValue(match[2], targetLanguage);
    return targetLanguage === "en"
      ? `Mark step ${match[1]}: ${translatedStep}`
      : `标记第 ${match[1]} 步：${translatedStep}`;
  }

  match = value.match(/^(\d+) из (\d+) шагов выполнено$/);
  if (match) {
    return targetLanguage === "en"
      ? `${match[1]} of ${match[2]} steps completed`
      : `已完成 ${match[1]}/${match[2]} 项`;
  }

  match = value.match(/^ШАГ (\d+) ИЗ (\d+)$/);
  if (match) {
    return targetLanguage === "en"
      ? `STEP ${match[1]} OF ${match[2]}`
      : `第 ${match[1]} 步，共 ${match[2]} 步`;
  }

  match = value.match(/^СИТУАЦИЯ (\d+) ИЗ (\d+)$/);
  if (match) {
    return targetLanguage === "en"
      ? `SCENARIO ${match[1]} OF ${match[2]}`
      : `情景 ${match[1]}/${match[2]}`;
  }

  match = value.match(/^Показано (\d+) из (\d+) записей$/);
  if (match) {
    return targetLanguage === "en"
      ? `Showing ${match[1]} of ${match[2]} entries`
      : `显示 ${match[1]}/${match[2]} 条`;
  }

  match = value.match(/^(\d+) из (\d+) записей$/);
  if (match) {
    return targetLanguage === "en"
      ? `${match[1]} of ${match[2]} entries`
      : `${match[1]}/${match[2]} 条`;
  }

  match = value.match(/^(\d+) из (\d+) тем изучено$/);
  if (match) {
    return targetLanguage === "en"
      ? `${match[1]} of ${match[2]} topics completed`
      : `已完成 ${match[1]}/${match[2]} 个主题`;
  }

  match = value.match(/^(\d+) из (\d+) — ваш результат$/);
  if (match) {
    return targetLanguage === "en"
      ? `${match[1]} of ${match[2]} — your score`
      : `你的成绩：${match[1]}/${match[2]}`;
  }

  match = value.match(/^Лучший результат в этом браузере: (\d+) из (\d+)$/);
  if (match) {
    return targetLanguage === "en"
      ? `Best score in this browser: ${match[1]} of ${match[2]}`
      : `此浏览器中的最佳成绩：${match[1]}/${match[2]}`;
  }

  match = value.match(/^Источник: каталог CISA · обновлено (.+)$/);
  if (match) {
    return targetLanguage === "en"
      ? `Source: CISA catalog · updated ${match[1]}`
      : `来源：CISA 目录 · 更新于 ${match[1]}`;
  }

  match = value.match(/^Не удалось обновить CISA; показаны ранее загруженные данные от (.+)$/);
  if (match) {
    return targetLanguage === "en"
      ? `CISA could not be refreshed; showing previously loaded data from ${match[1]}`
      : `无法刷新 CISA；正在显示之前加载的数据，时间：${match[1]}`;
  }

  return localizeDate(value, targetLanguage);
}

function translateValue(value, targetLanguage) {
  if (targetLanguage === "ru") {
    return value;
  }

  return dictionaries[targetLanguage].get(value) || translateDynamic(value, targetLanguage);
}

function translateTextNode(node) {
  if (!originalText.has(node)) {
    originalText.set(node, node.nodeValue);
  }

  const original = originalText.get(node);
  const leading = original.match(/^\s*/)[0];
  const trailing = original.match(/\s*$/)[0];
  const text = original.trim();
  const translated = translateValue(text, language);
  const nextValue = `${leading}${translated}${trailing}`;
  if (node.nodeValue !== nextValue) {
    node.nodeValue = nextValue;
  }
}

function translateAttribute(element, attribute) {
  let attributes = originalAttributes.get(element);
  if (!attributes) {
    attributes = new Map();
    originalAttributes.set(element, attributes);
  }
  if (!attributes.has(attribute)) {
    attributes.set(attribute, element.getAttribute(attribute));
  }

  const original = attributes.get(attribute);
  const translated = translateValue(original, language);
  if (element.getAttribute(attribute) !== translated) {
    element.setAttribute(attribute, translated);
  }
}

function translateTree(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    translateTextNode(node);
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) {
    return;
  }

  if (node.nodeType === Node.ELEMENT_NODE) {
    ["aria-label", "placeholder", "title"].forEach((attribute) => {
      if (node.hasAttribute(attribute)) {
        translateAttribute(node, attribute);
      }
    });
  }
  node.childNodes.forEach(translateTree);
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.title = translateValue(pageTitle, language);
  if (metaDescription) {
    metaDescription.content = translateValue(originalDescription, language);
  }
  translateTree(document.body);
  window.dispatchEvent(new CustomEvent("veyra:languagechange", { detail: { language } }));
}

function showLanguageStorageNotice() {
  const toast = document.querySelector("#storage-toast");
  if (!toast) {
    return;
  }

  const message = "Язык не сохранён. Настройка действует до закрытия вкладки.";
  toast.textContent = translateValue(message, language);
  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 5000);
}

function initializeLanguageSelector() {
  const topbar = document.querySelector(".topbar-right");
  if (!topbar) {
    return;
  }

  const themeButton = document.createElement("button");
  themeButton.className = "theme-toggle";
  themeButton.type = "button";
  themeButton.setAttribute("aria-label", "Переключить тему оформления");
  themeButton.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    applyTheme();
    renderThemeButton();
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      showThemeStorageNotice();
    }
  });
  topbar.append(themeButton);

  const label = document.createElement("label");
  label.className = "language-switcher";
  const accessibleLabel = document.createElement("span");
  accessibleLabel.className = "visually-hidden";
  accessibleLabel.textContent = "Язык сайта";
  const select = document.createElement("select");
  select.id = "language-select";
  select.setAttribute("aria-label", "Язык сайта");
  [
    ["ru", "Русский"],
    ["en", "English"],
    ["zh-CN", "简体中文"],
  ].forEach(([value, name]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = name;
    select.append(option);
  });
  select.value = language;
  select.addEventListener("change", () => {
    language = select.value;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch (error) {
      showLanguageStorageNotice();
    }
    applyLanguage();
  });

  label.append(accessibleLabel, select);
  topbar.append(label);
}

function renderThemeButton() {
  const button = document.querySelector(".theme-toggle");
  if (!button) {
    return;
  }

  const label = theme === "dark" ? "Светлая тема" : "Тёмная тема";
  const icon = theme === "dark"
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" /></svg>';
  button.innerHTML = `${icon}<span>${translateValue(label, language)}</span>`;
  button.setAttribute("aria-label", translateValue("Переключить тему оформления", language));
  button.setAttribute("title", translateValue("Переключить тему оформления", language));
}

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.content = theme === "dark" ? "#11131a" : "#f6f7fb";
  }
  renderThemeButton();
}

function getStoredTheme() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch (error) {
    return "light";
  }
}

function showThemeStorageNotice() {
  const toast = document.querySelector("#storage-toast");
  if (!toast) {
    return;
  }

  toast.textContent = translateValue(
    "Тема не сохранена. Настройка действует до закрытия вкладки.",
    language,
  );
  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 5000);
}

let theme = getStoredTheme();
window.addEventListener("veyra:languagechange", renderThemeButton);
applyTheme();
language = getStoredLanguage();
initializeLanguageSelector();
applyLanguage();
if (languageStorageUnavailable) {
  showLanguageStorageNotice();
}

const languageObserver = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    if (mutation.type === "characterData") {
      translateTextNode(mutation.target);
    } else if (mutation.type === "attributes" && mutation.target instanceof Element) {
      translateAttribute(mutation.target, mutation.attributeName);
    } else {
      mutation.addedNodes.forEach(translateTree);
    }
  });
});

languageObserver.observe(document.body, {
  attributes: true,
  attributeFilter: ["aria-label", "placeholder", "title"],
  characterData: true,
  childList: true,
  subtree: true,
});

window.veyraI18n = {
  language: () => language,
  locale: () => localeNames[language],
  translate: (value) => translateValue(value, language),
};
