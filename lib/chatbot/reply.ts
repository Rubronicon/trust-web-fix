import { matchChatIntent } from "@/lib/chatbot/intents";
import type { TranslationDict } from "@/lib/i18n/get-dictionary";

export type ChatLink = { href: string; label: string };

export type BotReply = {
  text: string;
  links?: ChatLink[];
  startContact?: boolean;
};

export function getBotReply(message: string, t: TranslationDict): BotReply {
  const intent = matchChatIntent(message);
  const c = t.chatbot;

  switch (intent) {
    case "greeting":
      return { text: c.greeting };
    case "search":
      return {
        text: c.searchHelp,
        links: [{ href: "/search", label: c.searchLink }],
      };
    case "feed":
      return {
        text: c.feedHelp,
        links: [{ href: "/feed", label: c.feedLink }],
      };
    case "categories":
      return {
        text: c.categoriesHelp,
        links: [{ href: "/categories", label: c.categoriesLink }],
      };
    case "friends":
      return {
        text: c.friendsHelp,
        links: [{ href: "/friends", label: c.friendsLink }],
      };
    case "signup":
      return {
        text: c.signupHelp,
        links: [{ href: "/auth/signup", label: c.signupLink }],
      };
    case "login":
      return {
        text: c.loginHelp,
        links: [{ href: "/auth/login", label: c.loginLink }],
      };
    case "request":
      return {
        text: c.requestHelp,
        links: [{ href: "/request", label: c.requestLink }],
      };
    case "profile":
      return {
        text: c.profileHelp,
        links: [{ href: "/profile", label: c.profileLink }],
      };
    case "how":
      return { text: c.howHelp };
    case "contact":
      return { text: c.contactPrompt, startContact: true };
    case "thanks":
      return { text: c.thanks };
    default:
      return {
        text: `${c.fallback} ${c.humanHint}`,
        links: [
          { href: "/search", label: c.searchLink },
          { href: "#contact", label: c.quickContact },
        ],
      };
  }
}
