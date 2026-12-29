"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { contact, moreNav, nav } from "@/app/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = (href: string) => (pathname.startsWith(href) ? ("page" as const) : undefined);

  return (
    <header className="sticky top-0 z-40 bg-paper">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-4 focus:z-50 focus:bg-sun focus:px-4 focus:py-2">
        Skip to content
      </a>
      <div className="shell flex h-[72px] items-center justify-between">
        <Link href="/" className="text-xl font-extrabold tracking-tight [font-stretch:112%]">
          Bright Anyawe
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current(item.href)}
              className="font-medium decoration-2 underline-offset-[6px] hover:underline aria-[current=page]:underline"
            >
              {item.label}
            </Link>
          ))}
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ink !min-h-[44px] !px-5 !py-2">
            Message on WhatsApp
          </a>
        </nav>
        <button type="button" className="btn-ink !min-h-[44px] !px-5 !py-2 lg:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-sun lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.14 } }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
          >
            <nav aria-label="Mobile" className="shell flex min-h-full flex-col justify-between gap-10 py-8">
              <ul>
                {nav.map((item, i) => (
                  <motion.li key={item.href} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.3 }}>
                    <Link href={item.href} aria-current={current(item.href)} className="display block py-2 text-5xl aria-[current=page]:underline">
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="space-y-5">
                <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {moreNav.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="font-semibold">{item.label}</Link>
                    </li>
                  ))}
                </ul>
                <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ink w-full">Message on WhatsApp</a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
