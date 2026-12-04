# 🤖 Zorvexa AI Chatbot

Zorvexa AI is a simple AI chatbot web app. You type a message in the browser, the app sends it to the **Google Gemini API**, and the answer is shown on screen.

---

## 📑 Table of Contents

1. [About the Project](#1--about-the-project)
2. [Features](#2--features)
3. [Tech Stack](#3--tech-stack)
4. [Folder Structure](#4--folder-structure)
5. [How It Works](#5--how-it-works)
6. [Prerequisites](#6--prerequisites)
7. [Getting a Gemini API Key](#7--getting-a-gemini-api-key)
8. [Run Locally](#8--run-locally)
9. [Upload to GitHub](#9--upload-to-github)
10. [Deploy on Render](#10--deploy-on-render)
11. [Customization](#11--customization)
12. [Troubleshooting](#12--troubleshooting)
13. [Security Tips](#13--security-tips)
14. [Limitations](#14--limitations)

---

## 1. 📌 About the Project

- **Name:** Zorvexa AI
- **Frontend:** HTML, CSS, JavaScript (runs in the browser)
- **Backend:** Node.js + Express (runs on the server)
- **AI:** Google Gemini via the `@google/genai` package
- The bot always introduces itself as **Zorvexa AI**. This is set in the system instruction inside `server.js`.
- It replies in English, or in Thanglish (Tamil written in English letters), depending on how you write to it.

---

## 2. ✨ Features

| Feature | Description |
|---|---|
| 💬 Chat | Type a question, click Send, and get an AI reply |
| ⌨️ Enter to Send | Can be turned on or off in Settings |
| 📏 Response Length | Choose Short, Normal, or Detailed |
| 🕘 Chat History | Previous chats are listed in the left sidebar (saved in the browser) |
| ➕ New Chat | Start a fresh chat |
| 🗑️ Clear Chats | Delete all chat history |
| 📎 Attach | Loads the content of a text file (.txt, .md, .csv, .json, .log) into the input box |
| 🎤 Voice Input | Click the mic and speak (works in Chrome and Edge) |
| ⚙️ Settings | Settings window with Save and Reset |
| ⏳ Typing Indicator | Shows an animation while the AI is replying |

---

## 3. 🧰 Tech Stack

| Package | Purpose |
|---|---|
| `express` | Web server and the `/chat` API |
| `cors` | Allows API calls from other origins |
| `dotenv` | Reads the API key from the `.env` file |
| `@google/genai` | Official Google Gemini library |

---

## 4. 📂 Folder Structure

```
zorvexa-ai/
├── index.html         → Chat page layout (HTML)
├── style.css          → Colors, layout, animations (CSS)
├── script.js          → Browser logic (send, history, settings, voice)
├── server.js          → Backend server (talks to Gemini)
├── package.json       → Project info, "npm start" command, package list
├── package-lock.json  → Exact package versions (do not edit)
├── .gitignore         → Files Git should ignore (.env, node_modules)
├── .env.example       → Example of what .env should look like
└── README.md          → This file
```

You need to create these yourself (they are not on GitHub):
- `.env` → holds your secret API key
- `node_modules/` → created automatically by `npm install`

---

## 5. 🔄 How It Works

```
 [Browser]                [server.js]                 [Gemini API]
     │                         │                           │
     │  1. User types a        │                           │
     │     message, clicks     │                           │
     │     Send                │                           │
     │                         │                           │
     │  2. POST /chat ───────► │                           │
     │     { message: "..." }  │  3. Sends the message ──► │
     │                         │     using the API key     │
     │                         │                           │
     │                         │ ◄──── 4. AI answer ────── │
     │ ◄── 5. { reply: "..." } │                           │
     │                         │                           │
     │  6. Reply is shown      │                           │
     │     on screen           │                           │
```

**Important:** The API key stays on the server (`server.js`) and is never exposed to the browser. This is why opening `index.html` directly by double-clicking will not work. The server must be running.

---

## 6. 🛠️ Prerequisites

### Node.js
1. Go to https://nodejs.org
2. Download and install the **LTS** version
3. Open a terminal or CMD and check:
   ```
   node -v
   npm -v
   ```
   If both print a version number, you're good. (Node 18 or higher is required.)

### Code editor (optional but recommended)
VS Code: https://code.visualstudio.com

### Git (only if you want to upload using commands)
https://git-scm.com/downloads

---

## 7. 🔑 Getting a Gemini API Key

1. Go to https://aistudio.google.com/apikey
2. Log in with your Google account
3. Click **Create API key**
4. Copy the key (it looks like `AIzaSy...`)
5. **Never share it and never put it on GitHub.**

---

## 8. 💻 Run Locally

### Step 1: Open the folder
Extract the zip and open the `zorvexa-ai` folder in VS Code. Make sure you are in the folder that contains `server.js`.

### Step 2: Open a terminal
In VS Code: **Terminal → New Terminal**

### Step 3: Install packages
```
npm install
```
This creates the `node_modules` folder.

### Step 4: Create the `.env` file
In the same folder as `server.js`, create a new file named `.env` and add:

```
GEMINI_API_KEY=your_api_key_here
```

⚠️ Rules:
- No spaces around `=`
- No quotes
- The file name must be exactly `.env` (not `.env.txt`)
- Save the file (Ctrl + S)

### Step 5: Start the server
```
npm start
```
You should see:
```
Server running on port 3000
```

### Step 6: Open in the browser
http://localhost:3000

The chat page will open. Type a message to test it 🎉

### To stop the server
Press `Ctrl + C` in the terminal.

### After changing code
Stop the server (`Ctrl + C`), run `npm start` again, then press `Ctrl + F5` in the browser.

---

## 9. 🐙 Upload to GitHub

### Method A: Using the website (easy, no commands)

1. Log in at https://github.com
2. Top right: **+** → **New repository**
3. Repository name: `zorvexa-ai` (anything you like)
4. Choose **Public** or **Private**
5. Click **Create repository**
6. Click the **uploading an existing file** link
7. Drag and drop **the files inside** the `zorvexa-ai` folder:
   - `index.html`, `style.css`, `script.js`, `server.js`
   - `package.json`, `package-lock.json`
   - `.gitignore`, `.env.example`, `README.md`
8. ❌ **Do NOT upload `.env` or `node_modules`**
9. Click **Commit changes**

✅ Check: when you open the repo, you should see `server.js` and `package.json` directly, not inside another folder.

### Method B: Using commands (Git must be installed)

Open a terminal in the project folder:

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/zorvexa-ai.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

To push updates later:
```bash
git add .
git commit -m "update"
git push
```

---

## 10. 🚀 Deploy on Render

Render is a service that hosts your website for free.

### Step 1: Create an account
Go to https://render.com → **Get Started** → sign in with **GitHub**.

### Step 2: New Web Service
On the dashboard: **New +** → **Web Service**

### Step 3: Connect your repository
- Under **Connect a repository**, select your `zorvexa-ai` repo
- If you don't see it, click **Configure account** and give Render access

### Step 4: Settings

| Field | Value |
|---|---|
| Name | `zorvexa-ai` (this becomes part of your URL) |
| Region | Singapore (closest to India) |
| Branch | `main` |
| Root Directory | **Leave empty** |
| Runtime | `Node` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | `Free` |

### Step 5: Add your API key (very important)
On the same page, scroll to **Environment Variables** → **Add Environment Variable**

| Key | Value |
|---|---|
| `GEMINI_API_KEY` | your Gemini API key |

(The `.env` file is not on GitHub, so the key must be added here on Render.)

### Step 6: Deploy
Click **Create Web Service**.

- Build progress appears in the **Logs** tab
- It takes about 2–3 minutes
- When you see `Your service is live 🎉`, it's done
- Your link will look like `https://zorvexa-ai.onrender.com`. Open it to use the chatbot.

### Step 7: Updating
When you push new code to GitHub, Render **redeploys automatically**.

---

## 11. 🎨 Customization

### Change the bot's name
In `server.js`, change "Zorvexa AI" inside `systemInstruction`. Also change it in `index.html` and `script.js` wherever "Zorvexa AI" appears.

### Change how the bot talks
Edit the `systemInstruction` text in `server.js`. For example: "Act like a teacher", or "Always reply briefly".

### Change the Gemini model
In `server.js`, find `model: "gemini-3.5-flash-lite"` and replace it with another Gemini model name. Available models: https://ai.google.dev/gemini-api/docs/models

### Change colors and design
Edit `style.css`.

### Change the port (local only)
Add `PORT=5000` to your `.env` file. On Render the port is set automatically.

---

## 12. 🩺 Troubleshooting

| Problem | Cause | Solution |
|---|---|---|
| `npm: command not found` | Node.js is not installed | Install Node.js and restart the terminal |
| `Cannot find package.json` | You're in the wrong folder | `cd` into the folder that contains `server.js` |
| `WARNING: GEMINI_API_KEY is missing` | `.env` is missing or in the wrong place | Create `.env` in the same folder as `server.js` |
| Error message appears in chat | Wrong API key or invalid model name | Check the key, create a new one, or try a different model name |
| `Port 3000 already in use` | Another app is using port 3000 | Close that app, or close and reopen the terminal |
| Page won't open on localhost | Server is not running | Make sure you ran `npm start` |
| Mic doesn't work | Browser not supported | Use Chrome or Edge and allow mic permission |
| Render: `Build failed` | `package.json` is not at the repo root | Make sure `package.json` is visible directly in the repo. Otherwise set **Root Directory** to the correct folder name |
| Render: `Application failed to respond` | Port issue | `server.js` must use `process.env.PORT` (already done in this version) |
| Render URL takes very long to open | Free plan went to sleep | Wait 30–60 seconds, this is normal |
| Old version still showing after changes | Browser cache | Press `Ctrl + F5` |
| No AI reply on Render | `GEMINI_API_KEY` not set | Render → Environment → add the key and **Save** |

**To see errors on Render:** Dashboard → your service → **Logs** tab.

---

## 13. 🔒 Security Tips

- ❌ Never write the API key anywhere except `.env` (never hardcode it in the code)
- ❌ Never upload `.env` to GitHub (`.gitignore` already blocks it)
- ❌ Don't show the API key in screenshots
- 🚨 If your API key was ever made public on GitHub: delete it at https://aistudio.google.com/apikey and create a new one
- On Render, add the key only through Environment Variables

---

## 14. ⚠️ Limitations

- **No conversation memory:** Each message is sent to Gemini on its own, so the AI doesn't remember what was said earlier. The history sidebar shows past chats, but they are not sent to the AI.
- **Chat history is stored in the browser only** (localStorage). It won't appear on another browser or device, and is lost if you clear browser data.
- **Free API limits:** The free Gemini key has per-minute and per-day limits. Heavy use can cause errors.
- **Render free plan:** The app sleeps after 15 minutes of no use, so the first open is slow.
- **Attach button:** Only text files (`.txt`, `.md`, `.csv`, `.json`, `.log`) are supported. The content is placed in the input box (max 4000 characters). Images, PDFs and Word files are not supported.
- Anyone with the URL can use the app (there is no login), and it uses your API quota. Avoid sharing the link widely.

---

## 📬 Need Help?

If you get an error, copy the **exact error message** from the terminal or Render Logs and ask for help.

Happy coding! 🚀
