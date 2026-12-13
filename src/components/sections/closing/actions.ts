"use server";

import {
  HONEYPOT,
  limits,
  roles,
  type EnquiryField,
  type EnquiryState,
  type EnquiryValues,
  type Role,
} from "./enquiry-types";

/**
 * Dealer enquiry (copy deck 15). A Server Action is a public POST endpoint, so everything is
 * validated here regardless of what the browser checked.
 *
 * TODO(business): choose where enquiries go before launch, then replace `deliver` below:
 *   - email (e.g. Resend / SES / SMTP to info@greenlinedecor.com or a greenlinebond address), or
 *   - a CRM (e.g. Zoho, HubSpot, LeadSquared) via its API.
 * Also decide: reply time shown to the dealer, a privacy page linked under the form, and rate
 * limiting (per IP / phone) once the endpoint really sends something.
 * Until then the submission is only logged on the server and the visitor is told it was received.
 */
export async function sendEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: people never see this field. A filled one is a bot; answer as if all went well
  // so it learns nothing, and do not log what it sent.
  const trap = formData.get(HONEYPOT);
  if (typeof trap === "string" && trap.trim() !== "") {
    console.info("[enquiry] honeypot filled; submission dropped");
    return { status: "success", at: Date.now() };
  }

  const values: EnquiryValues = {
    name: text(formData, "name", limits.name),
    business: text(formData, "business", limits.business),
    town: text(formData, "town", limits.town),
    phone: text(formData, "phone", limits.phone),
    role: text(formData, "role", 20),
    message: text(formData, "message", limits.message),
  };

  const errors: Partial<Record<EnquiryField, string>> = {};
  const role = roles.find((r) => r.value === values.role)?.value as Role | undefined;

  if (!values.name || values.name.length < 2) errors.name = "Please enter your name.";
  // A carpenter may not trade under a business name; dealers and distributors do.
  if (role !== "carpenter" && !values.business) errors.business = "Please enter your business name.";
  if (!values.town || values.town.length < 2) errors.town = "Please enter your town and state.";
  const phone = normalisePhone(values.phone ?? "");
  if (!values.phone) errors.phone = "Please enter a phone number.";
  else if (!phone) errors.phone = "Please enter a 10-digit phone number with its area code, for example 95125 33333.";
  if (!role) errors.role = "Please choose one.";
  if ((formData.get("message")?.toString().length ?? 0) > limits.message)
    errors.message = `Please keep the message under ${limits.message} characters.`;

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values, at: Date.now() };
  }

  await deliver({
    name: values.name!,
    business: values.business ?? "",
    town: values.town!,
    phone: phone!,
    role: role!,
    message: values.message ?? "",
  });

  return { status: "success", at: Date.now() };
}

type Enquiry = { name: string; business: string; town: string; phone: string; role: Role; message: string };

/** TODO(business): send to the chosen recipient (email or CRM). For now: a server log only. */
async function deliver(enquiry: Enquiry) {
  console.info("[enquiry] received (not sent anywhere yet: recipient to be chosen)", {
    ...enquiry,
    receivedAt: new Date().toISOString(),
  });
}

/** A trimmed, length-capped string, or undefined when empty. Control characters are dropped. */
function text(formData: FormData, key: string, max: number) {
  const raw = formData.get(key);
  if (typeof raw !== "string") return undefined;
  const clean = raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  return clean ? clean.slice(0, max) : undefined;
}

/**
 * Indian numbers: 10 digits (a mobile, or a landline with its STD code), optionally prefixed
 * +91, 91 or 0. Returns +91XXXXXXXXXX, or null.
 */
function normalisePhone(input: string) {
  const digits = input.replace(/[\s\-().]/g, "").replace(/^\+/, "");
  if (!/^\d+$/.test(digits)) return null;
  const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits.length === 11 && digits.startsWith("0") ? digits.slice(1) : digits;
  return /^[2-9]\d{9}$/.test(local) ? `+91${local}` : null;
}
