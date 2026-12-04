// ==========================
// ZORVEXA AI
// script.js
// ==========================

const chatArea = document.getElementById("chatArea");
const contentScroll = document.getElementById("contentScroll");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const typing = document.getElementById("typing");
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const welcome = document.getElementById("welcome");
const attachBtn = document.getElementById("attachBtn");
const voiceBtn = document.getElementById("voiceBtn");
const newChatBtn = document.getElementById("newChatBtn");
const settingsBtn = document.getElementById("settingsBtn");
const clearChatsBtn = document.getElementById("clearChatsBtn");
const chatHistoryEl = document.getElementById("chatHistory");

const settingsModal = document.getElementById("settingsModal");
const responseLengthSelect = document.getElementById("responseLength");
const enterToSendCheckbox = document.getElementById("enterToSend");
const saveSettingsBtn = document.getElementById("saveSettingsBtn");
const resetSettingsBtn = document.getElementById("resetSettingsBtn");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");

const suggestions = document.querySelectorAll(".suggestion");

const DEFAULT_CHAT_HTML = `
<div class="message ai">
    <div class="avatar ai-avatar">
        <i class="fa-solid fa-robot"></i>
    </div>
    <div class="bubble">
        <div class="name">Zorvexa AI</div>
        <div class="text">Hello 👋<br><br>Ask me anything...</div>
        <div class="message-actions">
            <button><i class="fa-regular fa-copy"></i></button>
            <button><i class="fa-solid fa-rotate-right"></i></button>
        </div>
    </div>
</div>
`;

// ==========================
// Settings (with defaults)
// ==========================

const SETTINGS_KEY = "zorvexa_settings";

const DEFAULT_SETTINGS = {
    responseLength: "normal",
    enterToSend: true
};

function loadSettings() {
    try {
        const raw = localStorage.getItem(SETTINGS_KEY);
        if (!raw) return { ...DEFAULT_SETTINGS };
        return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch {
        return { ...DEFAULT_SETTINGS };
    }
}

function saveSettings(settings) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

function applySettingsToForm(settings) {
    responseLengthSelect.value = settings.responseLength;
    enterToSendCheckbox.checked = settings.enterToSend;
}

if (settingsBtn) {
    settingsBtn.onclick = () => {
        applySettingsToForm(loadSettings());
        settingsModal.classList.add("active");
    };
}

if (closeSettingsBtn) {
    closeSettingsBtn.onclick = () => {
        settingsModal.classList.remove("active");
    };
}

if (saveSettingsBtn) {
    saveSettingsBtn.onclick = () => {
        const settings = {
            responseLength: responseLengthSelect.value,
            enterToSend: enterToSendCheckbox.checked
        };
        saveSettings(settings);
        settingsModal.classList.remove("active");
    };
}

if (resetSettingsBtn) {
    resetSettingsBtn.onclick = () => {
        saveSettings({ ...DEFAULT_SETTINGS });
        applySettingsToForm(loadSettings());
    };
}

// Close modal when clicking outside the box
settingsModal.addEventListener("click", (e) => {
    if (e.target === settingsModal) {
        settingsModal.classList.remove("active");
    }
});

// ==========================
// Chat history (Recent Chats)
// ==========================

const CHATS_KEY = "zorvexa_chats";
let currentChatId = null;

function loadChats() {
    try {
        const raw = localStorage.getItem(CHATS_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function saveChats(chats) {
    localStorage.setItem(CHATS_KEY, JSON.stringify(chats));
}

function renderHistory() {
    const chats = loadChats();
    chatHistoryEl.innerHTML = "";

    if (chats.length === 0) {
        chatHistoryEl.innerHTML = `<div class="history-empty">No chats yet</div>`;
        return;
    }

    chats.forEach(chat => {
        const item = document.createElement("div");
        item.className = "history-item" + (chat.id === currentChatId ? " active" : "");
        item.dataset.id = chat.id;
        item.innerHTML = `<i class="fa-regular fa-message"></i> ${escapeHTML(chat.title)}`;
        item.onclick = () => openChat(chat.id);
        chatHistoryEl.appendChild(item);
    });
}

function openChat(id) {
    const chats = loadChats();
    const chat = chats.find(c => c.id === id);
    if (!chat) return;

    currentChatId = id;
    chatArea.innerHTML = chat.html;
    if (welcome) welcome.style.display = "none";
    renderHistory();
    sidebar.classList.remove("active");
    scrollBottom();
}

function persistCurrentChat(firstUserMessage) {
    const chats = loadChats();

    if (currentChatId === null) {
        // Brand new chat - create its history entry now
        currentChatId = Date.now();
        const title = firstUserMessage.length > 30
            ? firstUserMessage.slice(0, 30) + "..."
            : firstUserMessage;

        chats.unshift({
            id: currentChatId,
            title: title,
            html: chatArea.innerHTML
        });
    } else {
        const chat = chats.find(c => c.id === currentChatId);
        if (chat) {
            chat.html = chatArea.innerHTML;
        }
    }

    saveChats(chats);
    renderHistory();
}

// Sidebar toggle (mobile menu)

menuBtn.onclick = () => {
    sidebar.classList.toggle("active");
};

// Suggestions

suggestions.forEach(btn => {
    btn.onclick = () => {
        input.value = btn.innerText;
        sendMessage();
    };
});

// Enter Send

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && loadSettings().enterToSend) {
        sendMessage();
    }
});

// Send Button

sendBtn.addEventListener("click", sendMessage);

// New Chat

if (newChatBtn) {
    newChatBtn.onclick = () => {
        currentChatId = null;
        chatArea.innerHTML = DEFAULT_CHAT_HTML;
        if (welcome) welcome.style.display = "";
        input.value = "";
        sidebar.classList.remove("active");
        renderHistory();
        scrollBottom();
    };
}

// Clear Chats (removes all saved history)

if (clearChatsBtn) {
    clearChatsBtn.onclick = () => {
        const confirmed = confirm("Clear all saved chats?");
        if (confirmed) {
            localStorage.removeItem(CHATS_KEY);
            currentChatId = null;
            chatArea.innerHTML = DEFAULT_CHAT_HTML;
            if (welcome) welcome.style.display = "";
            renderHistory();
        }
    };
}

// Attach a text file (reads its content into the input box)

if (attachBtn) {
    attachBtn.onclick = () => {
        const fileInput = document.createElement("input");
        fileInput.type = "file";
        fileInput.accept = ".txt,.md,.csv,.json,.log";

        fileInput.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();

            reader.onload = (event) => {
                const content = event.target.result;
                input.value = content.length > 4000
                    ? content.slice(0, 4000) + "..."
                    : content;
                input.focus();
            };

            reader.onerror = () => {
                addAIMessage("⚠️ Could not read that file.");
            };

            reader.readAsText(file);
        };

        fileInput.click();
    };
}

