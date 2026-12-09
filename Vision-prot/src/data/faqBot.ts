import { site } from "../siteConfig";

export interface BotReply {
  text: string;
  link?: { label: string; to: string };
}

interface BotEntry extends BotReply {
  id: string;
  question: string; // shown as a quick-reply button
  keywords: string[]; // words a visitor might type
}

const inquiry = { label: "Send an inquiry", to: "/inquiry" };

// EDIT the answers below so they are true for your school.
export const entries: BotEntry[] = [
  {
    id: "levels",
    question: "Which levels do you offer?",
    keywords: ["level", "grade", "class", "pre primary", "preprimary", "pp1", "pp2", "lower primary", "upper primary", "junior high", "junior", "primary", "age", "ages"],
    text: "We offer Pre-Primary (PP1–PP2), Lower Primary (Grades 1–3), Upper Primary (Grades 4–6) and Junior High (Grades 7–9).",
    link: { label: "See our academics", to: "/academics" },
  },
  {
    id: "admission",
    question: "How do I apply?",
    keywords: ["apply", "application", "admission", "enrol", "enroll", "join", "register", "registration", "admit", "slot", "space", "place", "new pupil", "transfer"],
    text: "Admission starts with an inquiry. Send us a message and our office will reply with the admission steps and what to bring.",
    link: inquiry,
  },
  {
    id: "fees",
    question: "What are the fees?",
    keywords: ["fee", "cost", "price", "tuition", "pay", "payment", "charges", "how much", "ada", "bursary", "scholarship"],
    text: "Fees depend on your child’s level. Please send us an inquiry and we will share the current fee structure.",
    link: inquiry,
  },
  {
    id: "visit",
    question: "Can I visit the school?",
    keywords: ["visit", "tour", "appointment", "see the school", "book a visit", "open day"],
    text: "Yes, we would love to meet you. Send us an inquiry with your preferred day and we will arrange a visit.",
    link: inquiry,
  },
  {
    id: "contact",
    question: "How can I contact you?",
    keywords: ["contact", "phone", "call", "email", "mail", "whatsapp", "number", "reach", "speak"],
    text: `You can call us on ${site.phone} or email ${site.email}. Office hours: ${site.hours}.`,
  },
  {
    id: "curriculum",
    question: "Which curriculum do you follow?",
    keywords: ["curriculum", "cbc", "syllabus", "subject", "subjects", "learn", "teach", "teaching", "exams", "kcpe", "kpsea"],
    text: "We follow Kenya’s Competency Based Curriculum (CBC) from Pre-Primary to Junior High, with Christian values at the heart of our teaching.",
    link: { label: "See our academics", to: "/academics" },
  },
  {
    id: "location",
    question: "Where are you located?",
    keywords: ["where", "location", "located", "address", "directions", "map", "find you", "town"],
    text: `You can find us at ${site.address}.`,
  },
  {
    id: "hours",
    question: "What are your office hours?",
    keywords: ["hours", "open", "opening", "closing", "close", "time", "times"],
    text: `Our office hours are ${site.hours}.`,
  },
  {
    id: "values",
    question: "Is it a Christian school?",
    keywords: ["christian", "faith", "religion", "church", "bible", "values", "prayer", "god"],
    text: "Yes. Christian values are at the heart of our school, and we nurture each child’s mind, character and faith.",
    link: { label: "About the school", to: "/about" },
  },
  {
    id: "life",
    question: "What activities do pupils do?",
    keywords: ["activity", "activities", "sport", "sports", "club", "clubs", "games", "music", "co curricular", "extra", "gallery", "photos", "events"],
    text: "Pupils take part in co-curricular activities alongside their classwork. See our gallery for moments from school life.",
    link: { label: "Student life", to: "/student-life" },
  },
  {
    id: "uniform",
    question: "What about uniform?",
    keywords: ["uniform", "dress", "shoes", "sweater"],
    text: "Please contact our office for uniform details and where to get it.",
    link: inquiry,
  },
  {
    id: "transport",
    question: "Do you offer transport?",
    keywords: ["transport", "bus", "pickup", "pick up", "drop", "school bus", "route"],
    text: "Please send us an inquiry and tell us your area, and we will confirm the transport options available.",
    link: inquiry,
  },
  {
    id: "meals",
    question: "Are meals provided?",
    keywords: ["meal", "lunch", "food", "snack", "feeding", "porridge", "breakfast", "diet", "allergy"],
    text: "Please contact our office for details about meals, snacks and any special dietary needs.",
    link: inquiry,
  },
];

// Buttons shown under the chat (ids from the list above)
export const quickIds = ["levels", "admission", "fees", "visit", "contact", "curriculum", "location"];

export const greeting = `Hello! 👋 Welcome to ${site.name}. Tap a question below or type your own.`;

export const fallback: BotReply = {
  text: `I’m not sure about that one yet. Please send us an inquiry or call ${site.phone}, and our team will help you.`,
  link: inquiry,
};

const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function answerFor(id: string): BotReply {
  const e = entries.find((x) => x.id === id);
  return e ? { text: e.text, link: e.link } : fallback;
}

export function findAnswer(input: string): BotReply {
  const text = clean(input);

  if (/^(hi|hello|hey|habari|jambo|good morning|good afternoon|good evening)\b/.test(text)) {
    return { text: "Hello! How can I help you today? You can tap a question below." };
  }
  if (/\b(thanks|thank you|asante)\b/.test(text)) {
    return { text: "You’re welcome! Is there anything else I can help with?" };
  }

  let best: BotEntry | null = null;
  let bestScore = 0;

  for (const e of entries) {
    let score = 0;
    for (const kw of e.keywords) {
      const k = clean(kw);
      if (new RegExp(`\\b${escape(k)}s?\\b`).test(text)) score += k.split(" ").length;
    }
    if (score > bestScore) {
      best = e;
      bestScore = score;
    }
  }

  return best ? { text: best.text, link: best.link } : fallback;
}