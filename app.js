// --- Multilingual Translations Dictionary (i18n) ---
const translations = {
    en: {
        menu_overview: "Overview",
        menu_wallet: "Cards & Wallet",
        menu_analytics: "Deep Analytics",
        menu_settings: "Settings",
        welcome_back: "Welcome Back",
        welcome_subtitle: "Here is your financial status overview for today.",
        card_total_balance: "Total Balance",
        status_static_balance: "Static balance",
        card_total_income: "Total Income",
        card_active_streams: "Active streams",
        card_total_expenses: "Total Expenses",
        card_managed_efficiently: "Managed efficiently",
        chart_title: "Analytics Overview",
        legend_income: "Income",
        legend_expenses: "Expenses",
        converter_title: "Currency Converter",
        converter_label_amount: "Amount",
        converter_label_from: "From",
        converter_label_to: "To",
        transactions_title: "Recent Transactions",
        btn_clear_all: "Clear All",
        transactions_empty: "No transactions added yet. Start by adding one!",
        form_title: "Add Transaction",
        form_label_title: "Title / Source",
        form_label_amount: "Amount ($)",
        form_label_type: "Type",
        option_income: "Income",
        option_expense: "Expense",
        btn_add_transaction: "Add Transaction",
        wallet_page_title: "Your Premium Cards & Wallet",
        wallet_page_subtitle: "Manage physical and virtual assets seamlessly.",
        card_holder_label: "CARD HOLDER",
        card_expiry_label: "EXPIRES",
        actions_title: "Quick Actions",
        action_topup_title: "Top Up Account",
        action_topup_desc: "Instantly add +$1,000 for presentation",
        action_demo_title: "Load Sample Data",
        action_demo_desc: "Fill dashboard with realistic transactions",
        analytics_page_title: "Advanced Insights",
        analytics_page_subtitle: "Analyze your income stream distribution and financial progress.",
        chart_secondary_title: "Distribution of Operations",
        piggy_title: "Custom Savings Goal (Piggy Bank)",
        piggy_saved_label: "Saved so far",
        piggy_goal_label: "Goal",
        btn_feed_piggy: "Feed Piggy (+$100)",
        btn_reset_piggy: "Reset Piggy",
        settings_page_title: "Profile Settings",
        settings_page_subtitle: "Personalize your experience (saves automatically to your browser).",
        settings_label_username: "Display Name",
        settings_label_subtitle: "Your Status / Subtitle",
        settings_label_theme: "System Theme Design",
        settings_label_language: "Dashboard Language",
        theme_dark: "Dark Theme",
        theme_light: "Light Theme",
        btn_save_settings: "Save Personal Settings",
        modal_title: "Edit Profile Info",
        modal_label_name: "Your Name",
        modal_label_role: "Your Role",
        btn_save_profile: "Save Profile",
        toast_theme_dark: "Dark Theme Activated!",
        toast_theme_light: "Light Theme Activated!",
        toast_profile_success: "Profile updated successfully!",
        toast_settings_success: "Settings saved successfully!",
        toast_add_success: "Successfully added: ",
        toast_delete_success: "Deleted: ",
        toast_clear_success: "All transactions cleared successfully!",
        toast_mock_funds: "Added $1,000 mock funds!",
        toast_demo_loaded: "Sample presentation data loaded!",
        toast_feed_piggy: "Fed $100 into your Piggy Bank!",
        toast_reset_piggy: "Piggy Bank reset to $0",
        confirm_clear: "Are you sure you want to delete all transactions?",
        confirm_reset_piggy: "Reset Piggy Bank savings?",
        performance_txt: "performance",
        deficit_txt: "Deficit balance detected",
        balanced_txt: "Balanced state",
        empty_activity: "No activity yet",
        
        // AI Smart Financial Assistant Translations
        smart_goal_title: "AI Smart Financial Goal Assistant",
        goal_assistant_target_label: "What are you saving for? (Target Amount $)",
        goal_assistant_percent_label: "Monthly Savings Allocation (%)",
        goal_assistant_forecast: "Predictive Forecast",
        goal_assistant_months: "Months"
    },
    ua: {
        menu_overview: "Огляд",
        menu_wallet: "Картки та Гаманець",
        menu_analytics: "Глибока Аналітика",
        menu_settings: "Налаштування",
        welcome_back: "З поверненням",
        welcome_subtitle: "Ось огляд вашого фінансового стану на сьогодні.",
        card_total_balance: "Загальний Баланс",
        status_static_balance: "Стабільний баланс",
        card_total_income: "Загальний Дохід",
        card_active_streams: "Активні джерела",
        card_total_expenses: "Загальні Витрати",
        card_managed_efficiently: "Ефективно керовані",
        chart_title: "Огляд Аналітики",
        legend_income: "Доходи",
        legend_expenses: "Витрати",
        converter_title: "Конвертер Валют",
        converter_label_amount: "Сума",
        converter_label_from: "З",
        converter_label_to: "В",
        transactions_title: "Останні Транзакції",
        btn_clear_all: "Очистити все",
        transactions_empty: "Транзакцій ще немає. Почніть з додавання першої!",
        form_title: "Додати Транзакцію",
        form_label_title: "Назва / Джерело",
        form_label_amount: "Сума ($)",
        form_label_type: "Тип",
        option_income: "Дохід",
        option_expense: "Витрата",
        btn_add_transaction: "Додати Транзакцію",
        wallet_page_title: "Ваші Преміум Картки",
        wallet_page_subtitle: "Управляйте реальними та віртуальними активами без зусиль.",
        card_holder_label: "ВЛАСНИК КАРТКИ",
        card_expiry_label: "ДІЙСНА ДО",
        actions_title: "Швидкі Дії",
        action_topup_title: "Поповнити Рахунок",
        action_topup_desc: "Миттєво додати +$1,000 для презентації",
        action_demo_title: "Завантажити демо-дані",
        action_demo_desc: "Наповнити дашборд реалістичними транзакціями",
        analytics_page_title: "Професійні Звіти",
        analytics_page_subtitle: "Аналізуйте розподіл доходів та фінансовий прогрес.",
        chart_secondary_title: "Розподіл Операцій",
        piggy_title: "Ціль заощаджень (Скарбничка)",
        piggy_saved_label: "Заощаджено зараз",
        piggy_goal_label: "Ціль",
        btn_feed_piggy: "Поповнити скарбничку (+$100)",
        btn_reset_piggy: "Скинути скарбничку",
        settings_page_title: "Налаштування Профілю",
        settings_page_subtitle: "Персоналізуйте свій кабінет (автоматично зберігається в браузері).",
        settings_label_username: "Ім'я для відображення",
        settings_label_subtitle: "Ваш статус / Підзаголовок",
        settings_label_theme: "Дизайн Теми Системи",
        settings_label_language: "Мова Інтерфейсу",
        theme_dark: "Темна тема",
        theme_light: "Світла тема",
        btn_save_settings: "Зберегти Налаштування",
        modal_title: "Редагувати Профіль",
        modal_label_name: "Ваше Ім'я",
        modal_label_role: "Ваша Роль",
        btn_save_profile: "Зберегти Профіль",
        toast_theme_dark: "Темну тему активовано!",
        toast_theme_light: "Світлу тему активовано!",
        toast_profile_success: "Профіль успішно оновлено!",
        toast_settings_success: "Налаштування збережено!",
        toast_add_success: "Успішно додано: ",
        toast_delete_success: "Видалено: ",
        toast_clear_success: "Всі транзакції успішно очищено!",
        toast_mock_funds: "Додано +$1,000 демо-коштів!",
        toast_demo_loaded: "Демонстраційні дані завантажені!",
        toast_feed_piggy: "Скарбничку поповнено на $100!",
        toast_reset_piggy: "Скарбничку скинуто до $0",
        confirm_clear: "Ви впевнені, що хочете видалити всі транзакції?",
        confirm_reset_piggy: "Скинути заощадження скарбнички?",
        performance_txt: "ефективність",
        deficit_txt: "Виявлено дефіцит балансу",
        balanced_txt: "Збалансований стан",
        empty_activity: "Активності ще немає",
        
        // AI Smart Financial Assistant Translations
        smart_goal_title: "Розумний фінансовий асистент AI",
        goal_assistant_target_label: "На що заощаджуєте? (Цільова сума $)",
        goal_assistant_percent_label: "Частка щомісячних заощаджень (%)",
        goal_assistant_forecast: "Прогноз заощаджень",
        goal_assistant_months: "Місяців"
    },
    ru: {
        menu_overview: "Обзор",
        menu_wallet: "Карты и Кошелек",
        menu_analytics: "Глубокая Аналитика",
        menu_settings: "Настройки",
        welcome_back: "С возвращением",
        welcome_subtitle: "Вот обзор вашего финансового состояния на сегодня.",
        card_total_balance: "Общий Баланс",
        status_static_balance: "Стабильный баланс",
        card_total_income: "Общий Доход",
        card_active_streams: "Активные источники",
        card_total_expenses: "Общие Расходы",
        card_managed_efficiently: "Эффективно управляемые",
        chart_title: "Обзор Аналитики",
        legend_income: "Доходы",
        legend_expenses: "Расходы",
        converter_title: "Конвертер Валют",
        converter_label_amount: "Сумма",
        converter_label_from: "Из",
        converter_label_to: "В",
        transactions_title: "Последние Транзакции",
        btn_clear_all: "Очистить все",
        transactions_empty: "Транзакций ещё нет. Начните с добавления первой!",
        form_title: "Добавить Транзакцию",
        form_label_title: "Название / Источник",
        form_label_amount: "Сумма ($)",
        form_label_type: "Тип",
        option_income: "Доход",
        option_expense: "Расход",
        btn_add_transaction: "Добавить Транзакцию",
        wallet_page_title: "Ваши Премиум Карты",
        wallet_page_subtitle: "Управляйте реальными и виртуальными активами без усилий.",
        card_holder_label: "ВЛАДЕЛЕЦ КАРТЫ",
        card_expiry_label: "ДЕЙСТВИТЕЛЬНА ДО",
        actions_title: "Быстрые Действия",
        action_topup_title: "Пополнить Счет",
        action_topup_desc: "Мгновенно добавить +$1,000 для презентации",
        action_demo_title: "Загрузить демо-данные",
        action_demo_desc: "Наполнить дашборд реалистичными транзакциями",
        analytics_page_title: "Профессиональные Отчеты",
        analytics_page_subtitle: "Анализируйте распределение доходов и финансовый прогресс.",
        chart_secondary_title: "Распределение Операций",
        piggy_title: "Цель сбережений (Копилка)",
        piggy_saved_label: "Сбережено сейчас",
        piggy_goal_label: "Цель",
        btn_feed_piggy: "Пополнить копилку (+$100)",
        btn_reset_piggy: "Сбросить копилку",
        settings_page_title: "Настройки Профиля",
        settings_page_subtitle: "Персонализируйте свой кабинет (автоматически сохраняется в браузере).",
        settings_label_username: "Имя для отображения",
        settings_label_subtitle: "Ваш статус / Подзаголовок",
        settings_label_theme: "Дизайн Темы Системы",
        settings_label_language: "Язык Интерфейса",
        theme_dark: "Темная тема",
        theme_light: "Светлая тема",
        btn_save_settings: "Сохранить Настройки",
        modal_title: "Редактировать Профиль",
        modal_label_name: "Ваше Имя",
        modal_label_role: "Ваша Роль",
        btn_save_profile: "Сохранить Профиль",
        toast_theme_dark: "Темная тема активирована!",
        toast_theme_light: "Светлая тема активирована!",
        toast_profile_success: "Профиль успешно обновлен!",
        toast_settings_success: "Настройки сохранены!",
        toast_add_success: "Успешно добавлено: ",
        toast_delete_success: "Удалено: ",
        toast_clear_success: "Все транзакции успешно очищены!",
        toast_mock_funds: "Добавлено +$1,000 демо-средств!",
        toast_demo_loaded: "Демонстрационные данные загружены!",
        toast_feed_piggy: "Копилка пополнена на $100!",
        toast_reset_piggy: "Копилка сброшена до $0",
        confirm_clear: "Вы уверены, что хотите удалить все транзакции?",
        confirm_reset_piggy: "Сбросить сбережения копилки?",
        performance_txt: "эффективность",
        deficit_txt: "Обнаружен дефицит баланса",
        balanced_txt: "Сбалансированное состояние",
        empty_activity: "Активности еще нет",
        
        // AI Smart Financial Assistant Translations
        smart_goal_title: "Умный финансовый ассистент AI",
        goal_assistant_target_label: "На что откладываете? (Целевая сумма $)",
        goal_assistant_percent_label: "Доля ежемесячных сбережений (%)",
        goal_assistant_forecast: "Прогноз сбережений",
        goal_assistant_months: "Месяцев"
    }
};

