
// ==========================================
// FINANCE TRACKER - TAMIL + ENGLISH
// ==========================================

const translations = {
    en: {
        appTitle: "Finance Tracker",
        appSubtitle: "Manage your money smartly",
        welcome: "Welcome to your Dashboard 👋",
        welcomeSub: "Track your income and expenses in one place.",
        totalIncome: "Total Income",
        totalExpense: "Total Expenses",
        balance: "Available Balance",
        addTransaction: "Add Transaction",
        addSub: "Enter your income or expense details.",
        description: "Description",
        descriptionPlaceholder: "e.g. College fees",
        amount: "Amount (₹)",
        amountPlaceholder: "Enter amount",
        type: "Transaction Type",
        selectType: "Select type",
        income: "Income",
        expense: "Expense",
        category: "Category",
        selectCategory: "Select category",
        Salary: "Salary",
        Business: "Business",
        Food: "Food",
        Shopping: "Shopping",
        Education: "Education",
        Travel: "Travel",
        Bills: "Bills",
        Medical: "Medical",
        Other: "Other",
        date: "Date",
        addButton: "+ Add Transaction",
        updateButton: "Update Transaction",
        cancel: "Cancel Edit",
        history: "Transaction History",
        historySub: "View and manage your transactions.",
        search: "Search",
        searchPlaceholder: "Search transactions...",
        filterType: "Type",
        allTransactions: "All Transactions",
        filterCategory: "Category",
        allCategories: "All Categories",
        actions: "Actions",
        emptyTitle: "No Transactions Yet",
        emptySub: "Add your first income or expense to get started!",
        noMatch: "No Matching Transactions",
        noMatchSub: "Try changing your search or filters.",
        categorySummary: "Expense by Category",
        categorySub: "Understand where your money goes.",
        noExpense: "No expense data available.",
        exportCSV: "↓ Export Transactions as CSV",
        footer: "© 2026 Finance Tracker | Built with HTML, CSS & JavaScript",
        edit: "Edit",
        delete: "Delete",
        dark: "🌙 Dark Mode",
        light: "☀️ Light Mode",
        invalid: "Please fill in all fields.",
        positive: "Amount must be greater than zero.",
        validType: "Please select a valid transaction type.",
        validDate: "Please select a valid date.",
        deleteConfirm: "Are you sure you want to delete",
        noExport: "No transactions available to export."
    },

    ta: {
        appTitle: "குடும்ப கணக்கு",
        appSubtitle: "உங்கள் பணத்தை சிறப்பாக நிர்வகிக்கவும்",
        welcome: "உங்கள் கணக்கிற்கு வரவேற்கிறோம் 👋",
        welcomeSub: "உங்கள் வரவு மற்றும் செலவுகளை ஒரே இடத்தில் கண்காணிக்கவும்.",
        totalIncome: "மொத்த வரவு",
        totalExpense: "மொத்த செலவு",
        balance: "மீதமுள்ள தொகை",
        addTransaction: "புதிய பரிவர்த்தனை",
        addSub: "உங்கள் வரவு அல்லது செலவு விவரங்களை உள்ளிடவும்.",
        description: "விவரம்",
        descriptionPlaceholder: "உதா: கல்லூரி கட்டணம்",
        amount: "தொகை (₹)",
        amountPlaceholder: "தொகையை உள்ளிடவும்",
        type: "பரிவர்த்தனை வகை",
        selectType: "வகையை தேர்ந்தெடுக்கவும்",
        income: "வரவு",
        expense: "செலவு",
        category: "பிரிவு",
        selectCategory: "பிரிவை தேர்ந்தெடுக்கவும்",
        Salary: "சம்பளம்",
        Business: "தொழில்",
        Food: "உணவு",
        Shopping: "பொருட்கள் வாங்குதல்",
        Education: "கல்வி",
        Travel: "பயணம்",
        Bills: "கட்டணங்கள்",
        Medical: "மருத்துவம்",
        Other: "மற்றவை",
        date: "தேதி",
        addButton: "+ பரிவர்த்தனை சேர்க்கவும்",
        updateButton: "புதுப்பிக்கவும்",
        cancel: "திருத்தத்தை ரத்து செய்",
        history: "பரிவர்த்தனை வரலாறு",
        historySub: "உங்கள் பரிவர்த்தனைகளை பார்க்கவும் நிர்வகிக்கவும்.",
        search: "தேடுக",
        searchPlaceholder: "பரிவர்த்தனைகளை தேடவும்...",
        filterType: "வகை",
        allTransactions: "அனைத்து பரிவர்த்தனைகள்",
        filterCategory: "பிரிவு",
        allCategories: "அனைத்து பிரிவுகள்",
        actions: "செயல்கள்",
        emptyTitle: "பரிவர்த்தனைகள் இல்லை",
        emptySub: "உங்கள் முதல் வரவு அல்லது செலவை சேர்க்கவும்!",
        noMatch: "பொருத்தமான பதிவுகள் இல்லை",
        noMatchSub: "தேடல் அல்லது வடிகட்டியை மாற்றிப் பாருங்கள்.",
        categorySummary: "பிரிவு வாரியான செலவுகள்",
        categorySub: "உங்கள் பணம் எங்கு செலவாகிறது என்பதை அறியுங்கள்.",
        noExpense: "செலவு விவரங்கள் எதுவும் இல்லை.",
        exportCSV: "↓ பரிவர்த்தனைகளை CSV ஆக பதிவிறக்கவும்",
        footer: "© 2026 குடும்ப கணக்கு | HTML, CSS & JavaScript மூலம் உருவாக்கப்பட்டது",
        edit: "திருத்து",
        delete: "நீக்கு",
        dark: "🌙 இருண்ட தோற்றம்",
        light: "☀️ வெளிச்சத் தோற்றம்",
        invalid: "அனைத்து விவரங்களையும் நிரப்பவும்.",
        positive: "தொகை பூஜ்ஜியத்தை விட அதிகமாக இருக்க வேண்டும்.",
        validType: "சரியான பரிவர்த்தனை வகையை தேர்ந்தெடுக்கவும்.",
        validDate: "சரியான தேதியை தேர்ந்தெடுக்கவும்.",
        deleteConfirm: "இந்த பதிவை நீக்க விரும்புகிறீர்களா?",
        noExport: "பதிவிறக்கம் செய்ய பரிவர்த்தனைகள் இல்லை."
    }
};

