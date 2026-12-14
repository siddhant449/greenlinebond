import { Button } from "@/components/ui/button";
import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { Label } from "@/components/ui/label";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { address, footerGroups, footerTagline, legalLine, social, whatsappPrefill } from "@/data/closing";
import { contact, sectionIds } from "@/data/site";
import { CloseHeadline } from "./closing/close-headline";
import styles from "./closing/closing.module.css";
import { CtaReveal } from "./closing/cta-reveal";
import { EnquiryForm } from "./closing/enquiry-form";
import { FooterUncover } from "./closing/footer-uncover";
import { Magnetic } from "./closing/magnetic";

// [CONFIRM: WhatsApp number] contact.whatsappHref in src/data/site.ts is a placeholder (the phone line).
const whatsappHref = `${contact.whatsappHref}?text=${encodeURIComponent(whatsappPrefill)}`;

/** Footer links on touch screens: each at least 44 × 44 px (the lists drop their spacing to match); a
 * label that wraps keeps 8 px above and below, so two wrapped links never read as one. */
const touchRow = "touch:inline-flex touch:min-h-11 touch:min-w-11 touch:items-center touch:py-2";

/**
 * 12. Closing CTA + footer (copy deck 15–16).
 *
 * The CTA is a sienna canvas, one screen: the Devanagari line and "A joint takes / two sides." closing
 * in, the sentence, two magnetic buttons and the WhatsApp line on the left; the dealer enquiry form
 * (Server Action) on the right; the canvas's light leans toward a fine pointer (Chapter `lean`). It scrolls away over the footer (FooterUncover: green band, tagline and
 * four link columns, the legal row, and the wordmark cut by the bottom edge, lit gold under the pointer).
 *
 * Compact (phones, upright tablets; docs/design/mobile.md 11): the CTA as it is, in one column; the
 * form folded behind its "Dealer enquiry" disclosure (enquiry-form.tsx). The footer's link groups
 * become a two-by-two grid on a phone and four columns on an upright tablet (Products, Greenline
 * Bond, For the trade, Follow: Follow steps out of Contact to make the fourth), the contact block
 * full width under them, the wordmark across the foot; on touch its light sweeps once, scrubbed by
 * the uncover (footer-uncover.tsx). The magnetic pull is fine-pointer only, so touch gets none.
 */