// --- State Management ---
let state = {
    transactions: [
        { id: 1, title: "Freelance Landing Page", amount: 450.00, type: "income", date: "2026-05-24" },
        { id: 2, title: "Modern Design Assets", amount: 45.00, type: "expense", date: "2026-05-25" },
        { id: 3, title: "Interactive UI Client Order", amount: 150.00, type: "income", date: "2026-05-26" }
    ],
    theme: 'dark',
    lang: 'en',
    profile: {
        name: 'Guest User',
        status: 'Developer'
    },
    piggy: {
        saved: 0.00,
        goal: 1500.00
    },
    smartGoal: {
        target: 5000,
        percent: 30
    }
};

// LocalStorage load
if (localStorage.getItem('apex_dashboard_state')) {
    state = JSON.parse(localStorage.getItem('apex_dashboard_state'));
}

// Ensure defaults
if (!state.profile) state.profile = { name: 'Guest User', status: 'Developer' };
if (!state.piggy) state.piggy = { saved: 0.00, goal: 1500.00 };
if (!state.lang) state.lang = 'en';
if (!state.smartGoal) state.smartGoal = { target: 5000, percent: 30 };

// --- DOM Elements ---
const balanceEl = document.getElementById('total-balance');
const incomeEl = document.getElementById('total-income');
const expensesEl = document.getElementById('total-expenses');
const transactionListEl = document.getElementById('transaction-list');
const transactionForm = document.getElementById('transaction-form');
const currentDateEl = document.getElementById('current-date');
const toastEl = document.getElementById('toast');
const toastMsgEl = document.getElementById('toast-message');

