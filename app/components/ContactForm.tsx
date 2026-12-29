"use client";
import { useRef, useState } from "react";
import { generateWhatsAppQuoteURL } from "@/app/utils/whatsapp";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: new FormData(e.currentTarget) });
      if (!response.ok) throw new Error();
      form.current?.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const sendOnWhatsApp = () => {
    if (!form.current?.reportValidity()) return;
    const data = new FormData(form.current);
    window.open(generateWhatsAppQuoteURL({ service: String(data.get("Subject")), message: `${data.get("Message")}\n\n${data.get("Name")}, ${data.get("Email")}` }), "_blank", "noopener,noreferrer");
  };

  return (
    <form ref={form} onSubmit={onSubmit} className="space-y-5">
      <input type="hidden" name="access_key" value="ec323071-c9a1-48e4-9bba-87c32ecc2b27" />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-semibold">Name<input required name="Name" autoComplete="name" className="field mt-2 font-normal" /></label>
        <label className="block font-semibold">Email<input required type="email" name="Email" autoComplete="email" className="field mt-2 font-normal" /></label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-semibold">Subject<input required name="Subject" className="field mt-2 font-normal" /></label>
        <label className="block font-semibold">
          Where you are
          <select required name="Location" defaultValue="" className="field mt-2 h-[54px] font-normal">
            <option value="" disabled>Choose one</option>
            <option>Tema</option>
            <option>Golf City</option>
            <option>Other</option>
          </select>
        </label>
      </div>
      <label className="block font-semibold">Message<textarea required name="Message" rows={6} className="field mt-2 font-normal" /></label>
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={status === "sending"} className="btn-ink disabled:opacity-70">{status === "sending" ? "Sending" : "Send message"}</button>
        <button type="button" onClick={sendOnWhatsApp} className="btn bg-white text-ink hover:bg-sky-deep">Send on WhatsApp instead</button>
      </div>
      <p role="status" className="min-h-[1.6em] font-semibold">
        {status === "sent" && "Sent. I will reply by email."}
        {status === "error" && "That did not send. Try again, or use WhatsApp."}
      </p>
    </form>
  );
}
