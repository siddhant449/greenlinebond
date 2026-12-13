"use client";

import { motion } from "motion/react";
import { useActionState, useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { duration, ease, reducedFade } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { sendEnquiry } from "./actions";
import { HONEYPOT, initialEnquiryState, limits, roles, type EnquiryField } from "./enquiry-types";

/**
 * Dealer enquiry form (direction 4.12, copy deck 15): underlined inputs on the green band, mono labels,
 * "I am a" as three pill radios, Send enquiry as a paper pill. Native inputs + a Server Action, so it
 * submits without JavaScript too. Errors come from the server, are tied to their fields with
 * aria-describedby, and focus moves to the first one. On success the button seats as a tick
 * (ease.seat, the one overshoot on this screen) and the success line is announced.
 */
export function EnquiryForm({ className }: { className?: string }) {
  const [state, action, pending] = useActionState(sendEnquiry, initialEnquiryState);
  const reduce = usePrefersReducedMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;

  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : {};
  const done = state.status === "success";
  // Re-key the fields per response so defaultValue / defaultChecked take the returned values.
  const at = state.status === "idle" ? 0 : state.at;

  useEffect(() => {
    if (state.status === "error") {
      const first = formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
    } else if (state.status === "success") {
      statusRef.current?.focus();
    }
  }, [state]);

  const errorCount = Object.keys(errors).length;

  return (
    <form
      ref={formRef}
      id="enquiry"
      action={action}
      noValidate
      aria-labelledby={id("title")}
      className={cn("relative scroll-mt-24", className)}
    >
      <div className="flex items-baseline justify-between gap-6 border-t border-hairline pt-3">
        <h3 id={id("title")} className="type-label text-ink">
          Dealer enquiry
        </h3>
      </div>

      {/* Form-level summary: announced once per failed submission. */}
      <p role="alert" className="type-small mt-6 text-ink empty:hidden">
        {errorCount > 0 ? `Please check ${errorCount === 1 ? "the field" : `the ${errorCount} fields`} marked below.` : ""}
      </p>

      <div key={at} className="mt-6 grid gap-x-(--gutter) gap-y-8 sm:grid-cols-2 md:[@media(max-height:820px)]:gap-y-6">
        <Field id={id("name")} name="name" label="Name" error={errors.name} defaultValue={values.name} autoComplete="name" maxLength={limits.name} />
        <Field
          id={id("business")}
          name="business"
          label="Business name"
          error={errors.business}
          defaultValue={values.business}
          autoComplete="organization"
          maxLength={limits.business}
        />
        <Field
          id={id("town")}
          name="town"
          label="Town and state"
          error={errors.town}
          defaultValue={values.town}
          autoComplete="address-level2"
          maxLength={limits.town}
        />
        <Field
          id={id("phone")}
          name="phone"
          label="Phone"
          type="tel"
          inputMode="tel"
          error={errors.phone}
          defaultValue={values.phone}
          autoComplete="tel"
          maxLength={limits.phone}
        />

        <fieldset
          className="sm:col-span-2"
          aria-invalid={errors.role ? true : undefined}
          aria-describedby={errors.role ? id("role-error") : undefined}
        >
          <legend className="type-label text-eyebrow">I am a</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {roles.map((r) => (
              <span key={r.value} className="relative inline-flex">
                <input
                  type="radio"
                  id={id(`role-${r.value}`)}
                  name="role"
                  value={r.value}
                  defaultChecked={(values.role ?? "dealer") === r.value}
                  className="peer sr-only"
                />
                <label
                  htmlFor={id(`role-${r.value}`)}
                  className={cn(
                    "relative inline-flex h-10 cursor-pointer items-center rounded-full px-4 text-[0.9375rem] font-medium",
                    "text-ink shadow-[inset_0_0_0_1px_var(--control)] transition-[background-color,color,box-shadow] duration-300 ease-ui",
                    "hover:shadow-[inset_0_0_0_1px_var(--ink)]",
                    "peer-checked:bg-ink peer-checked:text-band peer-checked:shadow-[inset_0_0_0_1px_var(--ink)]",
                    "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-focus",
                  )}
                >
                  {r.label}
                </label>
              </span>
            ))}
          </div>
          <FieldError id={id("role-error")}>{errors.role}</FieldError>
        </fieldset>

        <Field
          id={id("message")}
          name="message"
          label="Message (optional)"
          multiline
          error={errors.message}
          defaultValue={values.message}
          maxLength={limits.message}
          optional
          className="sm:col-span-2"
        />
      </div>

      {/* Honeypot: off-screen, out of the tab order and hidden from assistive tech. */}
      <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor={id(HONEYPOT)}>Leave this empty</label>
        <input id={id(HONEYPOT)} type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="mt-8 flex min-h-14 flex-wrap items-center gap-x-6 gap-y-4">
        {done ? (
          <motion.span
            aria-hidden
            className="grid size-14 place-items-center rounded-full bg-cta text-cta-ink"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={reduce ? reducedFade : { scale: { duration: duration.m, ease: ease.seat }, opacity: { duration: duration.xs, ease: ease.ui } }}
          >
            <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
              <path d="M2.5 8.5 6.5 12 13.5 4" />
            </svg>
          </motion.span>
        ) : (
          <button
            type="submit"
            className="btn btn-primary w-full sm:w-auto"
            data-size="lg"
            disabled={pending}
            aria-disabled={pending || undefined}
          >
            <span>{pending ? "Sending" : "Send enquiry"}</span>
          </button>
        )}

        <motion.p
          ref={statusRef}
          tabIndex={-1}
          role="status"
          className="type-lede text-ink outline-none"
          initial={false}
          animate={{ opacity: done ? 1 : 0 }}
          transition={reduce ? reducedFade : { duration: duration.s, ease: ease.settle, delay: done ? duration.m : 0 }}
        >
          {done ? "Received. We will be in touch." : ""}
        </motion.p>
      </div>
    </form>
  );
}

type FieldProps = {
  id: string;
  name: EnquiryField;
  label: string;
  error?: string;
  defaultValue?: string;
  multiline?: boolean;
  optional?: boolean;
  className?: string;
  type?: string;
  inputMode?: "tel" | "text";
  autoComplete?: string;
  maxLength?: number;
};

function Field({ id, name, label, error, defaultValue, multiline, optional, className, ...input }: FieldProps) {
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    defaultValue,
    required: !optional,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className: cn(
      "mt-2 block w-full rounded-[2px] border-0 border-b bg-transparent px-0 pt-1 pb-2.5 text-[1.0625rem] text-ink",
      "transition-[border-color] duration-300 ease-ui hover:border-ink focus:border-ink",
      error ? "border-ink border-b-2" : "border-control",
    ),
  };
  return (
    <div className={className}>
      <label htmlFor={id} className="type-label text-eyebrow">
        {label}
      </label>
      {/* The focus line (docs/reference/interaction, 9: Codrops text input effects): a thin gold rule
          draws from the left over the hairline while the field has focus. */}
      <span className="field-wrap relative block">
        {multiline ? (
          <textarea {...shared} rows={3} maxLength={input.maxLength} className={cn(shared.className, "resize-y")} />
        ) : (
          <input {...shared} {...input} type={input.type ?? "text"} />
        )}
        <span aria-hidden="true" className="field-line" />
      </span>
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}

function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="type-small mt-2 flex items-start gap-2 text-ink">
      <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-eyebrow" />
      {children}
    </p>
  );
}