// Navigation Tab Elements
const navItems = document.querySelectorAll('.nav-item');
const tabContents = document.querySelectorAll('.tab-content');

// Profile Elements
const profileTrigger = document.getElementById('profile-trigger');
const profileModal = document.getElementById('profile-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalProfileForm = document.getElementById('modal-profile-form');
const modalUsernameInput = document.getElementById('modal-username');
const modalStatusInput = document.getElementById('modal-status');
const userAvatarEl = document.getElementById('user-avatar');
const userNameDisplay = document.getElementById('user-name-display');
const userStatusDisplay = document.getElementById('user-status-display');
const welcomeNameEl = document.getElementById('welcome-name');
const cardHolderNameEl = document.getElementById('card-holder-name');

// Settings Elements
const settingsForm = document.getElementById('settings-form');
const settingsUsername = document.getElementById('settings-username');
const settingsUserstatus = document.getElementById('settings-userstatus');
const themeDarkSelect = document.getElementById('theme-dark-select');
const themeLightSelect = document.getElementById('theme-light-select');

// Language Clamshell Dropdown elements
const clamshellBtn = document.getElementById('clamshell-btn');
const clamshellContent = document.getElementById('clamshell-content');
const clamshellItems = document.querySelectorAll('.clamshell-item');
const clamshellCurrentFlag = document.getElementById('clamshell-current-flag');
const clamshellCurrentName = document.getElementById('clamshell-current-name');
const clamshellArrow = document.querySelector('.clamshell-arrow');

// Piggy Bank Elements
const piggySavedAmount = document.getElementById('piggy-saved-amount');
const piggyBar = document.getElementById('piggy-bar');
const piggyPercentBadge = document.getElementById('piggy-percent-badge');
const btnSavePiggy = document.getElementById('btn-save-piggy');
const btnResetPiggy = document.getElementById('btn-reset-piggy');

// AI Smart Financial Goal Assistant Elements
const targetGoalValEl = document.getElementById('target-goal-val');
const monthlySavePercentEl = document.getElementById('monthly-save-percent');
const rangeValueDisplayEl = document.getElementById('range-value-display');
const forecastMonthsEl = document.getElementById('forecast-months');
const forecastExplanationEl = document.getElementById('forecast-explanation');

// Extra Action Elements
const clearAllBtn = document.getElementById('clear-all-btn');
const btnAddMockFunds = document.getElementById('btn-add-mock-funds');
const btnDemoData = document.getElementById('btn-demo-data');
const balanceTrendEl = document.getElementById('balance-trend');

// Converter UI elements
const amountInput = document.getElementById('amount');
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const convertedValue = document.getElementById('converted-value');
const convertedSymbol = document.getElementById('converted-symbol');
const swapBtn = document.getElementById('swap-currency');

// Set Date Locale depending on current language
function updateDateBadge() {
    const langMap = { en: 'en-US', ua: 'uk-UA', ru: 'ru-RU' };
    const dateLocale = langMap[state.lang] || 'en-US';
    const dateOptions = { month: 'short', day: 'numeric', year: 'numeric' };
    currentDateEl.innerText = new Date().toLocaleDateString(dateLocale, dateOptions);
}

// AI Smart Financial Goal Assistant logic
function updateSmartGoalForecast() {
    if (!targetGoalValEl || !monthlySavePercentEl || !forecastMonthsEl || !forecastExplanationEl) return;

    const targetVal = parseFloat(targetGoalValEl.value) || 0;
    const savePercent = parseInt(monthlySavePercentEl.value) || 30;

    // Display slider value
    if (rangeValueDisplayEl) rangeValueDisplayEl.innerText = savePercent;

    // Calculate dynamic monthly income based on actual transactions
    let totalIncome = 0;
    state.transactions.forEach(tx => {
        if (tx.type === 'income') totalIncome += tx.amount;
    });

    const fallbackIncome = 1500;
    const isUsingFallback = totalIncome === 0;
    const activeIncome = isUsingFallback ? fallbackIncome : totalIncome;

    const monthlySavings = activeIncome * (savePercent / 100);
    const monthsToGoal = Math.ceil(targetVal / monthlySavings);

    if (targetVal <= 0) {
        forecastMonthsEl.innerText = '0';
        forecastExplanationEl.innerText = state.lang === 'en' ? 'Please set a positive target amount.' : state.lang === 'ua' ? 'Будь ласка, вкажіть позитивну цільову суму.' : 'Пожалуйста, укажите положительную целевую сумму.';
        return;
    }

    forecastMonthsEl.innerText = isFinite(monthsToGoal) ? monthsToGoal : '—';

    // Format money
    const formattedSavings = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(monthlySavings);
    const formattedIncome = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(activeIncome);

    if (isUsingFallback) {
        if (state.lang === 'en') {
            forecastExplanationEl.innerHTML = `<i class="fa-solid fa-circle-info text-accent"></i> Based on a baseline monthly estimate of <strong>${formattedIncome}</strong>, saving <strong>${formattedSavings}</strong>/mo (${savePercent}%) takes <strong>${monthsToGoal}</strong> months. Add income transactions to personalize!`;
        } else if (state.lang === 'ua') {
            forecastExplanationEl.innerHTML = `<i class="fa-solid fa-circle-info text-accent"></i> Базуючись на оціночному доході <strong>${formattedIncome}</strong>, відкладаючи <strong>${formattedSavings}</strong>/міс (${savePercent}%) потрібно <strong>${monthsToGoal}</strong> міс. Додайте доходи для точного розрахунку!`;
        } else {
            forecastExplanationEl.innerHTML = `<i class="fa-solid fa-circle-info text-accent"></i> Базируясь на оценочном доходе <strong>${formattedIncome}</strong>, откладывая <strong>${formattedSavings}</strong>/мес (${savePercent}%) потребуется <strong>${monthsToGoal}</strong> мес. Добавьте доходы для точного расчета!`;
        }
    } else {
        if (state.lang === 'en') {
            forecastExplanationEl.innerHTML = `<i class="fa-solid fa-circle-check text-success"></i> Saving <strong>${formattedSavings}</strong>/mo (${savePercent}% of your <strong>${formattedIncome}</strong> income history). Target reached in <strong>${monthsToGoal}</strong> months!`;
        } else if (state.lang === 'ua') {
            forecastExplanationEl.innerHTML = `<i class="fa-solid fa-circle-check text-success"></i> Відкладаючи <strong>${formattedSavings}</strong>/міс (${savePercent}% від доходу <strong>${formattedIncome}</strong>). Ціль буде досягнута через <strong>${monthsToGoal}</strong> міс.!`;
        } else {
            forecastExplanationEl.innerHTML = `<i class="fa-solid fa-circle-check text-success"></i> Откладывая <strong>${formattedSavings}</strong>/мес (${savePercent}% от дохода <strong>${formattedIncome}</strong>). Цель будет достигнута через <strong>${monthsToGoal}</strong> мес.!`;
        }
    }
}

// Translate Page Function
function translatePage() {
    const dict = translations[state.lang] || translations.en;
    
    // Update elements with data-i18n attributes
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            // If the element contains child nodes that are not text (like i icons), keep them and replace text
            const icon = el.querySelector('i');
            if (icon) {
                el.innerHTML = '';
                el.appendChild(icon);
                el.appendChild(document.createTextNode(' ' + dict[key]));
            } else {
                el.innerText = dict[key];
            }
        }
    });

    // Update language flag/name display in clamshell selector
    const flags = { en: '🇺🇸', ua: '🇺🇦', ru: '🇷🇺' };
    const langNames = { en: 'English (EN)', ua: 'Українська (UA)', ru: 'Русский (RU)' };
    if (clamshellCurrentFlag) clamshellCurrentFlag.innerText = flags[state.lang] || '🇺🇸';
    if (clamshellCurrentName) clamshellCurrentName.innerText = langNames[state.lang] || 'English (EN)';

    // Sync clamshell dropdown options active highlight
    if (clamshellItems) {
        clamshellItems.forEach(item => {
            if (item.getAttribute('data-lang') === state.lang) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    // Render components that contain inline text
    renderDashboard();
    updatePiggyUI();
    updateDateBadge();
    updateSmartGoalForecast();
}

// Handler helper for language change
function changeLanguage(langKey) {
    state.lang = langKey;
    saveState();
    translatePage();
    
    showToast(state.lang === 'en' ? "Language changed!" : state.lang === 'ua' ? "Мову змінено!" : "Язык изменен!");
}

// Clamshell Open/Close Event Handler
if (clamshellBtn && clamshellContent) {
    clamshellBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = clamshellContent.classList.contains('open');
        if (isOpen) {
            clamshellContent.classList.remove('open');
            if (clamshellArrow) clamshellArrow.classList.remove('active');
        } else {
            clamshellContent.classList.add('open');
            if (clamshellArrow) clamshellArrow.classList.add('active');
        }
    });
}

