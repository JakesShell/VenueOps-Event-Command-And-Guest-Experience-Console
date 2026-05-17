
const worldCurrencies = [
    { code: "AED", symbol: "د.إ", name: "United Arab Emirates Dirham", countries: "United Arab Emirates UAE Dubai Abu Dhabi" },
    { code: "AFN", symbol: "؋", name: "Afghan Afghani", countries: "Afghanistan" },
    { code: "ALL", symbol: "L", name: "Albanian Lek", countries: "Albania" },
    { code: "AMD", symbol: "֏", name: "Armenian Dram", countries: "Armenia" },
    { code: "AOA", symbol: "Kz", name: "Angolan Kwanza", countries: "Angola" },
    { code: "ARS", symbol: "$", name: "Argentine Peso", countries: "Argentina" },
    { code: "AUD", symbol: "$", name: "Australian Dollar", countries: "Australia Christmas Island Cocos Islands Kiribati Nauru Norfolk Island Tuvalu" },
    { code: "AWG", symbol: "ƒ", name: "Aruban Florin", countries: "Aruba" },
    { code: "AZN", symbol: "₼", name: "Azerbaijani Manat", countries: "Azerbaijan" },
    { code: "BAM", symbol: "KM", name: "Bosnia And Herzegovina Convertible Mark", countries: "Bosnia Herzegovina" },
    { code: "BBD", symbol: "$", name: "Barbados Dollar", countries: "Barbados" },
    { code: "BDT", symbol: "৳", name: "Bangladeshi Taka", countries: "Bangladesh" },
    { code: "BGN", symbol: "лв", name: "Bulgarian Lev", countries: "Bulgaria" },
    { code: "BHD", symbol: ".د.ب", name: "Bahraini Dinar", countries: "Bahrain" },
    { code: "BIF", symbol: "FBu", name: "Burundian Franc", countries: "Burundi" },
    { code: "BMD", symbol: "$", name: "Bermudian Dollar", countries: "Bermuda" },
    { code: "BND", symbol: "$", name: "Brunei Dollar", countries: "Brunei Singapore" },
    { code: "BOB", symbol: "Bs.", name: "Bolivian Boliviano", countries: "Bolivia" },
    { code: "BRL", symbol: "R$", name: "Brazilian Real", countries: "Brazil" },
    { code: "BSD", symbol: "$", name: "Bahamian Dollar", countries: "Bahamas" },
    { code: "BTN", symbol: "Nu.", name: "Bhutanese Ngultrum", countries: "Bhutan" },
    { code: "BWP", symbol: "P", name: "Botswana Pula", countries: "Botswana" },
    { code: "BYN", symbol: "Br", name: "Belarusian Ruble", countries: "Belarus" },
    { code: "BZD", symbol: "$", name: "Belize Dollar", countries: "Belize" },
    { code: "CAD", symbol: "$", name: "Canadian Dollar", countries: "Canada" },
    { code: "CDF", symbol: "FC", name: "Congolese Franc", countries: "Democratic Republic Congo DRC" },
    { code: "CHF", symbol: "CHF", name: "Swiss Franc", countries: "Switzerland Liechtenstein" },
    { code: "CLP", symbol: "$", name: "Chilean Peso", countries: "Chile" },
    { code: "CNY", symbol: "¥", name: "Chinese Yuan Renminbi", countries: "China Mainland" },
    { code: "COP", symbol: "$", name: "Colombian Peso", countries: "Colombia" },
    { code: "CRC", symbol: "₡", name: "Costa Rican Colon", countries: "Costa Rica" },
    { code: "CUP", symbol: "$", name: "Cuban Peso", countries: "Cuba" },
    { code: "CVE", symbol: "$", name: "Cape Verdean Escudo", countries: "Cape Verde Cabo Verde" },
    { code: "CZK", symbol: "Kč", name: "Czech Koruna", countries: "Czech Republic Czechia" },
    { code: "DJF", symbol: "Fdj", name: "Djiboutian Franc", countries: "Djibouti" },
    { code: "DKK", symbol: "kr", name: "Danish Krone", countries: "Denmark Greenland Faroe Islands" },
    { code: "DOP", symbol: "RD$", name: "Dominican Peso", countries: "Dominican Republic" },
    { code: "DZD", symbol: "دج", name: "Algerian Dinar", countries: "Algeria" },
    { code: "EGP", symbol: "£", name: "Egyptian Pound", countries: "Egypt" },
    { code: "ERN", symbol: "Nfk", name: "Eritrean Nakfa", countries: "Eritrea" },
    { code: "ETB", symbol: "Br", name: "Ethiopian Birr", countries: "Ethiopia" },
    { code: "EUR", symbol: "€", name: "Euro", countries: "European Union Austria Belgium Croatia Cyprus Estonia Finland France Germany Greece Ireland Italy Latvia Lithuania Luxembourg Malta Netherlands Portugal Slovakia Slovenia Spain Andorra Monaco San Marino Vatican Kosovo Montenegro" },
    { code: "FJD", symbol: "$", name: "Fiji Dollar", countries: "Fiji" },
    { code: "FKP", symbol: "£", name: "Falkland Islands Pound", countries: "Falkland Islands" },
    { code: "GBP", symbol: "£", name: "Pound Sterling", countries: "United Kingdom England Scotland Wales Northern Ireland Isle of Man Jersey Guernsey" },
    { code: "GEL", symbol: "₾", name: "Georgian Lari", countries: "Georgia" },
    { code: "GHS", symbol: "₵", name: "Ghanaian Cedi", countries: "Ghana" },
    { code: "GIP", symbol: "£", name: "Gibraltar Pound", countries: "Gibraltar" },
    { code: "GMD", symbol: "D", name: "Gambian Dalasi", countries: "Gambia" },
    { code: "GNF", symbol: "FG", name: "Guinean Franc", countries: "Guinea" },
    { code: "GTQ", symbol: "Q", name: "Guatemalan Quetzal", countries: "Guatemala" },
    { code: "GYD", symbol: "$", name: "Guyanese Dollar", countries: "Guyana" },
    { code: "HKD", symbol: "$", name: "Hong Kong Dollar", countries: "Hong Kong" },
    { code: "HNL", symbol: "L", name: "Honduran Lempira", countries: "Honduras" },
    { code: "HTG", symbol: "G", name: "Haitian Gourde", countries: "Haiti" },
    { code: "HUF", symbol: "Ft", name: "Hungarian Forint", countries: "Hungary" },
    { code: "IDR", symbol: "Rp", name: "Indonesian Rupiah", countries: "Indonesia" },
    { code: "ILS", symbol: "₪", name: "Israeli New Shekel", countries: "Israel Palestine" },
    { code: "INR", symbol: "₹", name: "Indian Rupee", countries: "India Bhutan Nepal" },
    { code: "IQD", symbol: "ع.د", name: "Iraqi Dinar", countries: "Iraq" },
    { code: "IRR", symbol: "﷼", name: "Iranian Rial", countries: "Iran" },
    { code: "ISK", symbol: "kr", name: "Icelandic Krona", countries: "Iceland" },
    { code: "JMD", symbol: "$", name: "Jamaican Dollar", countries: "Jamaica" },
    { code: "JOD", symbol: "د.ا", name: "Jordanian Dinar", countries: "Jordan" },
    { code: "JPY", symbol: "¥", name: "Japanese Yen", countries: "Japan" },
    { code: "KES", symbol: "KSh", name: "Kenyan Shilling", countries: "Kenya" },
    { code: "KGS", symbol: "с", name: "Kyrgyzstani Som", countries: "Kyrgyzstan" },
    { code: "KHR", symbol: "៛", name: "Cambodian Riel", countries: "Cambodia Khmer" },
    { code: "KMF", symbol: "CF", name: "Comorian Franc", countries: "Comoros" },
    { code: "KRW", symbol: "₩", name: "South Korean Won", countries: "South Korea Korea" },
    { code: "KWD", symbol: "د.ك", name: "Kuwaiti Dinar", countries: "Kuwait" },
    { code: "KYD", symbol: "$", name: "Cayman Islands Dollar", countries: "Cayman Islands" },
    { code: "KZT", symbol: "₸", name: "Kazakhstani Tenge", countries: "Kazakhstan" },
    { code: "LAK", symbol: "₭", name: "Lao Kip", countries: "Laos Lao" },
    { code: "LBP", symbol: "ل.ل", name: "Lebanese Pound", countries: "Lebanon" },
    { code: "LKR", symbol: "Rs", name: "Sri Lankan Rupee", countries: "Sri Lanka" },
    { code: "LRD", symbol: "$", name: "Liberian Dollar", countries: "Liberia" },
    { code: "LSL", symbol: "L", name: "Lesotho Loti", countries: "Lesotho" },
    { code: "LYD", symbol: "ل.د", name: "Libyan Dinar", countries: "Libya" },
    { code: "MAD", symbol: "د.م.", name: "Moroccan Dirham", countries: "Morocco Western Sahara" },
    { code: "MDL", symbol: "L", name: "Moldovan Leu", countries: "Moldova" },
    { code: "MGA", symbol: "Ar", name: "Malagasy Ariary", countries: "Madagascar" },
    { code: "MKD", symbol: "ден", name: "Macedonian Denar", countries: "North Macedonia Macedonia" },
    { code: "MMK", symbol: "K", name: "Myanmar Kyat", countries: "Myanmar Burma" },
    { code: "MNT", symbol: "₮", name: "Mongolian Tögrög", countries: "Mongolia" },
    { code: "MOP", symbol: "P", name: "Macanese Pataca", countries: "Macau Macao" },
    { code: "MRU", symbol: "UM", name: "Mauritanian Ouguiya", countries: "Mauritania" },
    { code: "MUR", symbol: "₨", name: "Mauritian Rupee", countries: "Mauritius" },
    { code: "MVR", symbol: "Rf", name: "Maldivian Rufiyaa", countries: "Maldives" },
    { code: "MWK", symbol: "MK", name: "Malawian Kwacha", countries: "Malawi" },
    { code: "MXN", symbol: "$", name: "Mexican Peso", countries: "Mexico" },
    { code: "MYR", symbol: "RM", name: "Malaysian Ringgit", countries: "Malaysia" },
    { code: "MZN", symbol: "MT", name: "Mozambican Metical", countries: "Mozambique" },
    { code: "NAD", symbol: "$", name: "Namibian Dollar", countries: "Namibia" },
    { code: "NGN", symbol: "₦", name: "Nigerian Naira", countries: "Nigeria" },
    { code: "NIO", symbol: "C$", name: "Nicaraguan Córdoba", countries: "Nicaragua" },
    { code: "NOK", symbol: "kr", name: "Norwegian Krone", countries: "Norway Svalbard Jan Mayen Bouvet" },
    { code: "NPR", symbol: "₨", name: "Nepalese Rupee", countries: "Nepal" },
    { code: "NZD", symbol: "$", name: "New Zealand Dollar", countries: "New Zealand Cook Islands Niue Pitcairn Tokelau" },
    { code: "OMR", symbol: "ر.ع.", name: "Omani Rial", countries: "Oman" },
    { code: "PAB", symbol: "B/.", name: "Panamanian Balboa", countries: "Panama" },
    { code: "PEN", symbol: "S/", name: "Peruvian Sol", countries: "Peru" },
    { code: "PGK", symbol: "K", name: "Papua New Guinean Kina", countries: "Papua New Guinea" },
    { code: "PHP", symbol: "₱", name: "Philippine Peso", countries: "Philippines" },
    { code: "PKR", symbol: "₨", name: "Pakistani Rupee", countries: "Pakistan" },
    { code: "PLN", symbol: "zł", name: "Polish Złoty", countries: "Poland" },
    { code: "PYG", symbol: "₲", name: "Paraguayan Guaraní", countries: "Paraguay" },
    { code: "QAR", symbol: "ر.ق", name: "Qatari Riyal", countries: "Qatar" },
    { code: "RON", symbol: "lei", name: "Romanian Leu", countries: "Romania" },
    { code: "RSD", symbol: "дин", name: "Serbian Dinar", countries: "Serbia" },
    { code: "RUB", symbol: "₽", name: "Russian Ruble", countries: "Russia" },
    { code: "RWF", symbol: "FRw", name: "Rwandan Franc", countries: "Rwanda" },
    { code: "SAR", symbol: "﷼", name: "Saudi Riyal", countries: "Saudi Arabia" },
    { code: "SBD", symbol: "$", name: "Solomon Islands Dollar", countries: "Solomon Islands" },
    { code: "SCR", symbol: "₨", name: "Seychelles Rupee", countries: "Seychelles" },
    { code: "SDG", symbol: "ج.س.", name: "Sudanese Pound", countries: "Sudan" },
    { code: "SEK", symbol: "kr", name: "Swedish Krona", countries: "Sweden" },
    { code: "SGD", symbol: "$", name: "Singapore Dollar", countries: "Singapore Brunei" },
    { code: "SHP", symbol: "£", name: "Saint Helena Pound", countries: "Saint Helena Ascension Tristan da Cunha" },
    { code: "SLE", symbol: "Le", name: "Sierra Leonean Leone", countries: "Sierra Leone" },
    { code: "SOS", symbol: "Sh", name: "Somali Shilling", countries: "Somalia" },
    { code: "SRD", symbol: "$", name: "Surinamese Dollar", countries: "Suriname" },
    { code: "SSP", symbol: "£", name: "South Sudanese Pound", countries: "South Sudan" },
    { code: "STN", symbol: "Db", name: "São Tomé And Príncipe Dobra", countries: "Sao Tome Principe São Tomé Príncipe" },
    { code: "SYP", symbol: "£", name: "Syrian Pound", countries: "Syria" },
    { code: "SZL", symbol: "L", name: "Eswatini Lilangeni", countries: "Eswatini Swaziland" },
    { code: "THB", symbol: "฿", name: "Thai Baht", countries: "Thailand" },
    { code: "TJS", symbol: "ЅМ", name: "Tajikistani Somoni", countries: "Tajikistan" },
    { code: "TMT", symbol: "m", name: "Turkmenistani Manat", countries: "Turkmenistan" },
    { code: "TND", symbol: "د.ت", name: "Tunisian Dinar", countries: "Tunisia" },
    { code: "TOP", symbol: "T$", name: "Tongan Paʻanga", countries: "Tonga" },
    { code: "TRY", symbol: "₺", name: "Turkish Lira", countries: "Turkey Türkiye" },
    { code: "TTD", symbol: "$", name: "Trinidad And Tobago Dollar", countries: "Trinidad Tobago" },
    { code: "TWD", symbol: "NT$", name: "New Taiwan Dollar", countries: "Taiwan" },
    { code: "TZS", symbol: "TSh", name: "Tanzanian Shilling", countries: "Tanzania" },
    { code: "UAH", symbol: "₴", name: "Ukrainian Hryvnia", countries: "Ukraine" },
    { code: "UGX", symbol: "USh", name: "Ugandan Shilling", countries: "Uganda" },
    { code: "USD", symbol: "$", name: "United States Dollar", countries: "United States USA America Ecuador El Salvador Panama Puerto Rico Guam American Samoa British Virgin Islands Turks Caicos Timor Leste" },
    { code: "UYU", symbol: "$", name: "Uruguayan Peso", countries: "Uruguay" },
    { code: "UZS", symbol: "so'm", name: "Uzbekistani Som", countries: "Uzbekistan" },
    { code: "VES", symbol: "Bs.", name: "Venezuelan Bolívar", countries: "Venezuela" },
    { code: "VND", symbol: "₫", name: "Vietnamese Đồng", countries: "Vietnam Viet Nam" },
    { code: "VUV", symbol: "VT", name: "Vanuatu Vatu", countries: "Vanuatu" },
    { code: "WST", symbol: "T", name: "Samoan Tala", countries: "Samoa" },
    { code: "XAF", symbol: "FCFA", name: "Central African CFA Franc", countries: "Cameroon Central African Republic Chad Congo Equatorial Guinea Gabon" },
    { code: "XCD", symbol: "$", name: "East Caribbean Dollar", countries: "Anguilla Antigua Barbuda Dominica Grenada Montserrat Saint Kitts Nevis Saint Lucia Saint Vincent Grenadines" },
    { code: "XOF", symbol: "CFA", name: "West African CFA Franc", countries: "Benin Burkina Faso Guinea-Bissau Ivory Coast Côte d'Ivoire Mali Niger Senegal Togo" },
    { code: "XPF", symbol: "₣", name: "CFP Franc", countries: "French Polynesia New Caledonia Wallis Futuna" },
    { code: "YER", symbol: "﷼", name: "Yemeni Rial", countries: "Yemen" },
    { code: "ZAR", symbol: "R", name: "South African Rand", countries: "South Africa Lesotho Namibia Eswatini" },
    { code: "ZMW", symbol: "ZK", name: "Zambian Kwacha", countries: "Zambia" },
    { code: "ZWG", symbol: "ZiG", name: "Zimbabwe Gold", countries: "Zimbabwe" }
];


