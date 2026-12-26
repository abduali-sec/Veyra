const STORAGE_KEY = "veyra-checklist-v1";
const PRACTICE_STORAGE_KEY = "veyra-signal-lab-best-v1";
const RESPONSE_STORAGE_KEY = "veyra-response-plans-v1";
const PROFILE_STORAGE_KEY = "veyra-profile-v1";
const NEWS_SAVED_KEY = "veyra-news-saved-v1";
const VEYRA_STORAGE_KEYS = [
  STORAGE_KEY,
  PRACTICE_STORAGE_KEY,
  RESPONSE_STORAGE_KEY,
  PROFILE_STORAGE_KEY,
  NEWS_SAVED_KEY,
  "veyra-language-v1",
  "veyra-theme-v1",
  "veyra-learning-progress-v1",
];
const CHECKLIST_TOTAL = 5;
const CHECKLIST_GUIDANCE = {
  "unique-passwords": "Начните с почты и важных аккаунтов: используйте для каждого отдельный длинный пароль. Менеджер паролей поможет не повторять их.",
  mfa: "Сначала включите второй способ входа для почты: через настройки безопасности официального приложения или сайта.",
  updates: "Проверьте настройки телефона и компьютера. Включите автоматические обновления системы и приложений.",
  backups: "Сохраните важные файлы в отдельную резервную копию и убедитесь, что сможете восстановить хотя бы один файл.",
  links: "Перед действием проверьте отправителя и адрес сайта. При сомнении откройте нужный сервис самостоятельно, а не по ссылке из сообщения.",
};
const PROFILE_LESSON_IDS = ["phishing", "passwords", "mfa"];
const PROFILE_RESPONSE_CASE_IDS = ["clicked-link", "account-risk", "lost-device"];
const PROFILE_TASK_EXPERIENCE = Object.fromEntries([
  ...Object.keys(CHECKLIST_GUIDANCE).map((id) => [`checklist:${id}`, 10]),
  ...PROFILE_LESSON_IDS.map((id) => [`learning:${id}`, 15]),
  ...PROFILE_RESPONSE_CASE_IDS.flatMap((caseId) =>
    Array.from({ length: 5 }, (_, index) => [`response:${caseId}:${index}`, 5])),
  ...[1, 2, 3].map((score) => [`practice:${score}`, 10]),
]);
const PROFILE_ACHIEVEMENTS = [
  {
    id: "first-step",
    title: "Первый шаг",
    description: "Выполните любое действие на сайте и получите первые очки опыта.",
    experience: 5,
    icon: "✦",
  },
  {
    id: "checklist-complete",
    title: "Базовая защита",
    description: "Отметьте все пять пунктов чек-листа.",
    experience: 25,
    icon: "✓",
  },
  {
    id: "learning-complete",
    title: "Путь знаний",
    description: "Изучите все три материала в разделе «Разборы угроз».",
    experience: 25,
    icon: "◇",
  },
  {
    id: "practice-perfect",
    title: "Внимательный аналитик",
    description: "Наберите 3 из 3 в Signal Lab.",
    experience: 25,
    icon: "◎",
  },
  {
    id: "response-complete",
    title: "Готов к действию",
    description: "Выполните все шаги хотя бы одного плана.",
    experience: 25,
    icon: "↗",
  },
];
const checkboxes = [...document.querySelectorAll("[data-check]")];
const scoreNumber = document.querySelector("#score-number");
const scoreCaption = document.querySelector("#score-caption");
const progressFill = document.querySelector("#progress-fill");
const progressTrack = document.querySelector("#progress-track");
const progressCount = document.querySelector("#progress-count");
const progressPercent = document.querySelector("#progress-percent");
const navCount = document.querySelector("#nav-count");
const storageToast = document.querySelector("#storage-toast");
let savedChecklist = {};
let toastTimeout;

function getLocale() {
  return window.veyraI18n ? window.veyraI18n.locale() : "ru-RU";
}

function translate(value) {
  return window.veyraI18n ? window.veyraI18n.translate(value) : value;
}

function showStorageNotice(message) {
  if (!storageToast) {
    return;
  }

  storageToast.textContent = message;
  storageToast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => storageToast.classList.remove("is-visible"), 5000);
}

function notifyProgressUpdated() {
  window.dispatchEvent(new Event("veyra:progresschange"));
}

function loadChecklist() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
      throw new TypeError("Saved checklist data is invalid");
    }

    savedChecklist = saved;
    checkboxes.forEach((checkbox) => {
      checkbox.checked = savedChecklist[checkbox.dataset.check] === true;
    });
  } catch (error) {
    showStorageNotice("Не удалось прочитать сохранённые отметки. Их можно отметить заново.");
  }
}

function saveChecklist() {
  savedChecklist = Object.fromEntries(
    checkboxes.map((checkbox) => [checkbox.dataset.check, checkbox.checked]),
  );

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedChecklist));
    notifyProgressUpdated();
  } catch (error) {
    showStorageNotice("Браузер не сохранил отметки. Прогресс останется до закрытия страницы.");
  }
}

function updateProgress() {
  const completed = Object.values(savedChecklist).filter((value) => value === true).length;
  const percent = Math.round((completed / CHECKLIST_TOTAL) * 100);

  if (scoreNumber) {
    scoreNumber.firstChild.textContent = String(percent);
  }
  if (progressFill) {
    progressFill.style.width = `${percent}%`;
  }
  if (progressTrack) {
    progressTrack.setAttribute("aria-valuenow", String(percent));
  }
  if (progressCount) {
    progressCount.textContent = `${completed} из ${CHECKLIST_TOTAL} шагов выполнено`;
  }
  if (progressPercent) {
    progressPercent.textContent = `${percent}%`;
  }
  if (navCount) {
    navCount.textContent = `${completed}/${CHECKLIST_TOTAL}`;
  }
  if (scoreCaption) {
    scoreCaption.textContent = completed === CHECKLIST_TOTAL
    ? "Отличная работа — базовый план выполнен"
    : completed === 0
      ? "Каждый шаг имеет значение"
      : "Хорошее начало — продолжайте";
  }
}