// Click outside to close the clamshell selector
document.addEventListener('click', (e) => {
    if (clamshellContent && clamshellContent.classList.contains('open')) {
        if (!clamshellContent.contains(e.target) && e.target !== clamshellBtn) {
            clamshellContent.classList.remove('open');
            if (clamshellArrow) clamshellArrow.classList.remove('active');
        }
    }
});

// Click selector option inside accordion (clamshell options)
if (clamshellItems) {
    clamshellItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            const langKey = item.getAttribute('data-lang');
            changeLanguage(langKey);
            
            // Auto close clamshell selector
            clamshellContent.classList.remove('open');
            if (clamshellArrow) clamshellArrow.classList.remove('active');
        });
    });
}

// Smart Goal Assistant Interactive event listeners
if (targetGoalValEl) {
    targetGoalValEl.addEventListener('input', () => {
        const val = parseFloat(targetGoalValEl.value) || 0;
        if (!state.smartGoal) state.smartGoal = {};
        state.smartGoal.target = val;
        saveState();
        updateSmartGoalForecast();
    });
}

if (monthlySavePercentEl) {
    monthlySavePercentEl.addEventListener('input', () => {
        const val = parseInt(monthlySavePercentEl.value) || 30;
        if (!state.smartGoal) state.smartGoal = {};
        state.smartGoal.percent = val;
        saveState();
        updateSmartGoalForecast();
    });
}

