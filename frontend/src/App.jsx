import { useState } from "react";
import axios from "axios";
import "./App.css";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = { role: "user", text: message };
    setChat((prev) => [...prev, userMessage]);

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message,
      });

      const aiMessage = {
        role: "ai",
        text: res.data.reply,
      };

      setChat((prev) => [...prev, aiMessage]);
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
            <ReactMarkdown
              components={{
                code({ inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || "");
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={oneDark}
                      language={match[1]}
                      PreTag="div"
                      {...props}
                    >
                      {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {msg.text}
            </ReactMarkdown>
          </div>
        ))}
      </div>

      <div className="input-box">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask something..."
        />
        &nbsp;
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;