function updateChecklistTools() {
  const filters = [...document.querySelectorAll("[data-check-filter]")];
  if (filters.length === 0) {
    return;
  }

  const completed = checkboxes.filter((checkbox) => checkbox.checked).length;
  const remaining = checkboxes.length - completed;
  document.querySelector("#filter-all-count").textContent = String(checkboxes.length);
  document.querySelector("#filter-remaining-count").textContent = String(remaining);
  document.querySelector("#filter-done-count").textContent = String(completed);

  const selectedFilter = filters.find((filter) => filter.getAttribute("aria-pressed") === "true");
  const mode = selectedFilter ? selectedFilter.dataset.checkFilter : "all";
  let visibleRows = 0;

  checkboxes.forEach((checkbox) => {
    const row = checkbox.closest(".check-row");
    const shouldShow = mode === "all"
      || (mode === "remaining" && !checkbox.checked)
      || (mode === "done" && checkbox.checked);
    row.hidden = !shouldShow;
    if (shouldShow) {
      visibleRows += 1;
    }
  });

  document.querySelector("#filter-empty").hidden = visibleRows > 0;
  document.querySelector("#next-step-count").textContent = completed === CHECKLIST_TOTAL
    ? "ГОТОВО"
    : `ШАГ ${completed + 1} ИЗ ${CHECKLIST_TOTAL}`;

  const nextStepTitle = document.querySelector("#next-step-title");
  const nextStepCopy = document.querySelector("#next-step-copy");
  const nextStepAction = document.querySelector("#next-step-action");
  if (completed === CHECKLIST_TOTAL) {
    nextStepTitle.textContent = "Базовый план выполнен";
    nextStepCopy.textContent = "Отличный результат. Закрепите привычки в Signal Lab: пройдите короткую практику на вымышленных примерах.";
    nextStepAction.hidden = false;
  } else {
    const nextCheckbox = checkboxes.find((checkbox) => !checkbox.checked);
    const title = nextCheckbox.closest(".check-row").querySelector(".check-copy strong").textContent;
    nextStepTitle.textContent = title;
    nextStepCopy.textContent = CHECKLIST_GUIDANCE[nextCheckbox.dataset.check];
    nextStepAction.hidden = true;
  }
}

function exportChecklistPlan() {
  const date = new Intl.DateTimeFormat(getLocale(), {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
  const completed = checkboxes.filter((checkbox) => checkbox.checked).length;
  const lines = [
    translate("VEYRA — ЛИЧНЫЙ ПЛАН ЦИФРОВОЙ БЕЗОПАСНОСТИ"),
    `${translate("Дата")}: ${date}`,
    `${translate("Прогресс")}: ${completed}/${checkboxes.length} ${translate("шагов выполнено")}`,
    "",
    ...checkboxes.map((checkbox) => {
      const title = checkbox.closest(".check-row").querySelector(".check-copy strong").textContent;
      return `${checkbox.checked ? "[x]" : "[ ]"} ${title}`;
    }),
    "",
    translate("Создано в этом браузере. Пароли и другие секреты в файл не включаются."),
  ];
  const fileName = `veyra-plan-${new Date().toISOString().slice(0, 10)}.txt`;
  let downloadUrl;

  try {
    const file = new Blob(["\uFEFF", lines.join("\r\n")], { type: "text/plain;charset=utf-8" });
    downloadUrl = URL.createObjectURL(file);
    const downloadLink = document.createElement("a");
    downloadLink.href = downloadUrl;
    downloadLink.download = fileName;
    document.body.append(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  } catch (error) {
    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }
    showStorageNotice("Не удалось подготовить файл. Попробуйте ещё раз в другом браузере.");
  }
}

function showToday() {
  const todayLabel = document.querySelector("#today-label");
  if (!todayLabel) {
    return;
  }

  const date = new Intl.DateTimeFormat(getLocale(), {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
  todayLabel.textContent = date;
}

function initializePrivacyControls() {
  const clearButton = document.querySelector("#clear-local-data");
  if (!clearButton) {
    return;
  }

  clearButton.addEventListener("click", () => {
    const shouldClear = window.confirm(
      translate("Удалить данные Veyra из этого браузера? Будут удалены отметки чек-листа, результаты Signal Lab, очки опыта и достижения, прогресс обучения, планы действий и сохранённые записи CISA. Это действие нельзя отменить."),
    );
    if (!shouldClear) {
      return;
    }

    try {
      VEYRA_STORAGE_KEYS.forEach((key) => window.localStorage.removeItem(key));
    } catch (error) {
      showStorageNotice("Не удалось очистить данные Veyra. Проверьте настройки хранения браузера и попробуйте ещё раз.");
      return;
    }

    window.location.reload();
  });
}

function initializeLearningProgress() {
  const buttons = [...document.querySelectorAll("[data-learning-toggle]")];
  const count = document.querySelector("#learning-progress-count");
  const progressTrack = document.querySelector("#learning-progress-track");
  const progressFill = document.querySelector("#learning-progress-fill");
  if (buttons.length === 0 || !count || !progressTrack || !progressFill) {
    return;
  }

  const storageKey = "veyra-learning-progress-v1";
  let completedLessons = Object.create(null);
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey) || "{}");
    if (!stored || typeof stored !== "object" || Array.isArray(stored)) {
      throw new TypeError("Saved learning progress is invalid");
    }
    completedLessons = stored;
  } catch (error) {
    showStorageNotice("Не удалось прочитать прогресс обучения. Его можно отметить заново.");
  }

  function renderProgress() {
    const completed = buttons.filter((button) => completedLessons[button.dataset.learningToggle] === true).length;
    const percent = Math.round((completed / buttons.length) * 100);
    count.textContent = `${completed} из ${buttons.length} тем изучено`;
    progressTrack.setAttribute("aria-valuenow", String(completed));
    progressFill.style.width = `${percent}%`;
    buttons.forEach((button) => {
      const isComplete = completedLessons[button.dataset.learningToggle] === true;
      button.setAttribute("aria-pressed", String(isComplete));
      button.textContent = isComplete ? "Пройдено" : "Отметить как пройдено";
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const lessonId = button.dataset.learningToggle;
      const previous = completedLessons[lessonId] === true;
      completedLessons[lessonId] = !previous;
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(completedLessons));
        notifyProgressUpdated();
      } catch (error) {
        completedLessons[lessonId] = previous;
        showStorageNotice("Браузер не сохранил прогресс обучения.");
      }
      renderProgress();
    });
  });

  renderProgress();
}