const demoState = {
    eventDetails: {
        name: "Founder Networking Evening",
        venue: "Riverside Atrium",
        date: "Thursday",
        time: "18:00 to 21:30",
        guests: "128",
        currencyCode: "USD",
        budgetMajor: "4800",
        budgetCents: "00",
        budget: "USD $4,800.00",
        staff: "9/10",
        mainAction: "Confirm catering arrival window."
    },
    liveMode: false,
    readiness: 86,
    issues: [
        {
            title: "Catering Arrival Window",
            detail: "Vendor has confirmed menu but not final setup time.",
            owner: "Vendor Lead",
            severity: "medium",
        },
        {
            title: "Registration Backup Tablet",
            detail: "Second check-in device needs charging before doors open.",
            owner: "Registration",
            severity: "medium",
        },
        {
            title: "Speaker Mic Test",
            detail: "AV team must complete final test 30 minutes before welcome.",
            owner: "AV Support",
            severity: "low",
        },
    ],
    timeline: [
        { time: "16:30", title: "Venue Access", detail: "Operations team arrives and checks room layout.", status: "Ready" },
        { time: "17:00", title: "Vendor Setup", detail: "Catering, signage, and welcome table setup.", status: "Check" },
        { time: "17:30", title: "Staff Briefing", detail: "Confirm roles, emergency exits, and guest flow.", status: "Ready" },
        { time: "18:00", title: "Guest Arrival", detail: "Registration opens with host greeting at entrance.", status: "Live" },
        { time: "18:45", title: "Welcome Notes", detail: "Short opening welcome and sponsor acknowledgement.", status: "Ready" },
        { time: "21:15", title: "Close-Out", detail: "Collect feedback, vendor sign-off, and follow-up list.", status: "Pending" },
    ],
    flow: [
        { step: "Arrival", detail: "Guests enter through the main atrium entrance." },
        { step: "Registration", detail: "Name check, badge pickup, and welcome note." },
        { step: "Welcome Table", detail: "Guests receive program card and networking prompt." },
        { step: "Networking", detail: "Open room movement with host-guided introductions." },
        { step: "Speaker Moment", detail: "Short remarks without freezing the full room flow." },
        { step: "Close-Out", detail: "Feedback QR, follow-up list, and vendor breakdown." },
    ],
    team: [
        { role: "Event Lead", person: "Maya Chen", task: "Own final run sheet and live decisions.", load: "Balanced" },
        { role: "Registration", person: "Alex Ramos", task: "Check-in desk, badge backup, guest questions.", load: "High" },
        { role: "Catering", person: "Nia Kapoor", task: "Vendor arrival, refresh table, dietary notes.", load: "Medium" },
        { role: "AV Support", person: "Jonas Bell", task: "Mic check, speaker timing, music volume.", load: "Medium" },
        { role: "Host", person: "Priya Solanki", task: "Guest welcome and networking introductions.", load: "Balanced" },
        { role: "Sponsor Care", person: "Leo Andrade", task: "Sponsor greeting, signage, thank-you notes.", load: "Low" },
        { role: "Room Flow", person: "Claire Bennett", task: "Watch bottlenecks and seating movement.", load: "Medium" },
        { role: "Close-Out", person: "Owen Hart", task: "Pack-down checklist and vendor sign-off.", load: "Balanced" },
    ],
};

