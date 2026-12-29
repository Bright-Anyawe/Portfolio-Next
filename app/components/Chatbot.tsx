"use client";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";

const load = () => import("./ChatPanel");
const ChatPanel = dynamic(load, { ssr: false });

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);

  return (
    <div className="fixed bottom-5 right-5 z-30 md:bottom-7 md:right-7">
      <button
        ref={opener}
        type="button"
        onPointerEnter={load}
        onFocus={load}
        onClick={() => { setUsed(true); setOpen(true); }}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="btn-sun shadow-[0_6px_24px_rgba(11,27,43,0.28)]"
      >
        Ask about me
      </button>
      {used && <ChatPanel open={open} onClose={() => { setOpen(false); opener.current?.focus(); }} />}
    </div>
  );
}
