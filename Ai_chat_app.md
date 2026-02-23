# 🤖 Full Stack AI Chat App (React + Node.js)

This project is a **simple AI Chat Application** built using:

* React (Vite) — Frontend
* Node.js + Express — Backend
* AI API — Chat responses

Users can ask questions and receive intelligent replies from an AI assistant.

---

# 📁 Project Structure

```
ai-chat-app/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        └── App.css
```

---

# ⚙️ Backend Setup (Node + Express)

## Step 1 — Create Backend Folder

```bash
mkdir backend
cd backend
npm init -y
```

---

## Step 2 — Install Dependencies

```bash
npm install express cors dotenv openai
```

---

## Step 3 — Create Environment File

Create `.env`

```
OPENAI_API_KEY=your_api_key_here
PORT=5000
```

---

## Step 4 — Create Server File

Create `server.js`

```js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a helpful AI assistant."
        },
        {
          role: "user",
          content: message
        }
      ]
    });

    res.json({
      reply: completion.choices[0].message.content
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI request failed" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

## Step 5 — Run Backend

```bash
node server.js
```

Server URL:

```
http://localhost:5000
```

---

# 🎨 Frontend Setup (React + Vite)

## Step 1 — Create Frontend

```bash
npm create vite@latest frontend
cd frontend
npm install
npm install axios
```

Select:

```
React
JavaScript
```

---

## Step 2 — App Component

Replace `src/App.jsx`

```jsx
import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = { role: "user", text: message };
    setChat(prev => [...prev, userMessage]);

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message
      });

      const aiMessage = {
        role: "ai",
        text: res.data.reply
      };

      setChat(prev => [...prev, aiMessage]);
      setMessage("");

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h1>AI Chat App</h1>

      <div className="chat-box">
        {chat.map((msg, index) => (
          <div key={index} className={msg.role}>
            {msg.text}
          </div>
        ))}
      </div>

      <div className="input-box">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask something..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;
```

---

## Step 3 — Styling

Replace `src/App.css`

```css
body {
  font-family: Arial, sans-serif;
  background: #f2f2f2;
}

.container {
  max-width: 600px;
  margin: auto;
  margin-top: 50px;
}

.chat-box {
  background: white;
  height: 400px;
  overflow-y: auto;
  padding: 15px;
  border-radius: 8px;
}

.user {
  text-align: right;
  margin: 10px;
  color: blue;
}

.ai {
  text-align: left;
  margin: 10px;
  color: green;
}

.input-box {
  display: flex;
  margin-top: 10px;
}

input {
  flex: 1;
  padding: 10px;
}

button {
  padding: 10px;
}
```

---

## Step 4 — Run Frontend

```bash
npm run dev
```

Open browser:

```
http://localhost:5173
```

---

# 🔄 Application Flow

```
User types message
        ↓
Frontend sends POST request
        ↓
Backend receives message
        ↓
AI API generates response
        ↓
Backend sends reply
        ↓
Frontend displays response
```

---

# 🧠 Prompt Template (Optional Upgrade)

Modify backend system message:

```js
messages: [
  {
    role: "system",
    content: "You are a senior coding teacher. Explain simply with examples."
  },
  {
    role: "user",
    content: message
  }
]
```

---

# 🎯 Features

* Full stack architecture
* AI powered chat
* REST API communication
* Prompt customization
* Clean UI

---

# 🚀 Future Improvements

* Chat history memory
* Streaming responses
* Markdown rendering
* Authentication
* Tailwind UI
* Multiple AI models
* Cloud deployment

---

# 🏁 Done

You now have a complete **AI Chat Application** ready to run locally.