const blankState = {
    eventDetails: {
        name: "Untitled Event",
        venue: "Venue not set",
        date: "Date not set",
        time: "Time not set",
        guests: "0",
        currencyCode: "USD",
        budgetMajor: "0",
        budgetCents: "00",
        budget: "USD $0.00",
        staff: "0/0",
        mainAction: "Add the first event action."
    },
    liveMode: false,
    readiness: 0,
    issues: [],
    timeline: [],
    flow: [],
    team: [],
};

const eventState = JSON.parse(JSON.stringify(demoState));
const storageKey = "venueops-event-data-v2";

const views = document.querySelectorAll(".view-panel");
const navButtons = document.querySelectorAll(".nav-button");
const toast = document.getElementById("toast");

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

function setView(viewName) {
    views.forEach((view) => {
        view.classList.toggle("active", view.id === `view-${viewName}`);
    });

    navButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.view === viewName);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateReadiness(value) {
    eventState.readiness = Math.min(100, Math.max(0, Number(value) || 0));

    const readinessScore = document.getElementById("readinessScore");
    const briefReadiness = document.getElementById("briefReadiness");
    const scoreRing = document.querySelector(".score-ring");

    if (readinessScore) readinessScore.textContent = `${eventState.readiness}%`;
    if (briefReadiness) briefReadiness.textContent = `${eventState.readiness}%`;

    if (scoreRing) {
        scoreRing.style.background = `
            radial-gradient(circle at center, var(--paper) 0 52%, transparent 53%),
            conic-gradient(var(--champagne) 0 ${eventState.readiness}%, rgba(39,35,31,.1) 0)
        `;
    }
}

