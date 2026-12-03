// Pure logic behind the enquiry form, kept free of React and imports so it can be unit tested with plain Node.

export type Fields = { name: string; company: string; email: string; phone: string; service: string; description: string };
export type Errors = Partial<Record<keyof Fields, string>>;

export const emptyFields: Fields = { name: "", company: "", email: "", phone: "", service: "", description: "" };

export function validateEnquiry(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  if (!f.email.trim() && !f.phone.trim()) e.email = "Give us an email or a phone number so we can reply.";
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "That email doesn't look right, for example name@company.com.";
  if (f.phone && f.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a 10-digit phone number.";
  if (!f.service) e.service = "Choose a service, or 'Not sure yet'.";
  if (f.description.trim().length < 10) e.description = "Tell us a little about the project (a sentence is enough).";
  return e;
}

export const enquiryMessage = (f: Fields) =>
  `New enquiry from the website\nName: ${f.name}\nCompany: ${f.company || "-"}\nEmail: ${f.email || "-"}\nPhone: ${f.phone || "-"}\nService: ${f.service}\nProject: ${f.description}`;

// The ?service= value from the URL is only used when it names a real service, so a crafted link cannot put its own text in the form.
export const pickService = (raw: string | null, allowed: readonly string[]) => (raw && allowed.includes(raw) ? raw : "");

// WhatsApp links. The message is always URL-encoded, so nothing typed in the form can change the link's target or parameters.
export const waAppLink = (phone: string, text: string) => `whatsapp://send?phone=${phone}&text=${encodeURIComponent(text)}`;
export const waWebLink = (phone: string, text: string) => `https://web.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;
