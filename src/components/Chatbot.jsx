import { useState } from "react";

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);

  const send = () => {
    if (!input) return;

    setMessages([
      ...messages,
      { user: input, bot: "AI suggests smart allocation!" }
    ]);

    setInput("");
  };

  return (
    <>
      {/* Toggle Button */}
      <div className="chat-toggle" onClick={() => setOpen(!open)}>
        💬
      </div>

      {/* Chat UI */}
      {open && (
        <div className="chatbot-box">
          <div className="chat-header">🤖 AI Assistant</div>

          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i}>
                <div className="msg user">{m.user}</div>
                <div className="msg bot">{m.bot}</div>
              </div>
            ))}
          </div>

          <div className="chat-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AI..."
            />
            <button onClick={send}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}