"use client";

import { animate, motion } from "motion/react";
import { useActionState, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { duration, ease, reducedFade } from "@/lib/motion";
import { useCompact } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { sendEnquiry } from "./actions";
import styles from "./closing.module.css";
import { HONEYPOT, initialEnquiryState, limits, roles, type EnquiryField } from "./enquiry-types";

/** In-page links that lead to the dealer form; following one opens it (compact). */
const FORM_LINKS = new Set(["#enquiry", "#dealers", "#contact"]);

/**
 * Dealer enquiry form (direction 4.12, copy deck 15): underlined inputs on the green band, mono labels,
 * "I am a" as three pill radios, Send enquiry as a paper pill. Native inputs + a Server Action, so it
 * submits without JavaScript too. Errors come from the server, are tied to their fields with
 * aria-describedby, and focus moves to the first one. On success the button seats as a tick
 * (ease.seat, the one overshoot on this screen) and the success line is announced.
 *
 * Compact (phones, upright tablets; docs/design/mobile.md 11): the form waits behind a disclosure, a
 * "Dealer enquiry" button (aria-expanded, aria-controls) that opens it in place, its height growing
 * from 0 (0.45 s ease.settle; closing 0.3 s ease.exit; reduced motion: no height animation, a 0.2 s
 * fade). Following a link to the form (#enquiry, #dealers, #contact) opens it, and so does any
 * response from the server, so an error or the success line is never folded away. The closed state
 * is CSS (closing.module.css), so the server HTML is already folded on a phone and open on a desktop;
 * without JavaScript the form simply stays open.
 */
export function EnquiryForm({ className }: { className?: string }) {
  const [state, action, pending] = useActionState(sendEnquiry, initialEnquiryState);
  const reduce = usePrefersReducedMotion();
  const compact = useCompact();
  const formRef = useRef<HTMLFormElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;

  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : {};
  const done = state.status === "success";
  // Re-key the fields per response so defaultValue / defaultChecked take the returned values.
  const at = state.status === "idle" ? 0 : state.at;

  // The disclosure. `open` is what the button says; `folding` keeps the body shown while it closes.
  const [open, setOpen] = useState(false);
  const [folding, setFolding] = useState(false);
  const run = useRef(0);
  // Every server response opens the form (adjusting state while rendering, not in an effect, so the
  // fields are already shown when the focus effect below moves to the first error).
  const [seenAt, setSeenAt] = useState(0);
  if (at !== seenAt) {
    setSeenAt(at);
    if (at) {
      setOpen(true);
      setFolding(false);
    }
  }

  // Opening, on compact: grow from 0 to the body's height, then hand the height back to the layout.
  useLayoutEffect(() => {
    const el = bodyRef.current;
    if (!el || !open || !compact) return;
    const me = ++run.current;
    if (reduce) {
      const fade = animate(el, { opacity: [0, 1] }, reducedFade);
      return () => fade.stop();
    }
    el.style.overflow = "clip";
    el.style.height = "0px";
    const grow = animate(el, { height: [0, el.scrollHeight] }, { duration: duration.m, ease: ease.settle });
    grow.then(() => {
      if (run.current !== me) return;
      el.style.height = "";
      el.style.overflow = "";
    });
    return () => {
      grow.stop();
      el.style.height = "";
      el.style.overflow = "";
    };
  }, [open, compact, reduce]);

  const toggle = () => {
    if (!open) {
      setFolding(false);
      setOpen(true);
      return;
    }
    setOpen(false);
    const el = bodyRef.current;
    if (!el || !compact || reduce) return;
    // Closing: fold to 0 (0.3 s ease.exit), then hide (data-open off).
    const me = ++run.current;
    setFolding(true);
    el.style.overflow = "clip";
    animate(el, { height: [el.offsetHeight, 0] }, { duration: duration.s, ease: ease.exit }).then(() => {
      if (run.current !== me) return;
      el.style.height = "";
      el.style.overflow = "";
      setFolding(false);
    });
  };

  // Links to the form open it: the CTA's "Become a dealer", the header's, the footer's, "Contact".
  // Listening on the document catches them before or after Lenis takes over the anchor scroll.
  useEffect(() => {
    const show = () => {
      run.current++;
      setFolding(false);
      setOpen(true);
    };
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a[href^='#']") : null;
      if (link && FORM_LINKS.has(link.getAttribute("href") ?? "")) show();
    };
    const onHash = () => {
      if (FORM_LINKS.has(window.location.hash)) show();
    };
    // Arriving with the hash already in the address (a shared link): open once mounted.
    const arrival = requestAnimationFrame(onHash);
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHash);
    return () => {
      cancelAnimationFrame(arrival);
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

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
      {/* Wider screens: the label row. It names the form (aria-labelledby reads it even while compact
          hides it), so the disclosure below needs no id of its own. */}
      <div className="flex items-baseline justify-between gap-6 border-t border-hairline pt-3 compact:hidden">
        <h3 id={id("title")} className="type-label text-ink">
          Dealer enquiry
        </h3>
      </div>

      {/* Compact: the disclosure. */}
      <h3 className="roomy:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id("body")}
          onClick={toggle}
          className={cn(
            "group flex w-full items-center justify-between gap-6 border-y border-hairline py-4 text-left",
            "transition-colors duration-300 ease-ui",
          )}
        >
          <span className="font-display text-[clamp(26px,4.6vw,36px)] leading-[1.1] font-light tracking-[-0.015em] text-ink">
            Dealer enquiry
          </span>
          <span
            aria-hidden="true"
            className="relative grid size-11 shrink-0 place-items-center rounded-full shadow-[inset_0_0_0_1px_var(--control)] transition-shadow duration-300 ease-ui group-aria-expanded:shadow-[inset_0_0_0_1px_var(--ink)]"
          >
            <span className="absolute h-px w-3.5 bg-ink" />
            <span className="absolute h-3.5 w-px bg-ink transition-transform duration-450 ease-settle group-aria-expanded:rotate-90 motion-reduce:transition-none" />
          </span>
        </button>
      </h3>

      <div id={id("body")} ref={bodyRef} className={styles.enquiryBody} data-open={open || folding ? "" : undefined}>
      {/* Form-level summary: announced once per failed submission. */}
      <p role="alert" className="type-small mt-6 text-ink empty:hidden">
        {errorCount > 0 ? `Please check ${errorCount === 1 ? "the field" : `the ${errorCount} fields`} marked below.` : ""}
      </p>

      <div key={at} className={cn("mt-6 grid gap-x-(--gutter) gap-y-8 sm:grid-cols-2 md:[@media(max-height:820px)]:gap-y-6", styles.fields)}>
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
                    "relative inline-flex h-10 cursor-pointer items-center rounded-full px-4 text-[0.9375rem] font-medium compact:h-12",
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

      <div className={cn("mt-8 flex min-h-14 flex-wrap items-center gap-x-6 gap-y-4", styles.submitRow)}>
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
      // Compact: at least 48 px to press (the field, not only its line).
      "mt-2 block w-full rounded-[2px] border-0 border-b bg-transparent px-0 pt-1 pb-2.5 text-[1.0625rem] text-ink compact:min-h-12",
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
          <textarea {...shared} rows={3} maxLength={input.maxLength} className={cn(shared.className, "resize-y", styles.message)} />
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