// Theme Selector Functions
function applyTheme() {
    document.body.setAttribute('data-theme', state.theme);
    if (state.theme === 'light') {
        themeLightSelect.classList.add('active');
        themeDarkSelect.classList.remove('active');
    } else {
        themeDarkSelect.classList.add('active');
        themeLightSelect.classList.remove('active');
    }
}

themeDarkSelect.addEventListener('click', () => {
    state.theme = 'dark';
    applyTheme();
    saveState();
    const dict = translations[state.lang] || translations.en;
    showToast(dict.toast_theme_dark);
});

themeLightSelect.addEventListener('click', () => {
    state.theme = 'light';
    applyTheme();
    saveState();
    const dict = translations[state.lang] || translations.en;
    showToast(dict.toast_theme_light);
});

// Save State Helper
function saveState() {
    localStorage.setItem('apex_dashboard_state', JSON.stringify(state));
}

// Toast helper
function showToast(message, isError = false) {
    toastMsgEl.innerText = message;
    const icon = toastEl.querySelector('.toast-icon');
    if (isError) {
        toastEl.style.background = 'rgba(239, 68, 68, 0.9)';
        icon.className = 'fa-solid fa-circle-exclamation toast-icon';
    } else {
        toastEl.style.background = 'rgba(16, 185, 129, 0.9)';
        icon.className = 'fa-solid fa-circle-check toast-icon';
    }
    toastEl.classList.remove('hidden');
    setTimeout(() => {
        toastEl.classList.add('hidden');
    }, 3000);
}