// ==========================================
// ELEMENTS
// ==========================================

const $ = id => document.getElementById(id);

const form = $("transactionForm");
const descriptionInput = $("description");
const amountInput = $("amount");
const typeInput = $("type");
const categoryInput = $("category");
const dateInput = $("date");

const totalIncomeElement = $("totalIncome");
const totalExpenseElement = $("totalExpense");
const balanceElement = $("balance");

const transactionList = $("transactionList");
const emptyState = $("emptyState");
const errorMessage = $("errorMessage");

const submitBtn = $("submitBtn");
const cancelEdit = $("cancelEdit");

const searchInput = $("searchInput");
const filterType = $("filterType");
const filterCategory = $("filterCategory");

const languageSelect = $("languageSelect");
const themeToggle = $("themeToggle");
const exportBtn = $("exportBtn");
const categorySummary = $("categorySummary");

let transactions = [];
let editingId = null;
let currentLanguage = localStorage.getItem("financeLanguage") || "en";

const STORAGE_KEY = "financeTrackerTransactions";
const THEME_KEY = "financeTrackerTheme";

// ==========================================
// LANGUAGE FUNCTIONS
// ==========================================

function t(key) {
    return translations[currentLanguage][key] || key;
}

function changeLanguage(language) {

    if (!translations[language]) return;

    currentLanguage = language;

    localStorage.setItem("financeLanguage", language);

    document.documentElement.lang = language;

    languageSelect.value = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        element.placeholder = t(key);
    });

    updateSubmitButton();
    updateThemeButton();
    updateApplication();
}

function updateSubmitButton() {
    submitBtn.textContent = editingId
        ? t("updateButton")
        : t("addButton");
}

function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");

    themeToggle.textContent = isDark
        ? t("light")
        : t("dark");
}

// ==========================================
// DATE AND CURRENCY
// ==========================================

function getLocalDate() {

    const today = new Date();
    const offset = today.getTimezoneOffset();

    return new Date(today.getTime() - offset * 60000)
        .toISOString()
        .split("T")[0];
}

function formatCurrency(amount) {

    return new Intl.NumberFormat(
        currentLanguage === "ta" ? "ta-IN" : "en-IN",
        {
            style: "currency",
            currency: "INR",
            minimumFractionDigits: 2
        }
    ).format(amount);
}

function formatDate(date) {

    return new Date(date + "T00:00:00").toLocaleDateString(
        currentLanguage === "ta" ? "ta-IN" : "en-IN"
    );
}

// ==========================================
// LOCAL STORAGE
// ==========================================

function saveToLocalStorage() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(transactions)
    );
}

function loadTransactions() {

    try {

        const saved = localStorage.getItem(STORAGE_KEY);
        const data = saved ? JSON.parse(saved) : [];

        if (!Array.isArray(data)) {
            throw new Error("Invalid data");
        }

        transactions = data.filter(item =>
            item &&
            typeof item.id === "string" &&
            typeof item.description === "string" &&
            typeof item.amount === "number" &&
            Number.isFinite(item.amount) &&
            item.amount > 0 &&
            ["income", "expense"].includes(item.type) &&
            typeof item.category === "string" &&
            typeof item.date === "string" &&
            /^\d{4}-\d{2}-\d{2}$/.test(item.date)
        );

    } catch (error) {

        transactions = [];

        errorMessage.textContent =
            "Saved data could not be loaded.";
    }
}