export function Closing() {
  return (
    <div id={sectionIds.contact} className="relative">
      {/* The CTA canvas. Its wrapper carries the page ground, so it covers the footer while it
          scrolls away (FooterUncover). */}
      <div className="relative z-10 bg-ground pb-(--chapter-gap)">
        <Chapter
          id="dealers"
          chapter="sienna"
          labelledBy="contact-title"
          lean
          className={`compact:[--chapter-pad:clamp(56px,7svh,88px)] ${styles.dealers}`}
        >
          <ChapterHead
            index="12"
            name="For dealers and distributors"
            context={
              // The line is 16 px tall: an invisible hit area takes the link to 48 px for a finger.
              <a
                href={contact.phoneHref}
                className="relative transition-colors duration-300 ease-ui after:absolute after:-inset-x-2 after:-inset-y-4 after:content-[''] hover:text-ink"
              >
                {contact.phoneDisplay}
              </a>
            }
          />
          <div className="mt-8 grid-page items-start gap-y-14 compact:gap-y-10">
            {/* Wider screens: the column runs the form's height, the actions at its foot level with Send enquiry. */}
            <div className="col-span-full md:col-span-4 md:pr-4 lg:col-span-6 lg:pr-0 compact:col-span-full compact:pr-0 roomy:flex roomy:flex-col roomy:self-stretch">
              <Reveal y={16}>
                <p lang="hi" className="type-deva text-accent-text" style={{ fontSize: "clamp(22px, 2.2vw, 36px)" }}>
                  चलो जोड़े मजबूती से
                </p>
              </Reveal>
              {/* The close (Northeast Tomato's closing line, its halves meeting from opposite edges). */}
              <CloseHeadline
                id="contact-title"
                className="mt-3 flex flex-col font-display text-[clamp(44px,5.6vw,112px)] leading-[0.98] font-light tracking-[-0.035em] compact:w-fit compact:text-[clamp(44px,8.4vw,80px)]"
              />
              <Reveal delay={0.16}>
                <p className="type-body mt-8 max-w-[46ch] text-ink-2">
                  Come, let’s bond with strength: we bring the adhesive and a plant that can make 51 tons of it a
                  day, you bring the market you know, and it starts when you tell us where you trade.
                </p>
              </Reveal>
              {/* The actions play on their own trigger, not after the headline (cta-reveal.tsx). */}
              <CtaReveal className="roomy:mt-auto roomy:pt-8">
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap roomy:mt-0">
                  <Magnetic className="w-full sm:w-auto">
                    <Button href="#enquiry" arrow size="lg" className="w-full sm:w-auto">
                      Become a dealer
                    </Button>
                  </Magnetic>
                  <Magnetic className="w-full sm:w-auto">
                    <Button href={contact.phoneHref} variant="secondary" size="lg" className="w-full sm:w-auto">
                      Call {contact.phoneDisplay}
                    </Button>
                  </Magnetic>
                </div>
                {/* [CONFIRM: WhatsApp number] Copy deck 15's prompt; the link uses the placeholder number. */}
                <p className="type-small mt-6 text-ink-2">
                  Or{" "}
                  <TextLink href={whatsappHref} target="_blank" rel="noopener noreferrer" arrow>
                    message us on WhatsApp
                  </TextLink>
                </p>
                {/* [CONFIRM: buyer routing] Copy deck 15's line for buyers ("Buying for a job, not for a
                    shop…") stays out until the business confirms it can point buyers to dealers. */}
              </CtaReveal>
            </div>

            <Reveal delay={0.2} className="col-span-full md:col-span-4 lg:col-span-5 lg:col-start-8 compact:col-span-full">
              <EnquiryForm />
            </Reveal>
          </div>
        </Chapter>
      </div>

      <FooterUncover className="ground-band bg-grad-green">
        <div className={`container-page pt-16 md:pt-24 compact:pt-12 compact:md:pt-16 ${styles.footerTop}`}>
          <div className="grid-page gap-y-12 border-t border-hairline pt-8 compact:gap-y-8">
            <div className="col-span-full lg:col-span-3">
              <p className="font-display text-[1.75rem] leading-[1.1] font-normal tracking-[-0.02em] text-ink">
                {footerTagline.line}
              </p>
              <Label className="mt-3 block">{footerTagline.gloss}</Label>
            </div>

            <nav
              aria-label="Footer"
              className="col-span-full grid grid-cols-2 gap-x-(--gutter) gap-y-10 md:grid-cols-[1.15fr_0.8fr_0.85fr_1.4fr] lg:col-span-9 compact:gap-y-8 compact:md:grid-cols-4"
            >
              {footerGroups.map((g) => (
                <div key={g.title}>
                  <h2 className="type-label text-eyebrow">{g.title}</h2>
                  <ul className="type-small mt-4 space-y-2 touch:mt-2 touch:space-y-0">
                    {g.links.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          className={`${touchRow} bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat text-ink-2 transition-[color,background-size] duration-450 ease-settle hover:bg-[length:100%_1px] hover:text-ink motion-reduce:transition-colors`}
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Compact: Follow is its own group, the fourth cell of the grid (it sits under Contact below). */}
              <div className="roomy:hidden">
                <h2 className="type-label text-eyebrow">Follow</h2>
                <ul className="type-small mt-4 space-y-2 touch:mt-2 touch:space-y-0">
                  {social.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${touchRow} text-ink-2 transition-colors duration-300 ease-ui hover:text-ink`}
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 md:col-span-1 compact:col-span-full compact:border-t compact:border-hairline compact:pt-8">
                <h2 className="type-label text-eyebrow">Contact</h2>
                {/* Upright tablets: the address beside the phone, mail and WhatsApp lines. */}
                <address className="type-small mt-4 space-y-2 text-ink-2 not-italic compact:md:grid compact:md:grid-cols-2 compact:md:gap-x-(--gutter) compact:md:gap-y-2 compact:md:space-y-0 touch:space-y-0 touch:compact:md:gap-y-0">
                  <p className="compact:md:row-span-3 touch:pb-2">
                    {address.name},
                    {address.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                  <p>
                    <a href={contact.phoneHref} className={`${touchRow} transition-colors duration-300 ease-ui hover:text-ink`}>
                      {contact.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    {/* [CONFIRM: keep the greenlinedecor.com address or move to a greenlinebond one] */}
                    <a href={`mailto:${contact.email}`} className={`${touchRow} break-all transition-colors duration-300 ease-ui hover:text-ink`}>
                      {contact.email}
                    </a>
                  </p>
                  <p>
                    {/* [CONFIRM: WhatsApp number] */}
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${touchRow} transition-colors duration-300 ease-ui hover:text-ink`}
                    >
                      WhatsApp
                    </a>
                  </p>
                </address>
                <ul className="type-small mt-6 flex gap-4 compact:hidden touch:mt-2" aria-label="Follow">
                  {social.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${touchRow} text-ink-2 transition-colors duration-300 ease-ui hover:text-ink`}
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>

          {/* Legal row. [CONFIRM: legal line, see src/data/closing.ts] [CONFIRM: privacy page, needed once the form goes live] */}
          <div className={`type-label mt-16 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-hairline pt-4 text-ink-2 compact:mt-10 ${styles.legal}`}>
            <p>{legalLine}</p>
          </div>
        </div>
      </FooterUncover>
    </div>
  );
}
