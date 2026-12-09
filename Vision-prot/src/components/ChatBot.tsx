import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { entries, quickIds, greeting, findAnswer, answerFor, type BotReply } from "../data/faqBot";
import { site } from "../siteConfig";
import "./ChatBot.css";

interface Msg extends Partial<BotReply> {
  from: "bot" | "user";
  text: string;
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ from: "bot", text: greeting }]);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function ask(text: string, id?: string) {
    const q = text.trim();
    if (!q) return;
    setMessages((m) => [...m, { from: "user", text: q }]);
    setInput("");
    setTyping(true);
    const reply = id ? answerFor(id) : findAnswer(q);
    window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", ...reply }]);
    }, 650);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    ask(input);
  }

  const quick = quickIds
    .map((id) => entries.find((e) => e.id === id))
    .filter((e): e is (typeof entries)[number] => Boolean(e));

  return (
    <>
      <button
        className="cb-launch"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
      >
        {open ? (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <line x1="5" y1="5" x2="19" y2="19" />
            <line x1="19" y1="5" x2="5" y2="19" />
          </svg>
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
          </svg>
        )}
      </button>

      <section className={`cb-panel ${open ? "is-open" : ""}`} role="dialog" aria-label="Chat assistant" aria-hidden={!open}>
        <header className="cb-head">
          <span className="cb-avatar">{site.short.charAt(0)}</span>
          <div>
            <h4>{site.short} Assistant</h4>
            <small>Ask us anything</small>
          </div>
          <button className="cb-close" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
        </header>

        <div className="cb-body" ref={bodyRef}>
          {messages.map((m, i) => (
            <div key={i} className={`cb-msg cb-msg--${m.from}`}>
              {m.text}
              {m.link && (
                <div>
                  <Link to={m.link.to} className="cb-link" onClick={() => setOpen(false)}>
                    {m.link.label} →
                  </Link>
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div className="cb-msg cb-msg--bot cb-typing" aria-label="Typing">
              <i /><i /><i />
            </div>
          )}
        </div>

        <div className="cb-chips">
          {quick.map((q) => (
            <button key={q.id} className="cb-chip" onClick={() => ask(q.question, q.id)}>
              {q.question}
            </button>
          ))}
        </div>

        <form className="cb-form" onSubmit={onSubmit}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question..."
            aria-label="Type your question"
          />
          <button type="submit" aria-label="Send">➤</button>
        </form>
      </section>
    </>
  );
}