function saveEventData() {
    localStorage.setItem(storageKey, JSON.stringify(eventState));
}

function loadEventData() {
    const savedV2 = localStorage.getItem(storageKey);
    const savedV1 = localStorage.getItem("venueops-event-data-v1");
    const saved = savedV2 || savedV1;

    if (!saved) return;

    try {
        const parsed = JSON.parse(saved);

        if (parsed.eventDetails) eventState.eventDetails = { ...eventState.eventDetails, ...parsed.eventDetails };
        if (typeof parsed.readiness === "number") eventState.readiness = parsed.readiness;
        if (Array.isArray(parsed.issues)) eventState.issues = parsed.issues;
        if (Array.isArray(parsed.timeline)) eventState.timeline = parsed.timeline;
        if (Array.isArray(parsed.flow)) eventState.flow = parsed.flow;
        if (Array.isArray(parsed.team)) eventState.team = parsed.team;
    } catch {
        localStorage.removeItem(storageKey);
    }
}

function renderTimeline() {
    const timelineList = document.getElementById("timelineList");
    if (!timelineList) return;

    timelineList.innerHTML = eventState.timeline
        .map((item) => `
            <div class="timeline-item">
                <time>${item.time}</time>
                <div>
                    <strong>${item.title}</strong>
                    <span>${item.detail}</span>
                </div>
                <em class="status-pill">${item.status}</em>
            </div>
        `)
        .join("");
}

