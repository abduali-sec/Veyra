const STORAGE_KEY = "veyra-checklist-v1";
const PRACTICE_STORAGE_KEY = "veyra-signal-lab-best-v1";
const RESPONSE_STORAGE_KEY = "veyra-response-plans-v1";
const NEWS_SAVED_KEY = "veyra-news-saved-v1";
const VEYRA_STORAGE_KEYS = [
  STORAGE_KEY,
  PRACTICE_STORAGE_KEY,
  RESPONSE_STORAGE_KEY,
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
      translate("Удалить данные Veyra из этого браузера? Будут удалены отметки чек-листа, результаты Signal Lab, планы действий и сохранённые записи CISA. Это действие нельзя отменить."),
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

function initializeNews() {
  const results = document.querySelector("#news-results");
  if (!results) {
    return;
  }

  const search = document.querySelector("#news-search");
  const status = document.querySelector("#news-status");
  const empty = document.querySelector("#news-empty");
  const resultCount = document.querySelector("#news-result-count");
  const refreshButton = document.querySelector("#refresh-news");
  const savedButton = document.querySelector("#toggle-saved-news");
  const savedCount = document.querySelector("#saved-news-count");
  const savedActions = document.querySelector("#saved-news-actions");
  const exportSavedButton = document.querySelector("#export-saved-news");
  const clearSavedButton = document.querySelector("#clear-saved-news");
  let savedItems = Object.create(null);
  let showingSaved = false;
  let items = [];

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
            ["cveID", "vendorProject", "product", "vulnerabilityName", "dateAdded", "shortDescription", "requiredAction"]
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
    const sourceItems = showingSaved ? Object.values(savedItems) : items;
    const matches = sourceItems.filter((item) => [
      item.cveID,
      item.vendorProject,
      item.product,
      item.vulnerabilityName,
      item.shortDescription,
    ].some((value) => String(value || "").toLocaleLowerCase(getLocale()).includes(query)));

    results.replaceChildren();
    matches.forEach((item) => {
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
      const description = document.createElement("p");
      description.className = "news-description";
      description.textContent = item.shortDescription || "CISA включила эту уязвимость в каталог KEV.";
      const action = document.createElement("p");
      action.className = "news-action";
      action.textContent = item.requiredAction
        ? `${translate("Рекомендация CISA")}: ${item.requiredAction}`
        : "";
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
      card.append(meta, title, product, description);
      if (item.requiredAction) {
        card.append(action);
      }
      card.append(footer);
      results.append(card);
    });

    resultCount.textContent = `${matches.length} из ${sourceItems.length} записей`;
    const totalSaved = Object.keys(savedItems).length;
    savedCount.textContent = String(totalSaved);
    savedButton.setAttribute("aria-pressed", String(showingSaved));
    savedButton.classList.toggle("is-active", showingSaved);
    savedActions.hidden = !showingSaved || totalSaved === 0;
    empty.textContent = showingSaved && sourceItems.length === 0
      ? "Сохранённых записей пока нет. Добавляйте их кнопкой «Сохранить» в карточках CISA."
      : "По вашему запросу ничего не найдено.";
    empty.hidden = matches.length > 0;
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
    status.textContent = "Загружаем свежие записи CISA…";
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
      items = data.items;
      renderNews();
      status.textContent = data.stale
        ? `Не удалось обновить CISA; показаны ранее загруженные данные от ${new Intl.DateTimeFormat(getLocale(), {
          day: "numeric",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date(data.lastUpdated))}`
        : data.lastUpdated
        ? `Источник: каталог CISA · обновлено ${new Intl.DateTimeFormat(getLocale(), {
          day: "numeric",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date(data.lastUpdated))}`
        : "Данные загружены из официального каталога CISA.";
    } catch (error) {
      status.textContent = error instanceof TypeError
        ? "Не удалось связаться с локальным сервером. Запустите server.ps1 и попробуйте снова."
        : error.message;
      status.classList.add("is-error");
    } finally {
      refreshButton.disabled = false;
    }
  }

  search.addEventListener("input", renderNews);
  savedButton.addEventListener("click", () => {
    showingSaved = !showingSaved;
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
