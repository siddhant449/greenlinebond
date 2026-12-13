/** Shared between the enquiry form (client) and its Server Action. Types and constants only. */

export const roles = [
  { value: "dealer", label: "Dealer" },
  { value: "distributor", label: "Distributor" },
  { value: "carpenter", label: "Carpenter or contractor" },
] as const;

export type Role = (typeof roles)[number]["value"];

export type EnquiryField = "name" | "business" | "town" | "phone" | "role" | "message";

export type EnquiryValues = Partial<Record<EnquiryField, string>>;

export type EnquiryState =
  | { status: "idle" }
  | { status: "error"; errors: Partial<Record<EnquiryField, string>>; values: EnquiryValues; at: number }
  | { status: "success"; at: number };

export const initialEnquiryState: EnquiryState = { status: "idle" };

/** The honeypot's field name: hidden from people, tempting to form-filling bots. */
export const HONEYPOT = "website";

export const limits = { name: 80, business: 120, town: 80, phone: 20, message: 1000 } as const;