function renderIssues() {
    const issueList = document.getElementById("issueList");
    if (!issueList) return;

    issueList.innerHTML = eventState.issues
        .map((item) => `
            <div class="issue-item ${item.severity === "low" ? "low" : ""}">
                <strong>${item.title}</strong>
                <span>${item.detail}</span>
                <em class="status-pill">${item.owner}</em>
            </div>
        `)
        .join("");

    const openIssues = document.getElementById("openIssues");
    if (openIssues) openIssues.textContent = eventState.issues.length;
}

function renderFlow() {
    const flowMap = document.getElementById("flowMap");
    if (!flowMap) return;

    flowMap.innerHTML = eventState.flow
        .map((item, index) => `
            <article class="flow-step">
                <b>${index + 1}</b>
                <strong>${item.step}</strong>
                <span>${item.detail}</span>
            </article>
        `)
        .join("");
}

function renderTeam() {
    const teamGrid = document.getElementById("teamGrid");
    if (!teamGrid) return;

    teamGrid.innerHTML = eventState.team
        .map((member) => `
            <article class="team-card">
                <strong>${member.role}</strong>
                <span>${member.person}</span>
                <p class="muted">${member.task}</p>
                <small>${member.load} Load</small>
            </article>
        `)
        .join("");
}


function getCurrencyByCode(code) {
    return worldCurrencies.find((currency) => currency.code === code) || worldCurrencies.find((currency) => currency.code === "USD");
}

function getCurrencyFromSearch(value) {
    if (!value) return null;

    const normalized = value.toLowerCase();

    return worldCurrencies.find((currency) =>
        value.includes(`(${currency.code})`) ||
        currency.code.toLowerCase() === normalized ||
        currency.name.toLowerCase() === normalized ||
        currency.countries.toLowerCase().includes(normalized)
    );
}

function formatMajorAmount(value) {
    const numberValue = Number(String(value || "0").replace(/[^\d]/g, "") || "0");
    return numberValue.toLocaleString("en-US");
}

function normalizeCents(value) {
    const digits = String(value ?? "00").replace(/[^\d]/g, "").slice(0, 2);
    return digits.padStart(2, "0");
}

function formatBudget(details = eventState.eventDetails) {
    const currency = getCurrencyByCode(details.currencyCode || "USD");
    const major = formatMajorAmount(details.budgetMajor || "0");
    const cents = normalizeCents(details.budgetCents || "00");

    return `${currency.code} ${currency.symbol}${major}.${cents}`;
}

function renderCurrencyOptions() {
    const datalist = document.getElementById("currencyOptions");
    if (!datalist) return;

    datalist.innerHTML = worldCurrencies
        .map((currency) => `<option value="${currency.countries.split(" ")[0]} · ${currency.name} (${currency.code})"></option>`)
        .join("");
}

function renderCurrencyControl() {
    const details = eventState.eventDetails;
    const currency = getCurrencyByCode(details.currencyCode || "USD");

    const symbol = document.getElementById("selectedCurrencySymbol");
    const code = document.getElementById("selectedCurrencyCode");
    const name = document.getElementById("selectedCurrencyName");
    const search = document.getElementById("setupCurrencySearch");

    if (symbol) symbol.textContent = currency.symbol;
    if (code) code.textContent = currency.code;
    if (name) name.textContent = currency.name;
    if (search) search.value = `${currency.countries.split(" ")[0]} · ${currency.name} (${currency.code})`;
}

function setupCurrencyListeners() {
    const search = document.getElementById("setupCurrencySearch");
    const major = document.getElementById("setupBudgetMajor");
    const cents = document.getElementById("setupBudgetCents");

    if (search && !search.dataset.bound) {
        search.dataset.bound = "true";
        search.addEventListener("change", () => {
            const selected = getCurrencyFromSearch(search.value);

            if (!selected) {
                renderCurrencyControl();
                showToast("Choose a currency from the list.");
                return;
            }

            eventState.eventDetails.currencyCode = selected.code;
            eventState.eventDetails.budget = formatBudget();
            renderCurrencyControl();
            renderEventDetails();
            saveEventData();
        });
    }

    if (major && !major.dataset.bound) {
        major.dataset.bound = "true";
        major.addEventListener("input", () => {
            eventState.eventDetails.budgetMajor = major.value || "0";
            eventState.eventDetails.budget = formatBudget();
            renderEventDetails();
        });
    }

    if (cents && !cents.dataset.bound) {
        cents.dataset.bound = "true";
        cents.addEventListener("blur", () => {
            cents.value = normalizeCents(cents.value);
            eventState.eventDetails.budgetCents = cents.value;
            eventState.eventDetails.budget = formatBudget();
            renderEventDetails();
        });

        cents.addEventListener("input", () => {
            cents.value = String(cents.value).replace(/[^\d]/g, "").slice(0, 2);
            eventState.eventDetails.budgetCents = normalizeCents(cents.value);
            eventState.eventDetails.budget = formatBudget();
            renderEventDetails();
        });
    }
}