// --- Navigation Tabs ---
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const tabId = item.getAttribute('data-tab');
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        tabContents.forEach(content => {
            if (content.id === `tab-${tabId}`) {
                content.classList.remove('hidden-tab');
                setTimeout(() => content.classList.add('active-tab'), 50);
            } else {
                content.classList.remove('active-tab');
                content.classList.add('hidden-tab');
            }
        });
    });
});

// --- Profile customization ---
function updateProfileUI() {
    const name = state.profile.name || 'Guest User';
    const status = state.profile.status || 'Developer';
    
    userNameDisplay.innerText = name;
    userStatusDisplay.innerText = status;
    welcomeNameEl.innerText = name.split(' ')[0];
    cardHolderNameEl.innerText = name.toUpperCase();
    
    settingsUsername.value = name;
    settingsUserstatus.value = status;
    userAvatarEl.innerText = name.charAt(0).toUpperCase();
}

profileTrigger.addEventListener('click', () => {
    modalUsernameInput.value = state.profile.name;
    modalStatusInput.value = state.profile.status;
    profileModal.classList.remove('hidden');
});

closeModalBtn.addEventListener('click', () => {
    profileModal.classList.add('hidden');
});

profileModal.addEventListener('click', (e) => {
    if (e.target === profileModal) {
        profileModal.classList.add('hidden');
    }
});

modalProfileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.profile.name = modalUsernameInput.value.trim();
    state.profile.status = modalStatusInput.value.trim();
    saveState();
    updateProfileUI();
    profileModal.classList.add('hidden');
    
    const dict = translations[state.lang] || translations.en;
    showToast(dict.toast_profile_success);
});

settingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.profile.name = settingsUsername.value.trim();
    state.profile.status = settingsUserstatus.value.trim();
    saveState();
    updateProfileUI();
    
    const dict = translations[state.lang] || translations.en;
    showToast(dict.toast_settings_success);
});

// --- Piggy Bank savings goal ---
function updatePiggyUI() {
    const saved = state.piggy.saved;
    const goal = state.piggy.goal;
    const dict = translations[state.lang] || translations.en;
    
    piggySavedAmount.innerText = formatCurrency(saved);
    let percentage = (saved / goal) * 100;
    if (percentage > 100) percentage = 100;
    
    piggyBar.style.width = `${percentage}%`;
    piggyPercentBadge.innerText = `${percentage.toFixed(0)}%`;
    
    if (percentage >= 100) {
        piggyPercentBadge.innerHTML = `🏆`;
    }
}

btnSavePiggy.addEventListener('click', () => {
    state.piggy.saved += 100;
    
    const dict = translations[state.lang] || translations.en;
    const titleText = state.lang === 'en' ? "Piggy Savings Feed" : state.lang === 'ua' ? "Поповнення скарбнички" : "Пополнение копилки";
    
    const piggyTx = {
        id: Date.now(),
        title: titleText,
        amount: 100.00,
        type: "expense",
        date: new Date().toISOString().split('T')[0]
    };
    state.transactions.push(piggyTx);
    
    saveState();
    renderDashboard();
    updateCharts();
    updatePiggyUI();
    showToast(dict.toast_feed_piggy);
});

