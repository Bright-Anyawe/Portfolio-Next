"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { INITIAL_PROMPT, QUICK_REPLIES } from "./chatbotData";

interface Message {
  id: number;
  sender: "user" | "bot";
  text: string;
}

const greeting: Message = { id: 0, sender: "bot", text: INITIAL_PROMPT };

/** Turns bare URLs into links without injecting HTML. */
function Linked({ text }: { text: string }) {
  return (
    <>
      {text.split(/(https?:\/\/[^\s)]+)/g).map((part, i) =>
        part.startsWith("http") ? (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="break-all underline underline-offset-2">{part}</a>
        ) : (
          part
        )
      )}
    </>
  );
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const nextId = useRef(1);

  const add = (sender: Message["sender"], text: string) => setMessages((m) => [...m, { id: nextId.current++, sender, text }]);

  const close = () => {
    setOpen(false);
    opener.current?.focus();
  };

  useEffect(() => {
    if (open) end.current?.scrollIntoView({ block: "end" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || loading) return;
    const history = messages.slice(-4).map((m) => ({ role: m.sender, text: m.text }));
    add("user", question);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, history }),
      });
      const data = await response.json();
      add("bot", data.reply || "Something went wrong. Please try again.");
    } catch {
      add("bot", "I could not connect. Check your network and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-30 md:bottom-7 md:right-7">
      <button ref={opener} type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open} className="btn-sun shadow-[0_6px_24px_rgba(11,27,43,0.28)]">
        Ask about me
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Ask about Bright"
            onKeyDown={(e) => e.key === "Escape" && close()}
            className="fixed inset-x-3 bottom-3 flex h-[min(560px,calc(100dvh-24px))] origin-bottom-right flex-col bg-white text-ink shadow-[0_18px_60px_rgba(11,27,43,0.35)] sm:left-auto sm:right-7 sm:w-[390px] md:bottom-7"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.12 } }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex items-center justify-between bg-ink py-2 pl-5 pr-2 text-white">
              <p className="font-bold">Ask about Bright</p>
              <button type="button" onClick={close} className="min-h-[44px] px-3 font-semibold hover:underline">Close</button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4" aria-live="polite">
              {messages.map((m) => (
                <p key={m.id} className={`w-fit max-w-[88%] whitespace-pre-wrap px-4 py-2.5 text-base ${m.sender === "user" ? "ml-auto bg-ink text-white" : "bg-sky"}`}>
                  <Linked text={m.text} />
                </p>
              ))}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {QUICK_REPLIES.map((q) => (
                    <button key={q} type="button" onClick={() => send(q)} className="bg-sun px-3.5 py-2 text-left text-base font-semibold transition-colors hover:bg-sky-deep">{q}</button>
                  ))}
                </div>
              )}
              {loading && <p className="w-fit bg-sky px-4 py-2.5 text-base">Thinking</p>}
              <div ref={end} />
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 bg-sky p-3">
              <input ref={field} value={input} onChange={(e) => setInput(e.target.value)} aria-label="Your question" placeholder="Your question" maxLength={2000} className="field !py-2.5" />
              <button type="submit" disabled={loading} className="btn-ink !min-h-[48px] !px-5 !py-2 disabled:opacity-70">Send</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