function renderEventDetails() {
    const details = eventState.eventDetails;

    const currentEventTitle = document.querySelector(".readiness-panel h2");
    const currentEventMeta = document.querySelector(".readiness-panel .muted");

    if (currentEventTitle) currentEventTitle.textContent = details.name;
    if (currentEventMeta) {
        const startTime = details.time.includes(" to ") ? details.time.split(" to ")[0] : details.time;
        currentEventMeta.textContent = `${details.date} · ${startTime} · ${details.venue}`;
    }

    const guestCount = document.getElementById("guestCount");
    const budgetUsed = document.getElementById("budgetUsed");
    const staffReady = document.getElementById("staffReady");

    if (guestCount) guestCount.textContent = details.guests;
    if (budgetUsed) budgetUsed.textContent = details.budget;
    if (staffReady) staffReady.textContent = details.staff;

    document.querySelectorAll(".cta-card h3").forEach((heading) => {
        heading.textContent = details.mainAction;
    });

    const briefPairs = document.querySelectorAll(".brief-list dd");
    if (briefPairs.length >= 5) {
        briefPairs[0].textContent = details.name;
        briefPairs[1].textContent = details.venue;
        briefPairs[2].textContent = details.time;
        briefPairs[3].textContent = `${details.guests} expected`;
        briefPairs[4].textContent = `${eventState.readiness}%`;
    }

    fillSetupFields();
}

function fillSetupFields() {
    const details = eventState.eventDetails;

    setValue("setupEventName", details.name);
    setValue("setupVenue", details.venue);
    setValue("setupDate", details.date);
    setValue("setupTime", details.time);
    setValue("setupGuests", details.guests);
    setValue("setupBudgetMajor", details.budgetMajor || "0");
    setValue("setupBudgetCents", normalizeCents(details.budgetCents || "00"));
    renderCurrencyOptions();
    renderCurrencyControl();
    setupCurrencyListeners();
    setValue("setupStaff", details.staff);
    setValue("setupReadiness", eventState.readiness);
    setValue("setupAction", details.mainAction);

    setValue(
        "setupTimeline",
        eventState.timeline.map((item) => `${item.time} | ${item.title} | ${item.detail} | ${item.status}`).join("\n")
    );

    setValue(
        "setupIssues",
        eventState.issues.map((item) => `${item.title} | ${item.detail} | ${item.owner} | ${item.severity}`).join("\n")
    );

    setValue(
        "setupFlow",
        eventState.flow.map((item) => `${item.step} | ${item.detail}`).join("\n")
    );

    setValue(
        "setupTeam",
        eventState.team.map((item) => `${item.role} | ${item.person} | ${item.task} | ${item.load}`).join("\n")
    );
}

function setValue(id, value) {
    const element = document.getElementById(id);
    if (element) element.value = value;
}

function getValue(id, fallback = "") {
    const element = document.getElementById(id);
    return element ? element.value.trim() : fallback;
}

function parseTimeline(text) {
    return text.split("\n")
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => {
            const [time = "", title = "", detail = "", status = "Pending"] = line.split("|").map(part => part.trim());
            return { time, title, detail, status };
        })
        .filter(item => item.time && item.title);
}

function parseIssues(text) {
    return text.split("\n")
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => {
            const [title = "", detail = "", owner = "Unassigned", severity = "medium"] = line.split("|").map(part => part.trim());
            return { title, detail, owner, severity: severity.toLowerCase() };
        })
        .filter(item => item.title);
}

function parseFlow(text) {
    return text.split("\n")
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => {
            const [step = "", detail = ""] = line.split("|").map(part => part.trim());
            return { step, detail };
        })
        .filter(item => item.step);
}

function parseTeam(text) {
    return text.split("\n")
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => {
            const [role = "", person = "", task = "", load = "Balanced"] = line.split("|").map(part => part.trim());
            return { role, person, task, load };
        })
        .filter(item => item.role);
}

function renderAll() {
    renderCurrencyOptions();
    setupCurrencyListeners();
    renderTimeline();
    renderIssues();
    renderFlow();
    renderTeam();
    updateReadiness(eventState.readiness);
    renderEventDetails();
}