function initializePractice() {
  const practice = document.querySelector("[data-practice]");
  if (!practice) {
    return;
  }

  const scenarios = [
    {
      category: "СООБЩЕНИЕ · ДОСТАВКА",
      sender: "Parcel Post",
      channel: "Неизвестный отправитель",
      subject: "Посылка задержана",
      message: "Чтобы курьер доставил посылку сегодня, оплатите небольшой сбор в течение 30 минут.",
      detail: "Кнопка «Оплатить» ведёт на parcel-post-help.example",
      answers: [
        "Открыть официальное приложение службы и проверить статус там.",
        "Перейти по ссылке: сумма небольшая, а сообщение срочное.",
        "Ответить отправителю и уточнить данные своей карты.",
      ],
      correct: 0,
      explanation: "Срочность, неожиданный платёж и незнакомый адрес — повод остановиться. Проверьте доставку через приложение или сайт, который открыли самостоятельно.",
    },
    {
      category: "ПИСЬМО · ВХОД В АККАУНТ",
      sender: "Служба поддержки",
      channel: "Письмо, которого вы не ждали",
      subject: "Подтвердите отмену входа",
      message: "Мы заметили новый вход. Ответьте на это письмо одноразовым кодом, чтобы поддержка отменила его.",
      detail: "Запрашивается код подтверждения из SMS",
      answers: [
        "Отправить код: он нужен поддержке, чтобы защитить аккаунт.",
        "Не сообщать код; открыть сервис напрямую и проверить активные сеансы.",
        "Переслать письмо друзьям и спросить, выглядит ли оно настоящим.",
      ],
      correct: 1,
      explanation: "Одноразовый код предназначен только для вас. Не пересылайте его даже человеку, который представляется поддержкой; состояние аккаунта проверяйте через официальный сайт или приложение.",
    },
    {
      category: "ВЛОЖЕНИЕ · РАБОЧИЙ ЧАТ",
      sender: "Коллега",
      channel: "Неожиданное личное сообщение",
      subject: "Срочно посмотри таблицу",
      message: "Во вложении таблица с расписанием. Открой её и нажми «Включить содержимое», иначе документ не покажет данные.",
      detail: "Вложение: schedule.xlsm · включение макросов",
      answers: [
        "Включить содержимое, раз файл пришёл от знакомого имени.",
        "Скачать файл на телефон и открыть там.",
        "Не включать макросы; уточнить у коллеги по известному каналу и следовать правилам организации.",
      ],
      correct: 2,
      explanation: "Знакомое имя отправителя не гарантирует, что сообщение подлинное. Неожиданные вложения и просьба включить макросы требуют проверки по отдельному, уже известному каналу.",
    },
  ];

  const category = document.querySelector("#practice-category");
  const sender = document.querySelector("#practice-sender");
  const channel = document.querySelector("#practice-channel");
  const subject = document.querySelector("#practice-subject");
  const message = document.querySelector("#practice-message");
  const detail = document.querySelector("#practice-detail");
  const options = document.querySelector("#practice-options");
  const submitButton = document.querySelector("#practice-submit");
  const nextButton = document.querySelector("#practice-next");
  const feedback = document.querySelector("#practice-feedback");
  const questionPanel = document.querySelector("#practice-question");
  const resultsPanel = document.querySelector("#practice-results");
  const progress = document.querySelector("#practice-progress");
  const progressFill = document.querySelector("#practice-progress-fill");
  let questionIndex = 0;
  let selectedAnswer = null;
  let score = 0;

  function renderQuestion() {
    const scenario = scenarios[questionIndex];
    selectedAnswer = null;
    category.textContent = scenario.category;
    sender.textContent = scenario.sender;
    channel.textContent = scenario.channel;
    subject.textContent = scenario.subject;
    message.textContent = scenario.message;
    detail.textContent = scenario.detail;
    document.querySelector("#practice-progress-label").textContent =
      `СИТУАЦИЯ ${questionIndex + 1} ИЗ ${scenarios.length}`;
    progress.setAttribute("aria-valuenow", String(questionIndex + 1));
    progressFill.style.width = `${((questionIndex + 1) / scenarios.length) * 100}%`;
    options.replaceChildren();

    scenario.answers.forEach((answer, answerIndex) => {
      const option = document.createElement("button");
      option.className = "answer-option";
      option.type = "button";
      option.setAttribute("aria-pressed", "false");
      const letter = document.createElement("span");
      letter.className = "answer-letter";
      letter.textContent = String.fromCharCode(65 + answerIndex);
      const copy = document.createElement("span");
      copy.className = "answer-copy";
      copy.textContent = answer;
      const checkmark = document.createElement("span");
      checkmark.className = "answer-check";
      checkmark.setAttribute("aria-hidden", "true");
      option.append(letter, copy, checkmark);
      option.addEventListener("click", () => {
        selectedAnswer = answerIndex;
        options.querySelectorAll(".answer-option").forEach((choice) => {
          const isSelected = choice === option;
          choice.classList.toggle("is-selected", isSelected);
          choice.setAttribute("aria-pressed", String(isSelected));
        });
        submitButton.disabled = false;
      });
      options.append(option);
    });

    submitButton.hidden = false;
    submitButton.disabled = true;
    nextButton.hidden = true;
    feedback.hidden = true;
  }

  function finishPractice() {
    questionPanel.hidden = true;
    resultsPanel.hidden = false;
    document.querySelector("#practice-result-score").textContent =
      `${score} из ${scenarios.length} — ваш результат`;
    document.querySelector("#practice-result-copy").textContent = score === scenarios.length
      ? "Отлично замечаете сигналы. Сохраняйте эту привычку: пауза и проверка через официальный канал."
      : score > 0
        ? "Хорошее начало. В реальной ситуации не спешите и проверяйте неожиданные просьбы через известный вам канал."
        : "Это навык, который можно натренировать. Просмотрите объяснения и попробуйте ещё раз.";

    try {
      const previousBest = Number(window.localStorage.getItem(PRACTICE_STORAGE_KEY)) || 0;
      const best = Math.max(previousBest, score);
      window.localStorage.setItem(PRACTICE_STORAGE_KEY, String(best));
      notifyProgressUpdated();
      document.querySelector("#practice-best-score").textContent =
        `Лучший результат в этом браузере: ${best} из ${scenarios.length}`;
    } catch (error) {
      document.querySelector("#practice-best-score").textContent =
        "Результат не сохранён — тренировка остаётся только в этой вкладке.";
      showStorageNotice("Браузер не сохранил результат тренировки.");
    }
  }

  submitButton.addEventListener("click", () => {
    if (selectedAnswer === null) {
      return;
    }

    const scenario = scenarios[questionIndex];
    const isCorrect = selectedAnswer === scenario.correct;
    if (isCorrect) {
      score += 1;
    }

    options.querySelectorAll(".answer-option").forEach((option, answerIndex) => {
      option.disabled = true;
      option.classList.toggle("is-correct", answerIndex === scenario.correct);
      option.classList.toggle("is-wrong", answerIndex === selectedAnswer && !isCorrect);
    });

    document.querySelector("#practice-feedback-mark").textContent = isCorrect ? "✓" : "!";
    document.querySelector("#practice-feedback-title").textContent =
      isCorrect ? "Верно — хороший выбор." : "Ничего страшного — это и есть тренировка.";
    document.querySelector("#practice-feedback-copy").textContent = scenario.explanation;
    feedback.classList.toggle("feedback-success", isCorrect);
    feedback.classList.toggle("feedback-review", !isCorrect);
    feedback.hidden = false;
    submitButton.hidden = true;
    nextButton.hidden = false;
    const nextLabel = document.createTextNode(questionIndex === scenarios.length - 1
      ? "Узнать результат "
      : "Следующая ситуация ");
    const nextArrow = document.createElement("span");
    nextArrow.setAttribute("aria-hidden", "true");
    nextArrow.textContent = "→";
    nextButton.replaceChildren(nextLabel, nextArrow);
    nextButton.focus();
  });

  nextButton.addEventListener("click", () => {
    questionIndex += 1;
    if (questionIndex === scenarios.length) {
      finishPractice();
      document.querySelector("#practice-restart").focus();
      return;
    }

    renderQuestion();
    document.querySelector("#practice-title").focus();
  });

  document.querySelector("#practice-restart").addEventListener("click", () => {
    questionIndex = 0;
    score = 0;
    resultsPanel.hidden = true;
    questionPanel.hidden = false;
    renderQuestion();
    submitButton.focus();
  });

  renderQuestion();
}