// ==========================================
// VALIDATION
// ==========================================

function validateForm() {

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const date = dateInput.value;

    if (
        !description ||
        !amountInput.value ||
        !typeInput.value ||
        !categoryInput.value ||
        !date
    ) {
        errorMessage.textContent = t("invalid");
        return false;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        errorMessage.textContent = t("positive");
        return false;
    }

    if (!["income", "expense"].includes(typeInput.value)) {
        errorMessage.textContent = t("validType");
        return false;
    }

    if (
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isFinite(Date.parse(date + "T00:00:00")) ||
        new Date(date + "T00:00:00").toISOString().slice(0, 10) !== date
    ) {
        errorMessage.textContent = t("validDate");
        return false;
    }

    errorMessage.textContent = "";

    return true;
}

// ==========================================
// ADD TRANSACTION
// ==========================================

function addTransaction(event) {

    event.preventDefault();

    if (!validateForm()) return;

    const transaction = {
        id: crypto.randomUUID(),
        description: descriptionInput.value.trim(),
        amount: Number(amountInput.value),
        type: typeInput.value,
        category: categoryInput.value,
        date: dateInput.value
    };

    transactions.push(transaction);

    saveToLocalStorage();

    resetForm();
    updateApplication();
}

// ==========================================
// EDIT TRANSACTION
// ==========================================

