"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getBotReply } from "@/lib/chatbot/reply";
import { useLocale, useTranslations } from "@/components/LocaleProvider";
import { resolveApiError } from "@/lib/i18n/api-errors";

type ChatMessage = {
  id: string;
  role: "user" | "bot";
  text: string;
  links?: { href: string; label: string }[];
};

type ContactStep = null | "name" | "email" | "message";

export default function ChatWidget() {
  const pathname = usePathname();
  const { locale } = useLocale();
  const t = useTranslations();
  const c = t.chatbot;

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [contactStep, setContactStep] = useState<ContactStep>(null);
  const [contactDraft, setContactDraft] = useState({
    name: "",
    email: "",
    message: "",
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    setMessages((prev) => {
      const welcomeIdx = prev.findIndex((m) => m.id === "welcome");
      if (welcomeIdx >= 0) {
        if (prev[welcomeIdx].text === c.greeting) return prev;
        const next = [...prev];
        next[welcomeIdx] = { ...next[welcomeIdx], text: c.greeting };
        return next;
      }
      if (prev.length === 0) {
        return [{ id: "welcome", role: "bot", text: c.greeting }];
      }
      return prev;
    });
  }, [open, c.greeting, locale]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, contactStep]);

  function pushBot(text: string, links?: ChatMessage["links"]) {
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-bot`, role: "bot", text, links },
    ]);
  }

  function pushUser(text: string) {
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-user`, role: "user", text },
    ]);
  }

  function startContactFlow() {
    setContactStep("name");
    setContactDraft({ name: "", email: "", message: "" });
    pushBot(c.contactPrompt);
  }

  function cancelContact() {
    setContactStep(null);
    setContactDraft({ name: "", email: "", message: "" });
    pushBot(c.contactCancelled);
  }

  async function submitContact(draft: { name: string; email: string; message: string }) {
    setSending(true);
    try {
      const res = await fetch("/api/chatbot/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...draft, locale }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushBot(resolveApiError(data, t, c.contactFailed));
        return;
      }
      pushBot(c.contactSuccess);
      setContactStep(null);
      setContactDraft({ name: "", email: "", message: "" });
    } catch {
      pushBot(c.contactFailed);
    } finally {
      setSending(false);
    }
  }

  async function handleSend(textOverride?: string) {
    const text = (textOverride ?? input).trim();
    if (!text || sending) return;
    setInput("");
    pushUser(text);

    if (contactStep === "name") {
      setContactDraft((d) => ({ ...d, name: text }));
      setContactStep("email");
      pushBot(c.contactEmail);
      return;
    }

    if (contactStep === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
        pushBot(c.contactInvalidEmail);
        return;
      }
      setContactDraft((d) => ({ ...d, email: text }));
      setContactStep("message");
      pushBot(c.contactMessage);
      return;
    }

    if (contactStep === "message") {
      const draft = { ...contactDraft, message: text };
      setContactDraft(draft);
      await submitContact(draft);
      return;
    }

    const reply = getBotReply(text, t);
    if (reply.startContact) {
      startContactFlow();
      return;
    }
    pushBot(reply.text, reply.links);
  }

  function handleQuick(action: "search" | "feed" | "categories" | "signup" | "contact") {
    const prompts: Record<typeof action, string> = {
      search: c.quickSearch,
      feed: c.quickFeed,
      categories: c.quickCategories,
      signup: c.quickSignup,
      contact: c.quickContact,
    };
    if (action === "contact") {
      pushUser(prompts.contact);
      startContactFlow();
      return;
    }
    handleSend(prompts[action]);
  }

  const quickActions = [
    { id: "search" as const, label: c.quickSearch },
    { id: "feed" as const, label: c.quickFeed },
    { id: "categories" as const, label: c.quickCategories },
    { id: "contact" as const, label: c.quickContact },
  ];

  if (pathname.startsWith("/admin") || pathname.startsWith("/auth")) {
    return null;
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-trust-950/20 md:bg-transparent md:pointer-events-none"
          aria-hidden
          onClick={() => setOpen(false)}
        />
      )}

      <div className="fixed bottom-20 end-4 z-50 flex flex-col items-end gap-3 md:bottom-6">
        {open && (
          <div
            className="flex h-[min(32rem,70vh)] w-[min(100vw-2rem,24rem)] flex-col overflow-hidden rounded-2xl border border-trust-200 bg-white shadow-xl animate-fade-in md:h-[28rem]"
            role="dialog"
            aria-label={c.title}
          >
            <header className="flex items-center justify-between border-b border-trust-100 bg-gradient-to-l from-trust-50 to-calm-50 px-4 py-3">
              <div>
                <p className="font-semibold text-trust-900">{c.title}</p>
                <p className="text-xs text-trust-500">{c.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-trust-500 hover:bg-trust-100"
                aria-label={c.close}
              >
                ✕
              </button>
            </header>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-trust-700 text-white"
                        : "bg-trust-50 text-trust-800"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                    {msg.links && msg.links.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {msg.links.map((link) =>
                          link.href === "#contact" ? (
                            <button
                              key={link.href}
                              type="button"
                              onClick={() => {
                                pushUser(link.label);
                                startContactFlow();
                              }}
                              className="rounded-lg bg-white/90 px-2 py-1 text-xs font-medium text-calm-700 hover:bg-white"
                            >
                              {link.label}
                            </button>
                          ) : (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={() => setOpen(false)}
                              className="rounded-lg bg-white/90 px-2 py-1 text-xs font-medium text-calm-700 hover:bg-white"
                            >
                              {link.label}
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {sending && (
                <p className="text-xs text-trust-400">{c.contactSending}</p>
              )}
            </div>

            {!contactStep && (
              <div className="border-t border-trust-100 px-3 py-2">
                <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none">
                  {quickActions.map((qa) => (
                    <button
                      key={qa.id}
                      type="button"
                      onClick={() => handleQuick(qa.id)}
                      className="shrink-0 rounded-full border border-trust-200 bg-white px-2.5 py-1 text-xs text-trust-700 hover:border-calm-300"
                    >
                      {qa.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form
              className="flex gap-2 border-t border-trust-100 p-3"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
            >
              {contactStep && (
                <button
                  type="button"
                  onClick={cancelContact}
                  className="shrink-0 text-xs text-trust-500 hover:text-trust-800"
                >
                  {c.contactCancel}
                </button>
              )}
              <input
                type={contactStep === "email" ? "email" : "text"}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={c.placeholder}
                disabled={sending}
                className="input min-h-0 flex-1 !py-2 text-sm"
                dir="auto"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                className="btn-primary shrink-0 !px-3 !py-2 text-sm disabled:opacity-50"
              >
                {c.send}
              </button>
            </form>
          </div>
        )}

        {!open && (
          <div
            className="max-w-[13rem] rounded-2xl border border-trust-200 bg-white px-3 py-2 text-xs leading-relaxed text-trust-800 shadow-md animate-fade-in"
            role="status"
          >
            {c.greeting}
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-trust-700 text-2xl text-white shadow-glow transition-transform hover:scale-105"
          aria-expanded={open}
          aria-label={c.openLabel}
        >
          {open ? "✕" : "💬"}
        </button>
      </div>
    </>
  );
}