function initializeResponseGuide() {
  const responseGuide = document.querySelector("[data-response-guide]");
  if (!responseGuide) {
    return;
  }

  const scenarios = [
    {
      id: "clicked-link",
      category: "СНАЧАЛА ОСТАНОВИТЕСЬ",
      title: "Открыл подозрительную ссылку",
      description: "Дальнейшие шаги зависят от того, вводили ли вы данные или открывали файл.",
      firstStep: "Не вводите больше никаких данных и не взаимодействуйте с сообщением. Если просто открыли страницу, закройте её.",
      steps: [
        "Закройте страницу или сообщение. Не вводите дополнительные данные и не скачивайте предложенные файлы.",
        "Если ввели пароль или код: откройте сервис через официальное приложение, смените пароль и завершите неизвестные сеансы. Повторно использованный пароль смените и в других сервисах.",
        "Если вводили данные карты или переводили деньги: свяжитесь с банком через его официальное приложение или номер на карте и следуйте его рекомендациям.",
        "Если скачали или открыли файл либо установили приложение: не запускайте его снова. Запустите проверку встроенными средствами защиты; на рабочем устройстве сразу сообщите IT-службе.",
        "Проверьте способы восстановления доступа и двухфакторную аутентификацию для затронутого аккаунта.",
      ],
    },
    {
      id: "account-risk",
      category: "ЗАЩИТА УЧЁТНОЙ ЗАПИСИ",
      title: "Возможный взлом аккаунта",
      description: "Действуйте через официальный сервис с устройства, которому доверяете.",
      firstStep: "Не переходите по ссылкам из тревожного письма. Откройте приложение или сайт сервиса самостоятельно.",
      steps: [
        "С доверенного устройства откройте официальный сайт или приложение и проверьте состояние аккаунта.",
        "Смените затронутый пароль на уникальный. Если он повторялся, смените его и в других аккаунтах.",
        "Завершите неизвестные активные сеансы и удалите незнакомые подключённые приложения.",
        "Проверьте резервный адрес и номер телефона, правила пересылки почты и настройки двухфакторной аутентификации.",
        "Если доступ потерян, свяжитесь с официальной поддержкой. При риске для платежей — обратитесь в банк через официальный канал.",
      ],
    },
    {
      id: "lost-device",
      category: "ЗАЩИТА УСТРОЙСТВА",
      title: "Потерял устройство",
      description: "Сначала защитите устройство и номер телефона с другого доверенного устройства.",
      firstStep: "Если устройство не у вас, не пытайтесь самостоятельно встречаться с тем, кто его нашёл. Используйте официальный сервис поиска устройства.",
      steps: [
        "Через официальный сервис производителя найдите устройство и удалённо заблокируйте его, если такая возможность доступна.",
        "Если устройство украдено, свяжитесь с оператором через официальный канал и попросите приостановить SIM-карту.",
        "С другого доверенного устройства смените пароль основной почты, завершите неизвестные сеансы и проверьте способы восстановления.",
        "Если на устройстве были платёжные приложения или замечены незнакомые операции, немедленно свяжитесь с банком официальным способом.",
        "Удалённое стирание данных необратимо для несинхронизированных файлов. Перед этим оцените последствия и сверьтесь с инструкциями производителя.",
      ],
    },
  ];

  const caseButtons = [...responseGuide.querySelectorAll("[data-response-case]")];
  const title = document.querySelector("#response-title");
  const category = document.querySelector("#response-category");
  const description = document.querySelector("#response-description");
  const firstStep = document.querySelector("#response-first-step");
  const stepsContainer = document.querySelector("#response-steps");
  const progress = document.querySelector("#response-progress");
  const progressFill = document.querySelector("#response-progress-fill");
  const progressCopy = document.querySelector("#response-progress-copy");
  const progressPercent = document.querySelector("#response-progress-percent");
  const resetButton = document.querySelector("#reset-response");
  const progressByCase = Object.fromEntries(
    scenarios.map((scenario) => [scenario.id, scenario.steps.map(() => false)]),
  );
  let activeScenario = scenarios[0];

  try {
    const storedProgress = JSON.parse(window.localStorage.getItem(RESPONSE_STORAGE_KEY) || "{}");
    if (!storedProgress || typeof storedProgress !== "object" || Array.isArray(storedProgress)) {
      throw new TypeError("Saved response plan data is invalid");
    }

    scenarios.forEach((scenario) => {
      const savedSteps = storedProgress[scenario.id];
      if (Array.isArray(savedSteps) && savedSteps.length === scenario.steps.length) {
        progressByCase[scenario.id] = savedSteps.map((value) => value === true);
      }
    });
  } catch (error) {
    showStorageNotice("Не удалось прочитать сохранённые планы. Отметки можно поставить заново.");
  }

  function persistProgress() {
    try {
      window.localStorage.setItem(RESPONSE_STORAGE_KEY, JSON.stringify(progressByCase));
      notifyProgressUpdated();
    } catch (error) {
      showStorageNotice("Браузер не сохранил отметки. Они останутся только до закрытия страницы.");
    }
  }

  function updateResponseProgress() {
    const currentSteps = progressByCase[activeScenario.id];
    const completed = currentSteps.filter(Boolean).length;
    const total = activeScenario.steps.length;
    const percent = Math.round((completed / total) * 100);
    progress.setAttribute("aria-valuemax", String(total));
    progress.setAttribute("aria-valuenow", String(completed));
    progressFill.style.width = `${percent}%`;
    progressCopy.textContent = `${completed} из ${total} шагов выполнено`;
    progressPercent.textContent = `${percent}%`;
  }

  function renderScenario() {
    category.textContent = activeScenario.category;
    title.textContent = activeScenario.title;
    description.textContent = activeScenario.description;
    firstStep.textContent = activeScenario.firstStep;
    stepsContainer.replaceChildren();

    activeScenario.steps.forEach((step, index) => {
      const label = document.createElement("label");
      label.className = "response-step";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = progressByCase[activeScenario.id][index];
      checkbox.setAttribute("aria-label", `Отметить шаг ${index + 1}: ${step}`);
      const number = document.createElement("span");
      number.className = "response-step-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const copy = document.createElement("span");
      copy.className = "response-step-copy";
      copy.textContent = step;
      const mark = document.createElement("span");
      mark.className = "response-step-mark";
      mark.setAttribute("aria-hidden", "true");
      label.append(checkbox, number, copy, mark);
      checkbox.addEventListener("change", () => {
        progressByCase[activeScenario.id][index] = checkbox.checked;
        persistProgress();
        updateResponseProgress();
      });
      stepsContainer.append(label);
    });

    caseButtons.forEach((button) => {
      const isActive = button.dataset.responseCase === activeScenario.id;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    updateResponseProgress();
  }

  caseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const scenario = scenarios.find((item) => item.id === button.dataset.responseCase);
      if (!scenario) {
        return;
      }
      activeScenario = scenario;
      renderScenario();
    });
  });

  resetButton.addEventListener("click", () => {
    const     shouldReset = window.confirm(translate("Снять отметки только у этого плана?"));
    if (!shouldReset) {
      return;
    }

    progressByCase[activeScenario.id] = activeScenario.steps.map(() => false);
    persistProgress();
    renderScenario();
  });

  renderScenario();
}

