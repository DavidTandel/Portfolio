
import { useState } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import "./chatbot.css";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm David's Portfolio Assistant. Ask me about his experience, projects, skills or research!"
    }
  ]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();

    setMessages(prev => [
      ...prev,
      { role: "user", content: userMessage }
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
       import.meta.env.CHATBOT_API_KEY || "http://localhost:5000/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: userMessage
          })
        }
      );

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data = await response.json();

      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: data.reply
        }
      ]);

    } catch {
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I'm unable to respond right now. Please try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-container">

      {isOpen && (
        <div className="chatbot-window">

          <div className="chatbot-header">
            <Bot size={22} />
            <div>
              <h3>Portfolio Assistant</h3>
              <span>Ask me about David</span>
            </div>

            <button onClick={() => setIsOpen(false)}>
              <X />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message ${msg.role}`}
              >
                {msg.content}
              </div>
            ))}

            {loading && (
              <div className="message assistant">
                Thinking...
              </div>
            )}
          </div>

          <div className="chatbot-input">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Ask something..."
            />

            <button
              onClick={sendMessage}
              disabled={loading}
            >
              <Send size={18} />
            </button>
          </div>

        </div>
      )}

      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle chatbot"
      >
        {isOpen ? <X /> : <MessageCircle />}
      </button>

    </div>
  );
}
