/**
 * The free website check: the questions, in the order they're asked, and the rules each answer
 * must meet. Shared by the form and the server, so both agree on what counts as a valid answer.
 */

export type CheckField = "website" | "firstName" | "lastName" | "business" | "location" | "email" | "mobile";

export type CheckStep = {
  field: CheckField;
  /** The question shown above the box */
  question: string;
  /** A line under the question, when it helps */
  hint?: string;
  /** Short name used in the review list */
  label: string;
  placeholder: string;
  inputMode: "url" | "text" | "email" | "tel";
  autoComplete: string;
  max: number;
};

export const CHECK_STEPS: CheckStep[] = [
  {
    field: "website",
    question: "Which website should I check?",
    label: "Website",
    placeholder: "yourbusiness.co.uk",
    inputMode: "url",
    autoComplete: "url",
    max: 200,
  },
  {
    field: "firstName",
    question: "What’s your first name?",
    label: "First name",
    placeholder: "First name",
    inputMode: "text",
    autoComplete: "given-name",
    max: 60,
  },
  {
    field: "lastName",
    question: "And your last name?",
    label: "Last name",
    placeholder: "Last name",
    inputMode: "text",
    autoComplete: "family-name",
    max: 60,
  },
  {
    field: "business",
    question: "What’s the business called?",
    label: "Business",
    placeholder: "Business name",
    inputMode: "text",
    autoComplete: "organization",
    max: 160,
  },
  {
    field: "location",
    question: "Where is the business based?",
    hint: "A town or city is fine.",
    label: "Location",
    placeholder: "Newcastle upon Tyne",
    inputMode: "text",
    autoComplete: "address-level2",
    max: 120,
  },
  {
    field: "email",
    question: "Where should I email your check?",
    label: "Email",
    placeholder: "you@business.co.uk",
    inputMode: "email",
    autoComplete: "email",
    max: 200,
  },
  {
    field: "mobile",
    question: "And your mobile number?",
    hint: "In case I've a quick question about the site.",
    label: "Mobile",
    placeholder: "07123 456789",
    inputMode: "tel",
    autoComplete: "tel",
    max: 20,
  },
];

export type CheckAnswers = Record<CheckField, string>;

export const emptyAnswers = (): CheckAnswers => ({
  website: "",
  firstName: "",
  lastName: "",
  business: "",
  location: "",
  email: "",
  mobile: "",
});

/** "www.Example.co.uk/menu" → "https://www.example.co.uk/menu", or null when it isn't a web address. */
export function normaliseWebsite(raw: string): string | null {
  const value = raw.trim().replace(/\s+/g, "");
  if (!value) return null;
  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withScheme);
    const host = url.hostname.toLowerCase();
    if (!/^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(host)) return null;
    url.hostname = host;
    return url.toString().replace(/\/$/, "");
  } catch {
    return null;
  }
}

/** The address without "https://" or "www.", for showing back to people. */
export function displayWebsite(raw: string): string {
  const url = normaliseWebsite(raw);
  return (url ?? raw).replace(/^https?:\/\//, "").replace(/^www\./, "");
}

/** UK mobiles: 07… or +447…, returned as "07123 456789", or null. */
export function normaliseMobile(raw: string): string | null {
  let digits = raw.replace(/[\s()+.-]/g, "");
  if (!/^\d+$/.test(digits)) return null;
  if (digits.startsWith("0044")) digits = digits.slice(4);
  else if (digits.startsWith("44")) digits = digits.slice(2);
  if (digits.startsWith("7")) digits = `0${digits}`;
  if (!/^07\d{9}$/.test(digits)) return null;
  return `${digits.slice(0, 5)} ${digits.slice(5)}`;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** What's wrong with one answer, in a sentence, or "" when it's fine. */
export function checkAnswer(field: CheckField, raw: string): string {
  const value = raw.trim();
  const step = CHECK_STEPS.find((s) => s.field === field);
  if (!value) {
    if (field === "website") return "Type your website’s address to start.";
    if (field === "email") return "Type your email address so I can send your check.";
    if (field === "mobile") return "Type your mobile number.";
    return `Type your ${step?.label.toLowerCase() ?? "answer"} to carry on.`;
  }
  if (step && value.length > step.max) return `That’s longer than I can take. Keep it under ${step.max} characters.`;
  if (field === "website" && !normaliseWebsite(value)) return "Type a web address, like yourbusiness.co.uk.";
  if (field === "email" && !EMAIL.test(value)) return "Check the email address. It needs an @ and a domain, like you@business.co.uk.";
  if (field === "mobile" && !normaliseMobile(value)) return "Type a UK mobile number, starting 07 or +44 7.";
  return "";
}