function initializeProfile() {
  const profileElement = document.querySelector(".profile");
  if (!profileElement) {
    return;
  }

  const profileButton = document.createElement("button");
  profileButton.className = "profile";
  profileButton.type = "button";
  profileButton.setAttribute("aria-haspopup", "dialog");
  profileButton.setAttribute("aria-controls", "veyra-profile-dialog");
  profileButton.setAttribute("aria-expanded", "false");
  while (profileElement.firstChild) {
    profileButton.append(profileElement.firstChild);
  }
  profileElement.replaceWith(profileButton);

  const profileCopy = profileButton.querySelector(".profile-copy");
  const sidebarExperience = document.createElement("span");
  sidebarExperience.className = "profile-experience";
  profileCopy.append(sidebarExperience);
  const profileMenu = profileButton.querySelector(".profile-menu");
  profileMenu.textContent = "↗";

  const mobileButton = document.createElement("button");
  mobileButton.className = "profile-mobile-trigger";
  mobileButton.type = "button";
  mobileButton.setAttribute("aria-label", "Открыть профиль");
  mobileButton.setAttribute("aria-haspopup", "dialog");
  mobileButton.setAttribute("aria-controls", "veyra-profile-dialog");
  mobileButton.setAttribute("aria-expanded", "false");
  const mobileAvatar = document.createElement("span");
  mobileAvatar.className = "profile-mobile-avatar";
  mobileAvatar.setAttribute("aria-hidden", "true");
  mobileAvatar.textContent = "V";
  const mobileExperience = document.createElement("span");
  mobileExperience.className = "profile-mobile-experience";
  mobileButton.append(mobileAvatar, mobileExperience);
  const mainNav = document.querySelector(".main-nav");
  if (mainNav) {
    mainNav.append(mobileButton);
  }

  const dialog = document.createElement("dialog");
  dialog.id = "veyra-profile-dialog";
  dialog.className = "profile-dialog";
  dialog.setAttribute("aria-labelledby", "veyra-profile-title");
  const content = document.createElement("div");
  content.className = "profile-dialog-content";
  dialog.append(content);
  document.body.append(dialog);

  const createElement = (tag, className, text) => {
    const element = document.createElement(tag);
    element.className = className;
    if (text) {
      element.textContent = text;
    }
    return element;
  };

  let profileState = {
    earnedExperience: new Set(),
    achievements: new Set(),
  };
  let canSaveProfile = true;
  let hasShownProfileStorageNotice = false;
  let activeProfileTrigger = profileButton;

  function showProfileStorageNotice(message) {
    if (hasShownProfileStorageNotice) {
      return;
    }
    hasShownProfileStorageNotice = true;
    showStorageNotice(message);
  }

  function loadProfileState() {
    try {
      const storedValue = window.localStorage.getItem(PROFILE_STORAGE_KEY);
      if (storedValue === null) {
        profileState = {
          earnedExperience: new Set(),
          achievements: new Set(),
        };
        canSaveProfile = true;
        return;
      }

      const stored = JSON.parse(storedValue);
      if (
        !stored
        || typeof stored !== "object"
        || Array.isArray(stored)
        || !Array.isArray(stored.earnedExperience)
        || !Array.isArray(stored.achievements)
      ) {
        throw new TypeError("Saved profile data is invalid");
      }

      profileState = {
        earnedExperience: new Set(stored.earnedExperience.filter((id) =>
          typeof id === "string" && Object.prototype.hasOwnProperty.call(PROFILE_TASK_EXPERIENCE, id))),
        achievements: new Set(stored.achievements.filter((id) =>
          typeof id === "string" && PROFILE_ACHIEVEMENTS.some((achievement) => achievement.id === id))),
      };
      canSaveProfile = true;
    } catch (error) {
      profileState = {
        earnedExperience: new Set(),
        achievements: new Set(),
      };
      canSaveProfile = false;
      showProfileStorageNotice("Не удалось прочитать профиль. Проверьте настройки хранения браузера.");
    }
  }

  function readProgressSnapshot() {
    try {
      const readObject = (key) => {
        const storedValue = window.localStorage.getItem(key);
        if (storedValue === null) {
          return {};
        }
        const stored = JSON.parse(storedValue);
        if (!stored || typeof stored !== "object" || Array.isArray(stored)) {
          throw new TypeError("Saved progress data is invalid");
        }
        return stored;
      };
      const checklist = readObject(STORAGE_KEY);
      const learning = readObject("veyra-learning-progress-v1");
      const responsePlans = readObject(RESPONSE_STORAGE_KEY);
      const storedBest = window.localStorage.getItem(PRACTICE_STORAGE_KEY);
      const practiceBest = storedBest === null ? 0 : Number(storedBest);
      if (!Number.isInteger(practiceBest) || practiceBest < 0 || practiceBest > 3) {
        throw new TypeError("Saved practice result is invalid");
      }
      return { checklist, learning, responsePlans, practiceBest };
    } catch (error) {
      showProfileStorageNotice("Не удалось прочитать локальный прогресс для профиля.");
      return null;
    }
  }

  function saveProfileState() {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify({
        earnedExperience: [...profileState.earnedExperience],
        achievements: [...profileState.achievements],
      }));
      return true;
    } catch (error) {
      showProfileStorageNotice("Не удалось сохранить очки опыта в браузере.");
      return false;
    }
  }

  function renderProfile() {
    const progress = readProgressSnapshot();
    if (progress && canSaveProfile) {
      const checklistIds = Object.keys(CHECKLIST_GUIDANCE);
      const completedChecklist = checklistIds.filter((id) => progress.checklist[id] === true);
      const completedLessons = PROFILE_LESSON_IDS.filter((id) => progress.learning[id] === true);
      const completedResponseSteps = PROFILE_RESPONSE_CASE_IDS.flatMap((caseId) => {
        const steps = progress.responsePlans[caseId];
        return Array.isArray(steps)
          ? steps.slice(0, 5).flatMap((completed, index) =>
            completed === true ? [`response:${caseId}:${index}`] : [])
          : [];
      });
      const eligibleExperience = [
        ...completedChecklist.map((id) => `checklist:${id}`),
        ...completedLessons.map((id) => `learning:${id}`),
        ...completedResponseSteps,
        ...Array.from({ length: progress.practiceBest }, (_, index) => `practice:${index + 1}`),
      ];
      const completedPlans = PROFILE_RESPONSE_CASE_IDS.some((caseId) => {
        const steps = progress.responsePlans[caseId];
        return Array.isArray(steps) && steps.length === 5 && steps.every((completed) => completed === true);
      });
      const unlockedNow = [
        ["first-step", eligibleExperience.length > 0 || profileState.earnedExperience.size > 0],
        ["checklist-complete", completedChecklist.length === checklistIds.length],
        ["learning-complete", completedLessons.length === PROFILE_LESSON_IDS.length],
        ["practice-perfect", progress.practiceBest === 3],
        ["response-complete", completedPlans],
      ].filter(([, unlocked]) => unlocked).map(([id]) => id);

      const previousState = profileState;
      profileState = {
        earnedExperience: new Set(profileState.earnedExperience),
        achievements: new Set(profileState.achievements),
      };
      eligibleExperience.forEach((id) => profileState.earnedExperience.add(id));
      unlockedNow.forEach((id) => profileState.achievements.add(id));
      const stateChanged = profileState.earnedExperience.size !== previousState.earnedExperience.size
        || profileState.achievements.size !== previousState.achievements.size;
      if (stateChanged && !saveProfileState()) {
        profileState = previousState;
      }
    }

    const taskExperience = [...profileState.earnedExperience].reduce(
      (total, id) => total + PROFILE_TASK_EXPERIENCE[id],
      0,
    );
    const achievementExperience = PROFILE_ACHIEVEMENTS.reduce(
      (total, achievement) => total + (profileState.achievements.has(achievement.id) ? achievement.experience : 0),
      0,
    );
    const totalExperience = taskExperience + achievementExperience;
    const level = Math.floor(totalExperience / 100) + 1;
    const experienceInLevel = totalExperience % 100;
    const unlockedCount = PROFILE_ACHIEVEMENTS.filter((achievement) =>
      profileState.achievements.has(achievement.id)).length;

    sidebarExperience.textContent = `${totalExperience} XP`;
    mobileExperience.textContent = `${totalExperience} XP`;
    content.replaceChildren();

    const header = createElement("header", "profile-dialog-header");
    const headerCopy = createElement("div", "profile-dialog-heading");
    headerCopy.append(
      createElement("span", "profile-dialog-kicker", translate("ПРОФИЛЬ VEYRA")),
      createElement("h2", "", translate("Ваш профиль безопасности")),
    );
    headerCopy.lastElementChild.id = "veyra-profile-title";
    const closeButton = createElement("button", "profile-dialog-close", "×");
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", translate("Закрыть профиль"));
    closeButton.addEventListener("click", () => dialog.close());
    header.append(headerCopy, closeButton);

    const levelCard = createElement("section", "profile-level-card");
    const levelMeta = createElement("div", "profile-level-meta");
    const levelIdentity = createElement("div", "profile-level-identity");
    levelIdentity.append(
      createElement("span", "profile-level-kicker", translate("ВАШ УРОВЕНЬ")),
      createElement("strong", "profile-level-value", `${translate("Уровень")} ${level}`),
    );
    const totalCopy = createElement("div", "profile-total-experience");
    totalCopy.append(
      createElement("strong", "", `${totalExperience} XP`),
      createElement("span", "", translate("Всего опыта")),
    );
    levelMeta.append(levelIdentity, totalCopy);
    const levelProgress = createElement("div", "profile-level-progress");
    levelProgress.setAttribute("role", "progressbar");
    levelProgress.setAttribute("aria-label", translate("Опыт до следующего уровня"));
    levelProgress.setAttribute("aria-valuemin", "0");
    levelProgress.setAttribute("aria-valuemax", "100");
    levelProgress.setAttribute("aria-valuenow", String(experienceInLevel));
    const levelFill = createElement("span", "profile-level-fill");
    levelFill.style.width = `${experienceInLevel}%`;
    levelProgress.append(levelFill);
    const levelCaption = createElement(
      "div",
      "profile-level-caption",
      `${experienceInLevel} / 100 XP · ${translate("До следующего уровня")}: ${100 - experienceInLevel} XP`,
    );
    levelCard.append(levelMeta, levelProgress, levelCaption);

    const achievementsSection = createElement("section", "profile-achievements");
    const achievementsHeading = createElement("div", "profile-section-heading");
    achievementsHeading.append(
      createElement("h3", "", translate("Достижения")),
      createElement("span", "", `${translate("Открыто достижений")}: ${unlockedCount} / ${PROFILE_ACHIEVEMENTS.length}`),
    );
    const achievementsGrid = createElement("div", "profile-achievements-grid");
    PROFILE_ACHIEVEMENTS.forEach((achievement) => {
      const isUnlocked = profileState.achievements.has(achievement.id);
      const card = createElement(
        "article",
        `profile-achievement${isUnlocked ? " is-unlocked" : ""}`,
      );
      const icon = createElement("span", "profile-achievement-icon", achievement.icon);
      icon.setAttribute("aria-hidden", "true");
      const copy = createElement("div", "profile-achievement-copy");
      copy.append(
        createElement("strong", "", translate(achievement.title)),
        createElement("p", "", translate(achievement.description)),
        createElement("span", "profile-achievement-status", translate(isUnlocked ? "Получено" : "Пока закрыто")),
      );
      const reward = createElement(
        "span",
        "profile-achievement-reward",
        `+${achievement.experience} XP`,
      );
      card.append(icon, copy, reward);
      achievementsGrid.append(card);
    });
    achievementsSection.append(achievementsHeading, achievementsGrid);

    const rules = createElement("section", "profile-experience-rules");
    rules.append(createElement("h3", "", translate("Как начисляется опыт")));
    const rulesList = document.createElement("ul");
    [
      "Чек-лист: 10 XP за каждый новый пункт",
      "Обучение: 15 XP за каждую новую тему",
      "План действий: 5 XP за каждый новый шаг",
      "Signal Lab: 10 XP за каждый новый рекорд",
    ].forEach((rule) => rulesList.append(createElement("li", "", translate(rule))));
    rules.append(rulesList);
    content.append(
      header,
      levelCard,
      achievementsSection,
      rules,
      createElement("p", "profile-dialog-privacy", translate("Опыт хранится только в этом браузере.")),
    );
  }

  function openProfile(event) {
    renderProfile();
    activeProfileTrigger = event.currentTarget;
    profileButton.setAttribute("aria-expanded", "true");
    mobileButton.setAttribute("aria-expanded", "true");
    dialog.showModal();
    dialog.querySelector(".profile-dialog-close").focus();
  }

  profileButton.addEventListener("click", openProfile);
  mobileButton.addEventListener("click", openProfile);
  dialog.addEventListener("close", () => {
    profileButton.setAttribute("aria-expanded", "false");
    mobileButton.setAttribute("aria-expanded", "false");
    activeProfileTrigger.focus();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
  window.addEventListener("veyra:progresschange", renderProfile);
  window.addEventListener("veyra:languagechange", renderProfile);
  window.addEventListener("storage", (event) => {
    if (event.key === null || VEYRA_STORAGE_KEYS.includes(event.key)) {
      loadProfileState();
      renderProfile();
    }
  });

  loadProfileState();
  renderProfile();
}

function initializeNews() {
  const results = document.querySelector("#news-results");
  if (!results) {
    return;
  }

  const search = document.querySelector("#news-search");
  const status = document.querySelector("#news-status");
  const empty = document.querySelector("#news-empty");
  const resultCount = document.querySelector("#news-result-count");
  const loadMoreButton = document.querySelector("#news-load-more");
  const refreshButton = document.querySelector("#refresh-news");
  const savedButton = document.querySelector("#toggle-saved-news");
  const savedCount = document.querySelector("#saved-news-count");
  const savedActions = document.querySelector("#saved-news-actions");
  const exportSavedButton = document.querySelector("#export-saved-news");
  const clearSavedButton = document.querySelector("#clear-saved-news");
  let savedItems = Object.create(null);
  let showingSaved = false;
  let showingRansomware = false;
  let items = [];
  let ransomwareItems = [];
  let latestNewsData = null;
  let newsErrorMessage = "";
  let isLoading = false;
  const pageSize = 8;
  let visibleCount = pageSize;

  try {
    const stored = window.localStorage.getItem(NEWS_SAVED_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new TypeError("Saved news data is invalid");
      }
      Object.entries(parsed).forEach(([id, item]) => {
        if (item && typeof item === "object" && item.cveID === id && /^CVE-\d{4}-\d+$/i.test(id)) {
          savedItems[id] = Object.fromEntries(
            ["cveID", "vendorProject", "product", "vulnerabilityName", "dateAdded", "shortDescription", "requiredAction", "knownRansomwareCampaignUse"]
              .map((key) => [key, typeof item[key] === "string" ? item[key] : ""]),
          );
        }
      });
    }
  } catch (error) {
    showStorageNotice("Не удалось прочитать сохранённые новости. Их можно добавить заново.");
  }

  function persistSavedNews() {
    try {
      window.localStorage.setItem(NEWS_SAVED_KEY, JSON.stringify(savedItems));
      return true;
    } catch (error) {
      showStorageNotice("Браузер не сохранил список новостей.");
      return false;
    }
  }

  function renderNews() {
    const query = search.value.trim().toLocaleLowerCase(getLocale());
    const sourceItems = showingSaved
      ? Object.values(savedItems)
      : showingRansomware
        ? ransomwareItems
        : items;
    const filteredItems = sourceItems.filter((item) =>
      !showingRansomware || item.knownRansomwareCampaignUse === "Known");
    const matches = filteredItems.filter((item) => [
      item.cveID,
      item.vendorProject,
      item.product,
      item.vulnerabilityName,
      item.shortDescription,
      item.requiredAction,
    ].some((value) => String(value || "").toLocaleLowerCase(getLocale()).includes(query)));

    results.replaceChildren();
    matches.slice(0, visibleCount).forEach((item) => {
      const card = document.createElement("article");
      card.className = "news-card";
      const meta = document.createElement("div");
      meta.className = "news-card-meta";
      const date = document.createElement("span");
      date.textContent = item.dateAdded
        ? new Intl.DateTimeFormat(getLocale(), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
          .format(new Date(`${item.dateAdded}T00:00:00Z`))
        : "Дата не указана";
      const cve = document.createElement("span");
      cve.className = "news-cve";
      cve.textContent = item.cveID || "CVE не указан";
      meta.append(date, cve);

      const title = document.createElement("h3");
      title.textContent = item.vulnerabilityName || `${item.vendorProject || ""} ${item.product || ""}`.trim();
      const product = document.createElement("p");
      product.className = "news-product";
      product.textContent = [item.vendorProject, item.product].filter(Boolean).join(" · ");
      const signals = document.createElement("div");
      signals.className = "news-card-signals";
      if (item.knownRansomwareCampaignUse === "Known") {
        const ransomwareBadge = document.createElement("span");
        ransomwareBadge.className = "news-ransomware-badge";
        ransomwareBadge.textContent = translate("CISA отмечает использование в ransomware-кампаниях");
        signals.append(ransomwareBadge);
      }
      const description = document.createElement("p");
      description.className = "news-description";
      description.textContent = item.shortDescription || "CISA включила эту уязвимость в каталог KEV.";
      const actionDetails = document.createElement("details");
      actionDetails.className = "news-action-details";
      const actionSummary = document.createElement("summary");
      actionSummary.textContent = translate("Рекомендация CISA");
      const action = document.createElement("p");
      action.className = "news-action";
      action.textContent = item.requiredAction || "";
      actionDetails.append(actionSummary, action);
      const source = document.createElement("a");
      source.href = "https://www.cisa.gov/known-exploited-vulnerabilities-catalog";
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      source.className = "news-source-link";
      source.textContent = "Источник: CISA ↗";
      const saveButton = document.createElement("button");
      saveButton.type = "button";
      saveButton.className = "news-save-button";
      const isSaved = Boolean(savedItems[item.cveID]);
      saveButton.setAttribute("aria-pressed", String(isSaved));
      saveButton.textContent = isSaved ? "Сохранено" : "Сохранить";
      saveButton.addEventListener("click", () => {
        const previous = savedItems[item.cveID];
        if (previous) {
          delete savedItems[item.cveID];
        } else {
          savedItems[item.cveID] = item;
        }
        if (!persistSavedNews()) {
          if (previous) {
            savedItems[item.cveID] = previous;
          } else {
            delete savedItems[item.cveID];
          }
        }
        renderNews();
      });
      const footer = document.createElement("div");
      footer.className = "news-card-footer";
      footer.append(source, saveButton);
      card.append(meta, title);
      if (product.textContent) {
        card.append(product);
      }
      if (signals.childElementCount > 0) {
        card.append(signals);
      }
      card.append(description);
      if (item.requiredAction) {
        card.append(actionDetails);
      }
      card.append(footer);
      results.append(card);
    });

    resultCount.textContent = `Показано ${Math.min(visibleCount, matches.length)} из ${matches.length} записей`;
    loadMoreButton.hidden = visibleCount >= matches.length;
    const totalSaved = Object.keys(savedItems).length;
    savedCount.textContent = String(totalSaved);
    savedButton.setAttribute("aria-pressed", String(showingSaved));
    savedButton.classList.toggle("is-active", showingSaved);
    document.querySelectorAll("[data-news-filter]").forEach((button) => {
      const isActive = button.dataset.newsFilter === (showingRansomware ? "ransomware" : "all");
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    savedActions.hidden = !showingSaved || totalSaved === 0;
    empty.textContent = showingSaved && sourceItems.length === 0
      ? "Сохранённых записей пока нет. Добавляйте их кнопкой «Сохранить» в карточках CISA."
      : "По вашему запросу ничего не найдено.";
    empty.hidden = matches.length > 0;
  }

  function renderNewsStatus() {
    if (isLoading) {
      status.textContent = translate("Загружаем свежие записи CISA…");
      return;
    }
    if (newsErrorMessage) {
      status.textContent = translate(newsErrorMessage);
      status.classList.add("is-error");
      return;
    }

    status.classList.remove("is-error");
    if (!latestNewsData) {
      status.textContent = translate("Данные загружены из официального каталога CISA.");
      return;
    }
    if (latestNewsData.stale) {
      status.textContent = `Не удалось обновить CISA; показаны ранее загруженные данные от ${new Intl.DateTimeFormat(getLocale(), {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(latestNewsData.lastUpdated))}`;
      return;
    }
    status.textContent = latestNewsData.lastUpdated
      ? `Источник: каталог CISA · обновлено ${new Intl.DateTimeFormat(getLocale(), {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(latestNewsData.lastUpdated))}`
      : translate("Данные загружены из официального каталога CISA.");
  }

  function exportSavedNews() {
    const saved = Object.values(savedItems).sort((left, right) =>
      right.dateAdded.localeCompare(left.dateAdded));
    if (saved.length === 0) {
      return;
    }

    const exportedAt = new Intl.DateTimeFormat(getLocale(), {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date());
    const lines = [
      translate("VEYRA — СОХРАНЁННЫЕ ЗАПИСИ CISA KEV"),
      `${translate("Дата экспорта")}: ${exportedAt}`,
      `${translate("Количество записей")}: ${saved.length}`,
      "",
      ...saved.flatMap((item) => [
        `${item.cveID} — ${item.vulnerabilityName || translate("Название не указано")}`,
        `${translate("Производитель и продукт")}: ${[item.vendorProject, item.product].filter(Boolean).join(" · ") || translate("Не указаны")}`,
        `${translate("Дата добавления в каталог")}: ${item.dateAdded || translate("Не указана")}`,
        ...(item.knownRansomwareCampaignUse === "Known"
          ? [translate("CISA отмечает использование в ransomware-кампаниях")]
          : []),
        `${translate("Описание")}: ${item.shortDescription || translate("Не указано")}`,
        `${translate("Рекомендация CISA")}: ${item.requiredAction || translate("Смотрите рекомендации производителя.")}`,
        "Источник: https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
        "",
      ]),
      translate("Сохранённые записи относятся к публичному каталогу CISA и не содержат данных об устройстве пользователя."),
    ];
    let downloadUrl;
    try {
      const file = new Blob(["\uFEFF", lines.join("\r\n")], { type: "text/plain;charset=utf-8" });
      downloadUrl = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `veyra-cisa-saved-${new Date().toISOString().slice(0, 10)}.txt`;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    } catch (error) {
      if (downloadUrl) {
        URL.revokeObjectURL(downloadUrl);
      }
      showStorageNotice("Не удалось скачать список. Попробуйте ещё раз.");
    }
  }

  async function requestNews(endpoint) {
    const response = await fetch(endpoint, { cache: "no-store" });
    const data = await response.json();
    if (!response.ok) {
      const error = new Error(data.error || "Не удалось загрузить каталог CISA.");
      error.status = response.status;
      throw error;
    }
    if (!Array.isArray(data.items)) {
      throw new Error("Сервер вернул данные каталога в неизвестном формате.");
    }
    return data;
  }

  async function loadNews() {
    refreshButton.disabled = true;
    isLoading = true;
    newsErrorMessage = "";
    status.textContent = translate("Загружаем свежие записи CISA…");
    status.classList.remove("is-error");
    try {
      let data;
      if (window.location.hostname.endsWith(".github.io")) {
        data = await requestNews("./data/news.json");
      } else {
        try {
          data = await requestNews("/api/news");
        } catch (apiError) {
          try {
            data = await requestNews("./data/news.json");
          } catch (staticError) {
            if (apiError instanceof TypeError) {
              throw apiError;
            }
            if (apiError.status === 404 || apiError instanceof SyntaxError) {
              throw staticError;
            }
            throw apiError;
          }
        }
      }
      visibleCount = pageSize;
      latestNewsData = data;
      items = data.items;
      ransomwareItems = Array.isArray(data.ransomwareItems)
        ? data.ransomwareItems
        : items.filter((item) => item.knownRansomwareCampaignUse === "Known");
      renderNews();
    } catch (error) {
      newsErrorMessage = error instanceof TypeError
        ? "Не удалось связаться с локальным сервером. Запустите server.ps1 и попробуйте снова."
        : error.message;
    } finally {
      isLoading = false;
      refreshButton.disabled = false;
      renderNewsStatus();
    }
  }

  search.addEventListener("input", () => {
    visibleCount = pageSize;
    renderNews();
  });
  window.addEventListener("veyra:languagechange", () => {
    renderNews();
    renderNewsStatus();
  });
  savedButton.addEventListener("click", () => {
    showingSaved = !showingSaved;
    visibleCount = pageSize;
    renderNews();
  });
  document.querySelectorAll("[data-news-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      showingRansomware = button.dataset.newsFilter === "ransomware";
      visibleCount = pageSize;
      renderNews();
    });
  });
  loadMoreButton.addEventListener("click", () => {
    visibleCount += pageSize;
    renderNews();
  });
  exportSavedButton.addEventListener("click", exportSavedNews);
  clearSavedButton.addEventListener("click", () => {
    if (Object.keys(savedItems).length === 0
      || !window.confirm(translate("Удалить все сохранённые записи CISA из этого браузера?"))) {
      return;
    }

    const previousItems = savedItems;
    savedItems = Object.create(null);
    if (!persistSavedNews()) {
      savedItems = previousItems;
    } else {
      showStorageNotice("Список сохранённых записей очищен в этом браузере.");
    }
    renderNews();
  });
  refreshButton.addEventListener("click", loadNews);
  renderNews();
  loadNews();
}

document.querySelectorAll("[data-page-link]").forEach((link) => {
  const isCurrentPage = link.dataset.pageLink === document.body.dataset.page;
  link.classList.toggle("is-active", isCurrentPage);
  if (isCurrentPage) {
    link.setAttribute("aria-current", "page");
  }
});

loadChecklist();
updateProgress();
updateChecklistTools();
showToday();
initializePrivacyControls();
initializeLearningProgress();
initializePractice();
initializeResponseGuide();
initializeNews();
initializeProfile();

document.querySelectorAll("[data-check-filter]").forEach((filter) => {
  filter.addEventListener("click", () => {
    document.querySelectorAll("[data-check-filter]").forEach((button) => {
      const isActive = button === filter;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    updateChecklistTools();
  });
});

const exportPlanButton = document.querySelector("#export-plan");
if (exportPlanButton) {
  exportPlanButton.addEventListener("click", exportChecklistPlan);
}

checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    saveChecklist();
    updateProgress();
    updateChecklistTools();
  });
});