function handleSetupSubmit(event) {
    event.preventDefault();

    eventState.eventDetails = {
        name: getValue("setupEventName", "Untitled Event") || "Untitled Event",
        venue: getValue("setupVenue", "Venue not set") || "Venue not set",
        date: getValue("setupDate", "Date not set") || "Date not set",
        time: getValue("setupTime", "Time not set") || "Time not set",
        guests: getValue("setupGuests", "0") || "0",
        currencyCode: eventState.eventDetails.currencyCode || "USD",
        budgetMajor: getValue("setupBudgetMajor", "0") || "0",
        budgetCents: normalizeCents(getValue("setupBudgetCents", "00")),
        budget: formatBudget({
            currencyCode: eventState.eventDetails.currencyCode || "USD",
            budgetMajor: getValue("setupBudgetMajor", "0") || "0",
            budgetCents: normalizeCents(getValue("setupBudgetCents", "00"))
        }),
        staff: getValue("setupStaff", "0/0") || "0/0",
        mainAction: getValue("setupAction", "Confirm final event readiness.") || "Confirm final event readiness."
    };

    const timeline = parseTimeline(getValue("setupTimeline"));
    const issues = parseIssues(getValue("setupIssues"));
    const flow = parseFlow(getValue("setupFlow"));
    const team = parseTeam(getValue("setupTeam"));

    if (timeline.length) eventState.timeline = timeline;
    if (issues.length || getValue("setupIssues") === "") eventState.issues = issues;
    if (flow.length) eventState.flow = flow;
    if (team.length) eventState.team = team;

    updateReadiness(Number(getValue("setupReadiness", eventState.readiness)));

    saveEventData();
    renderAll();
    showToast("All event data saved. Dashboard updated.");
    setView("command");
}

function resetDemoData() {
    localStorage.removeItem(storageKey);
    localStorage.removeItem("venueops-event-data-v1");

    const freshDemo = JSON.parse(JSON.stringify(demoState));
    Object.keys(eventState).forEach((key) => delete eventState[key]);
    Object.assign(eventState, freshDemo);

    renderAll();
    setView("command");
    showToast("Demo data restored.");
}

function startBlankEvent() {
    const freshBlank = JSON.parse(JSON.stringify(blankState));

    Object.keys(eventState).forEach((key) => delete eventState[key]);
    Object.assign(eventState, freshBlank);

    saveEventData();
    renderAll();
    setView("setup");
    showToast("Blank event started. Add your real event details.");
}

function resolveCatering() {
    eventState.issues = eventState.issues.filter((issue) => issue.title !== "Catering Arrival Window");
    eventState.timeline = eventState.timeline.map((item) =>
        item.title === "Vendor Setup" ? { ...item, status: "Ready" } : item
    );

    updateReadiness(eventState.readiness + 4);
    saveEventData();
    renderAll();
    showToast("Catering setup confirmed. Readiness improved.");
}

function optimizeFlow() {
    updateReadiness(eventState.readiness + 2);
    saveEventData();
    showToast("Guest flow check complete. Arrival bottleneck risk reduced.");
}

function assignPriorityOwner() {
    showToast("Priority owner assigned. Team handoff is clearer.");
}

function exportBrief() {
    const details = eventState.eventDetails;

    const brief = [
        "VenueOps Event Brief",
        "",
        `Event: ${details.name}`,
        `Venue: ${details.venue}`,
        `Date: ${details.date}`,
        `Time: ${details.time}`,
        `Guests: ${details.guests}`,
        `Budget: ${formatBudget(details)}`,
        `Readiness: ${eventState.readiness}%`,
        `Open Issues: ${eventState.issues.length}`,
        "",
        "Timeline:",
        ...eventState.timeline.map((item) => `- ${item.time}: ${item.title} | ${item.detail} | ${item.status}`),
        "",
        "Priority Issues:",
        ...eventState.issues.map((issue) => `- ${issue.title}: ${issue.detail} | Owner: ${issue.owner} | Severity: ${issue.severity}`),
        "",
        "Guest Flow:",
        ...eventState.flow.map((item, index) => `- ${index + 1}. ${item.step}: ${item.detail}`),
        "",
        "Team Assignments:",
        ...eventState.team.map((member) => `- ${member.role}: ${member.person} | ${member.task} | ${member.load}`),
    ].join("\n");

    downloadTextFile("venueops-event-brief.txt", brief, "text/plain");
    showToast("Event brief exported.");
}

function downloadEventJson() {
    downloadTextFile(
        "venueops-event-data.json",
        JSON.stringify(eventState, null, 2),
        "application/json"
    );

    showToast("Event JSON downloaded.");
}

function loadJsonFromPaste() {
    const pasted = getValue("setupImportJson");

    if (!pasted) {
        showToast("Paste JSON first.");
        return;
    }

    try {
        const parsed = JSON.parse(pasted);

        if (parsed.eventDetails) eventState.eventDetails = { ...eventState.eventDetails, ...parsed.eventDetails };
        if (typeof parsed.readiness === "number") eventState.readiness = parsed.readiness;
        if (Array.isArray(parsed.issues)) eventState.issues = parsed.issues;
        if (Array.isArray(parsed.timeline)) eventState.timeline = parsed.timeline;
        if (Array.isArray(parsed.flow)) eventState.flow = parsed.flow;
        if (Array.isArray(parsed.team)) eventState.team = parsed.team;

        saveEventData();
        renderAll();
        showToast("Pasted JSON loaded successfully.");
        setView("command");
    } catch {
        showToast("That JSON could not be read.");
    }
}

function downloadTextFile(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

function copyBrief() {
    const details = eventState.eventDetails;
    const text = `${details.name} is ${eventState.readiness}% ready with ${eventState.issues.length} open issues. Main focus: ${details.mainAction}`;

    navigator.clipboard
        .writeText(text)
        .then(() => showToast("Brief copied to clipboard."))
        .catch(() => showToast("Could not copy brief in this browser."));
}

function startLiveMode() {
    eventState.liveMode = !eventState.liveMode;

    const label = eventState.liveMode ? "Live Mode Active" : "Start Live Mode";

    document.getElementById("liveModeButton").textContent = label;
    document.getElementById("finalLiveButton").textContent = label;

    if (eventState.liveMode) updateReadiness(eventState.readiness + 3);

    saveEventData();
    renderAll();
    showToast(eventState.liveMode ? "Live mode started. Event team is now in operations mode." : "Live mode paused.");
}

navButtons.forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
});