btnResetPiggy.addEventListener('click', () => {
    const dict = translations[state.lang] || translations.en;
    if (confirm(dict.confirm_reset_piggy)) {
        state.piggy.saved = 0;
        saveState();
        updatePiggyUI();
        showToast(dict.toast_reset_piggy, true);
    }
});

// --- Chart.js Integration ---
let analyticsChart;
let distributionChart;

function initCharts() {
    const ctx = document.getElementById('analyticsChart').getContext('2d');
    
    analyticsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [
                {
                    label: 'Income',
                    data: [100, 300, 200, 500, 400, 600],
                    borderColor: '#10b981',
                    borderWidth: 3,
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointHoverRadius: 7
                },
                {
                    label: 'Expenses',
                    data: [50, 150, 100, 250, 180, 220],
                    borderColor: '#ef4444',
                    borderWidth: 3,
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointHoverRadius: 7
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: '#9ca3af', font: { family: 'Outfit' } }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#9ca3af', font: { family: 'Outfit' } }
                }
            }
        }
    });

    const ctxDist = document.getElementById('distributionChart').getContext('2d');
    distributionChart = new Chart(ctxDist, {
        type: 'doughnut',
        data: {
            labels: ['Income Streams', 'Living Expenses'],
            datasets: [{
                data: [60, 40],
                backgroundColor: ['#10b981', '#ef4444'],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#9ca3af',
                        font: { family: 'Outfit', size: 12 }
                    }
                }
            }
        }
    });
}

function updateCharts() {
    if (!analyticsChart || !distributionChart) return;
    
    let dynamicIncome = 0;
    let dynamicExpense = 0;
    
    state.transactions.forEach(tx => {
        if (tx.type === 'income') dynamicIncome += tx.amount;
        else dynamicExpense += tx.amount;
    });

    analyticsChart.data.datasets[0].data[5] = dynamicIncome;
    analyticsChart.data.datasets[1].data[5] = dynamicExpense;
    analyticsChart.update();

    distributionChart.data.datasets[0].data = [dynamicIncome || 1, dynamicExpense || 1];
    distributionChart.update();
}

// --- Dashboard Operations ---
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function renderDashboard() {
    let totalBalance = 0;
    let totalIncome = 0;
    let totalExpenses = 0;
    const dict = translations[state.lang] || translations.en;

    transactionListEl.innerHTML = '';

    if (state.transactions.length === 0) {
        transactionListEl.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-receipt"></i>
                <p>${dict.transactions_empty}</p>
            </div>`;
        balanceTrendEl.innerText = dict.empty_activity;
        balanceTrendEl.parentElement.className = "card-footer";
    } else {
        const sortedTransactions = [...state.transactions].reverse();
        
        sortedTransactions.forEach(tx => {
            if (tx.type === 'income') {
                totalIncome += tx.amount;
                totalBalance += tx.amount;
            } else {
                totalExpenses += tx.amount;
                totalBalance -= tx.amount;
            }

            const item = document.createElement('div');
            item.className = 'transaction-item';
            
            const iconClass = tx.type === 'income' ? 'fa-solid fa-arrow-down-long' : 'fa-solid fa-arrow-up-long';
            const statusClass = tx.type === 'income' ? 'income' : 'expense';
            const sign = tx.type === 'income' ? '+' : '-';

            item.innerHTML = `
                <div class="tx-info">
                    <div class="tx-icon-box ${statusClass}">
                        <i class="${iconClass}"></i>
                    </div>
                    <div class="tx-details">
                        <span class="tx-title">${tx.title}</span>
                        <span class="tx-date">${tx.date}</span>
                    </div>
                </div>
                <div class="tx-amount-area">
                    <span class="tx-amount ${statusClass}">${sign}${formatCurrency(tx.amount)}</span>
                    <button class="btn-delete-tx" onclick="deleteTransaction(${tx.id})" title="Delete entry">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
            transactionListEl.appendChild(item);
        });

        if (totalBalance > 0) {
            balanceTrendEl.innerText = `+${((totalIncome / (totalExpenses || 1)) * 10).toFixed(1)}% ${dict.performance_txt}`;
            balanceTrendEl.parentElement.className = "card-footer positive";
        } else if (totalBalance < 0) {
            balanceTrendEl.innerText = dict.deficit_txt;
            balanceTrendEl.parentElement.className = "card-footer danger";
        } else {
            balanceTrendEl.innerText = dict.balanced_txt;
            balanceTrendEl.parentElement.className = "card-footer";
        }
    }

    balanceEl.innerText = formatCurrency(totalBalance);
    incomeEl.innerText = formatCurrency(totalIncome);
    expensesEl.innerText = formatCurrency(totalExpenses);

    if (totalBalance < 0) {
        balanceEl.className = 'card-value danger';
    } else {
        balanceEl.className = 'card-value';
    }

    // Refresh AI Smart Goal calculations with latest transaction state
    updateSmartGoalForecast();
}

transactionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = document.getElementById('tx-title').value.trim();
    const amount = parseFloat(document.getElementById('tx-amount').value);
    const type = document.getElementById('tx-type').value;
    
    if (!title || isNaN(amount) || amount <= 0) return;

    const newTx = {
        id: Date.now(),
        title,
        amount,
        type,
        date: new Date().toISOString().split('T')[0]
    };

    state.transactions.push(newTx);
    saveState();
    renderDashboard();
    updateCharts();
    
    transactionForm.reset();
    const dict = translations[state.lang] || translations.en;
    showToast(`${dict.toast_add_success}"${title}"`);
});

window.deleteTransaction = function(id) {
    const tx = state.transactions.find(t => t.id === id);
    state.transactions = state.transactions.filter(tx => tx.id !== id);
    saveState();
    renderDashboard();
    updateCharts();
    const dict = translations[state.lang] || translations.en;
    if (tx) showToast(`${dict.toast_delete_success}"${tx.title}"`);
};

clearAllBtn.addEventListener('click', () => {
    const dict = translations[state.lang] || translations.en;
    if (confirm(dict.confirm_clear)) {
        state.transactions = [];
        saveState();
        renderDashboard();
        updateCharts();
        showToast(dict.toast_clear_success, true);
    }
});

btnAddMockFunds.addEventListener('click', () => {
    const titleText = state.lang === 'en' ? "Mock Premium Deposit" : state.lang === 'ua' ? "Демонстраційний депозит" : "Демонстрационный депозит";
    const mockTx = {
        id: Date.now(),
        title: titleText,
        amount: 1000.00,
        type: "income",
        date: new Date().toISOString().split('T')[0]
    };
    state.transactions.push(mockTx);
    saveState();
    renderDashboard();
    updateCharts();
    const dict = translations[state.lang] || translations.en;
    showToast(dict.toast_mock_funds);
});

btnDemoData.addEventListener('click', () => {
    const dict = translations[state.lang] || translations.en;
    const isEn = state.lang === 'en';
    const isUa = state.lang === 'ua';
    
    state.transactions = [
        { id: 1, title: isEn ? "SaaS Client Contract" : isUa ? "Контракт клієнта SaaS" : "Контракт клиента SaaS", amount: 1200.00, type: "income", date: "2026-05-20" },
        { id: 2, title: isEn ? "Cloud Hosting Subscription" : isUa ? "Підписка на хмарний хостинг" : "Подписка на облачный хостинг", amount: 45.00, type: "expense", date: "2026-05-21" },
        { id: 3, title: isEn ? "API Development Order" : isUa ? "Розробка API замовлення" : "Разработка API заказа", amount: 750.00, type: "income", date: "2026-05-23" },
        { id: 4, title: isEn ? "UI Kit Purchase" : isUa ? "Купівля набору інтерфейсу UI Kit" : "Покупка набора интерфейса UI Kit", amount: 89.00, type: "expense", date: "2026-05-24" },
        { id: 5, title: isEn ? "Team Collaboration Workspace" : isUa ? "Простір для командної роботи" : "Пространство совместной работы", amount: 120.00, type: "expense", date: "2026-05-25" }
    ];
    saveState();
    renderDashboard();
    updateCharts();
    showToast(dict.toast_demo_loaded);
});

async function convertCurrency() {
    const amount = parseFloat(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    convertedSymbol.innerText = to;

    if (isNaN(amount) || amount <= 0) {
        convertedValue.innerText = '0.00';
        return;
    }

    if (from === to) {
        convertedValue.innerText = amount.toFixed(2);
        return;
    }

    try {
        convertedValue.innerText = state.lang === 'en' ? 'Converting...' : state.lang === 'ua' ? 'Конвертація...' : 'Конвертация...';
        const response = await fetch(`https://open.er-api.com/v6/latest/${from}`);
        const data = await response.json();
        
        if (data && data.rates && data.rates[to]) {
            const rate = data.rates[to];
            const result = amount * rate;
            convertedValue.innerText = result.toFixed(2);
        } else {
            convertedValue.innerText = 'Error API';
        }
    } catch (error) {
        console.error("Exchange rate fetch error: ", error);
        convertedValue.innerText = 'Offline';
    }
}

amountInput.addEventListener('input', convertCurrency);
fromCurrency.addEventListener('change', convertCurrency);
toCurrency.addEventListener('change', convertCurrency);

swapBtn.addEventListener('click', () => {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    convertCurrency();
});

// --- App Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    updateProfileUI();
    translatePage();
    initCharts();
    updateCharts();
    convertCurrency();
    
    // Sync Smart Goal inputs with loaded state
    if (state.smartGoal) {
        if (targetGoalValEl) targetGoalValEl.value = state.smartGoal.target || 5000;
        if (monthlySavePercentEl) monthlySavePercentEl.value = state.smartGoal.percent || 30;
    }
    updateSmartGoalForecast();
});