function editTransaction(id) {

    const item = transactions.find(x => x.id === id);

    if (!item) return;

    editingId = id;

    descriptionInput.value = item.description;
    amountInput.value = item.amount;
    typeInput.value = item.type;
    categoryInput.value = item.category;
    dateInput.value = item.date;

    updateSubmitButton();

    cancelEdit.classList.remove("hidden");

    errorMessage.textContent = "";

    form.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function updateTransaction(event) {

    event.preventDefault();

    if (!validateForm()) return;

    transactions = transactions.map(item => {

        if (item.id === editingId) {

            return {
                ...item,
                description: descriptionInput.value.trim(),
                amount: Number(amountInput.value),
                type: typeInput.value,
                category: categoryInput.value,
                date: dateInput.value
            };
        }

        return item;
    });

    saveToLocalStorage();

    resetForm();
    updateApplication();
}

// ==========================================
// DELETE TRANSACTION
// ==========================================

function deleteTransaction(id) {

    const item = transactions.find(x => x.id === id);

    if (!item) return;

    const confirmed = confirm(
        `${t("deleteConfirm")} "${item.description}"`
    );

    if (!confirmed) return;

    transactions = transactions.filter(x => x.id !== id);

    saveToLocalStorage();

    if (editingId === id) resetForm();

    updateApplication();
}

// ==========================================
// RESET FORM
// ==========================================

function resetForm() {

    form.reset();

    editingId = null;

    updateSubmitButton();

    cancelEdit.classList.add("hidden");

    dateInput.value = getLocalDate();

    errorMessage.textContent = "";
}

// ==========================================
// HTML SAFETY
// ==========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// ==========================================
// DISPLAY TRANSACTIONS
// ==========================================

function displayTransactions() {

    const search = searchInput.value.trim().toLowerCase();

    const selectedType = filterType.value;
    const selectedCategory = filterCategory.value;

    const filtered = transactions
        .filter(item => {

            const searchMatch =
                item.description.toLowerCase().includes(search) ||
                item.category.toLowerCase().includes(search) ||
                t(item.category).toLowerCase().includes(search);

            const typeMatch =
                selectedType === "all" ||
                item.type === selectedType;

            const categoryMatch =
                selectedCategory === "all" ||
                item.category === selectedCategory;

            return searchMatch && typeMatch && categoryMatch;
        })
        .sort((a, b) => b.date.localeCompare(a.date));

    transactionList.innerHTML = "";

    if (filtered.length === 0) {

        emptyState.classList.remove("hidden");

        emptyState.querySelector("h3").textContent =
            transactions.length === 0
                ? t("emptyTitle")
                : t("noMatch");

        emptyState.querySelector("p").textContent =
            transactions.length === 0
                ? t("emptySub")
                : t("noMatchSub");

        return;
    }

    emptyState.classList.add("hidden");

    filtered.forEach(item => {

        const isIncome = item.type === "income";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(item.description)}</td>

            <td>${escapeHTML(t(item.category))}</td>

            <td>${formatDate(item.date)}</td>

            <td>
                <span class="type-badge ${
                    isIncome ? "income-badge" : "expense-badge"
                }">
                    ${t(item.type)}
                </span>
            </td>

            <td class="${
                isIncome ? "amount-income" : "amount-expense"
            }">
                ${isIncome ? "+" : "-"}${formatCurrency(item.amount)}
            </td>

            <td>
                <div class="action-buttons">

                    <button class="edit-btn"
                        data-action="edit"
                        data-id="${escapeHTML(item.id)}">
                        ${t("edit")}
                    </button>

                    <button class="delete-btn"
                        data-action="delete"
                        data-id="${escapeHTML(item.id)}">
                        ${t("delete")}
                    </button>

                </div>
            </td>
        `;

        transactionList.appendChild(row);
    });
}

// ==========================================
// CALCULATE SUMMARY
// ==========================================

function calculateSummary() {

    const totalIncome = transactions
        .filter(item => item.type === "income")
        .reduce((sum, item) => sum + item.amount, 0);

    const totalExpense = transactions
        .filter(item => item.type === "expense")
        .reduce((sum, item) => sum + item.amount, 0);

    const balance = totalIncome - totalExpense;

    totalIncomeElement.textContent = formatCurrency(totalIncome);

    totalExpenseElement.textContent = formatCurrency(totalExpense);

    balanceElement.textContent = formatCurrency(balance);
}

// ==========================================
// CATEGORY SUMMARY
// ==========================================

function displayCategorySummary() {

    const expenses = transactions.filter(
        item => item.type === "expense"
    );

    const totals = expenses.reduce((result, item) => {

        result[item.category] =
            (result[item.category] || 0) + item.amount;

        return result;

    }, {});

    const total = expenses.reduce(
        (sum, item) => sum + item.amount, 0
    );

    categorySummary.innerHTML = "";

    if (total === 0) {

        categorySummary.innerHTML =
            `<p class="muted">${t("noExpense")}</p>`;

        return;
    }

    Object.entries(totals).forEach(([category, amount]) => {

        const percentage = (amount / total) * 100;

        const card = document.createElement("div");

        card.className = "category-item";

        card.innerHTML = `
            <strong>${escapeHTML(t(category))}</strong>

            <span>${formatCurrency(amount)}</span>

            <small>${percentage.toFixed(1)}%</small>

            <div class="category-track">
                <div class="category-fill"
                    style="width:${percentage}%">
                </div>
            </div>
        `;

        categorySummary.appendChild(card);
    });
}

// ==========================================
// DARK / LIGHT MODE
// ==========================================

function loadTheme() {

    const saved = localStorage.getItem(THEME_KEY);

    document.body.classList.toggle("dark", saved === "dark");

    updateThemeButton();
}

function toggleTheme() {

    document.body.classList.toggle("dark");

    const theme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem(THEME_KEY, theme);

    updateThemeButton();
}

// ==========================================
// CSV EXPORT
// ==========================================

function exportCSV() {

    if (transactions.length === 0) {

        alert(t("noExport"));
        return;
    }

    const headers = [
        t("description"),
        t("amount"),
        t("type"),
        t("category"),
        t("date")
    ];

    const rows = transactions.map(item => [
        item.description,
        item.amount,
        t(item.type),
        t(item.category),
        item.date
    ]);

    const csv = [headers, ...rows]
        .map(row =>
            row.map(value =>
                `"${String(value).replace(/"/g, '""')}"`
            ).join(",")
        )
        .join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "finance-transactions.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

// ==========================================
// UPDATE APPLICATION
// ==========================================

function updateApplication() {

    calculateSummary();
    displayTransactions();
    displayCategorySummary();
}

// ==========================================
// EVENT LISTENERS
// ==========================================

form.addEventListener("submit", event => {

    if (editingId) {
        updateTransaction(event);
    } else {
        addTransaction(event);
    }
});

cancelEdit.addEventListener("click", resetForm);

searchInput.addEventListener("input", displayTransactions);

filterType.addEventListener("change", displayTransactions);

filterCategory.addEventListener("change", displayTransactions);

languageSelect.addEventListener("change", event => {
    changeLanguage(event.target.value);
});

themeToggle.addEventListener("click", toggleTheme);

exportBtn.addEventListener("click", exportCSV);

transactionList.addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = button.dataset.id;

    if (button.dataset.action === "edit") {
        editTransaction(id);
    }

    if (button.dataset.action === "delete") {
        deleteTransaction(id);
    }
});

// ==========================================
// START APPLICATION
// ==========================================

function initializeApp() {

    loadTransactions();
    loadTheme();

    const today = new Date();

    $("todayDate").textContent = today.toLocaleDateString(
        currentLanguage === "ta" ? "ta-IN" : "en-IN",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

    dateInput.value = getLocalDate();

    changeLanguage(currentLanguage);
}

initializeApp();