document.addEventListener("click", (event) => {
    const actionElement = event.target.closest("[data-action]");

    if (!actionElement) return;

    const action = actionElement.dataset.action;

    if (action === "resolve-catering") resolveCatering();
    if (action === "optimize-flow") optimizeFlow();
    if (action === "assign-priority") assignPriorityOwner();
});

document.getElementById("confirmRunSheetButton").addEventListener("click", () => {
    updateReadiness(eventState.readiness + 2);
    saveEventData();
    renderAll();
    showToast("Run sheet confirmed. Team can move toward live mode.");
});

document.getElementById("exportBriefButton").addEventListener("click", exportBrief);
document.getElementById("finalExportButton").addEventListener("click", exportBrief);
document.getElementById("copyBriefButton").addEventListener("click", copyBrief);
document.getElementById("liveModeButton").addEventListener("click", startLiveMode);
document.getElementById("finalLiveButton").addEventListener("click", startLiveMode);

const setupForm = document.getElementById("eventSetupForm");
if (setupForm) setupForm.addEventListener("submit", handleSetupSubmit);

const startBlankButton = document.getElementById("startBlankButton");
if (startBlankButton) startBlankButton.addEventListener("click", startBlankEvent);

const resetDemoButton = document.getElementById("resetDemoButton");
if (resetDemoButton) resetDemoButton.addEventListener("click", resetDemoData);

const downloadDataButton = document.getElementById("downloadDataButton");
if (downloadDataButton) downloadDataButton.addEventListener("click", downloadEventJson);

const loadJsonButton = document.getElementById("loadJsonButton");
if (loadJsonButton) loadJsonButton.addEventListener("click", loadJsonFromPaste);


/* =========================================================
   EMPTY STATE + BETTER TAB SCROLL POLISH
   Keeps blank events clear and prevents sticky nav overlap.
   ========================================================= */


setView = function patchedSetView(viewName) {
    views.forEach((view) => {
        view.classList.toggle("active", view.id === `view-${viewName}`);
    });

    navButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.view === viewName);
    });

    const selectedView = document.getElementById(`view-${viewName}`);

    if (selectedView) {
        window.setTimeout(() => {
            const topbar = document.querySelector(".topbar");
            const offset = topbar ? topbar.offsetHeight + 54 : 150;
            const targetTop = selectedView.getBoundingClientRect().top + window.scrollY - offset;

            window.scrollTo({
                top: Math.max(0, targetTop),
                behavior: "smooth"
            });
        }, 60);
    }
};


renderTimeline = function patchedRenderTimeline() {
    const timelineList = document.getElementById("timelineList");
    if (!timelineList) return;

    if (!eventState.timeline.length) {
        timelineList.innerHTML = `
            <div class="empty-state">
                <strong>No timeline added yet.</strong>
                <span>Go to Setup and add rows like: 17:00 | Vendor Setup | Catering arrives | Pending</span>
            </div>
        `;
        return;
    }

    timelineList.innerHTML = eventState.timeline
        .map((item) => `
            <div class="timeline-item">
                <time>${item.time}</time>
                <div>
                    <strong>${item.title}</strong>
                    <span>${item.detail}</span>
                </div>
                <em class="status-pill">${item.status}</em>
            </div>
        `)
        .join("");
};

renderIssues = function patchedRenderIssues() {
    const issueList = document.getElementById("issueList");
    if (!issueList) return;

    const openIssues = document.getElementById("openIssues");
    if (openIssues) openIssues.textContent = eventState.issues.length;

    if (!eventState.issues.length) {
        issueList.innerHTML = `
            <div class="empty-state">
                <strong>No open issues yet.</strong>
                <span>Add event risks in Setup, or keep this blank if the event currently has no known blockers.</span>
            </div>
        `;
        return;
    }

    issueList.innerHTML = eventState.issues
        .map((item) => `
            <div class="issue-item ${item.severity === "low" ? "low" : ""}">
                <strong>${item.title}</strong>
                <span>${item.detail}</span>
                <em class="status-pill">${item.owner}</em>
            </div>
        `)
        .join("");
};

renderFlow = function patchedRenderFlow() {
    const flowMap = document.getElementById("flowMap");
    if (!flowMap) return;

    if (!eventState.flow.length) {
        flowMap.innerHTML = `
            <div class="empty-state">
                <strong>No guest flow added yet.</strong>
                <span>Go to Setup and add steps like: Arrival | Guests enter through main entrance.</span>
            </div>
        `;
        return;
    }

    flowMap.innerHTML = eventState.flow
        .map((item, index) => `
            <article class="flow-step">
                <b>${index + 1}</b>
                <strong>${item.step}</strong>
                <span>${item.detail}</span>
            </article>
        `)
        .join("");
};

renderTeam = function patchedRenderTeam() {
    const teamGrid = document.getElementById("teamGrid");
    if (!teamGrid) return;

    if (!eventState.team.length) {
        teamGrid.innerHTML = `
            <div class="empty-state">
                <strong>No team assignments yet.</strong>
                <span>Go to Setup and add rows like: Registration | Alex Ramos | Check-in desk | High</span>
            </div>
        `;
        return;
    }

    teamGrid.innerHTML = eventState.team
        .map((member) => `
            <article class="team-card">
                <strong>${member.role}</strong>
                <span>${member.person}</span>
                <p class="muted">${member.task}</p>
                <small>${member.load} Load</small>
            </article>
        `)
        .join("");
};


loadEventData();
renderAll();