// Voice input (Web Speech API)

if (voiceBtn) {
    voiceBtn.onclick = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Voice input is not supported in this browser. Try Chrome or Edge.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = "en-US";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        voiceBtn.classList.add("listening");

        recognition.onresult = (event) => {
            input.value = event.results[0][0].transcript;
        };

        recognition.onerror = () => {
            addAIMessage("⚠️ Voice recognition error. Please try again.");
        };

        recognition.onend = () => {
            voiceBtn.classList.remove("listening");
        };

        recognition.start();
    };
}

// Send Function

async function sendMessage() {
    const message = input.value.trim();

    if (message === "") return;

    if (welcome) welcome.style.display = "none";

    addUserMessage(message);
    persistCurrentChat(message);

    input.value = "";

    typing.style.display = "flex";
    scrollBottom();

    try {
        const reply = await askGemini(message);

        typing.style.display = "none";

        addAIMessage(reply);
    } catch (err) {
        typing.style.display = "none";

        addAIMessage("⚠️ Something went wrong. " + (err.message || ""));

        console.log(err);
    }
}

// Call the backend /chat endpoint (server.js -> Gemini)

async function askGemini(message) {
    const settings = loadSettings();

    let lengthHint = "";
    if (settings.responseLength === "short") {
        lengthHint = "Please answer briefly, in 2-3 sentences. ";
    } else if (settings.responseLength === "detailed") {
        lengthHint = "Please answer in detail, with examples where useful. ";
    }

    const res = await fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: lengthHint + message })
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        throw new Error(data.reply || "Server error, please try again.");
    }

    return data.reply;
}

// User Message

function addUserMessage(text) {
    chatArea.innerHTML += `
<div class="message user">
    <div class="avatar">
        <i class="fa-solid fa-user"></i>
    </div>
    <div class="bubble">
        <div class="name">You</div>
        <div class="text">${escapeHTML(text)}</div>
    </div>
</div>
`;

    scrollBottom();
}

// AI Message

function addAIMessage(text) {
    chatArea.innerHTML += `
<div class="message ai">
    <div class="avatar ai-avatar">
        <i class="fa-solid fa-robot"></i>
    </div>
    <div class="bubble">
        <div class="name">Zorvexa AI</div>
        <div class="text">${escapeHTML(text)}</div>
    </div>
</div>
`;

    scrollBottom();

    if (currentChatId !== null) {
        const chats = loadChats();
        const chat = chats.find(c => c.id === currentChatId);
        if (chat) {
            chat.html = chatArea.innerHTML;
            saveChats(chats);
        }
    }
}

// Escape user/AI text so raw HTML in messages can't break the page

function escapeHTML(str) {
    const div = document.createElement("div");
    div.innerText = str;
    return div.innerHTML;
}

// Scroll

function scrollBottom() {
    if (contentScroll) {
        contentScroll.scrollTop = contentScroll.scrollHeight;
    }
}

// ==========================
// Init
// ==========================

renderHistory();