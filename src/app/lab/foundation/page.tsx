import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { Header } from "@/components/site/header";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Eyebrow, Label } from "@/components/ui/label";
import { SectionShell, type Ground } from "@/components/ui/section-shell";
import { TextLink } from "@/components/ui/text-link";
import { ThemeLine } from "@/components/ui/theme-toggle";
import { duration, ease, stagger } from "@/lib/motion";
import { FilterChipDemo, MotionDemos } from "./demos";

export const metadata: Metadata = {
  title: "Lab: foundation",
  robots: { index: false, follow: false },
};

const colourTokens = [
  ["--ground", "paper"],
  ["--surface", "cards, range"],
  ["--elevated", "menus, inputs"],
  ["--ink", "text"],
  ["--ink-2", "secondary text"],
  ["--hairline", "rules (decorative)"],
  ["--control", "3:1 UI borders"],
  ["--brand", "fields only"],
  ["--brand-text", "green that is read"],
  ["--cta", "primary fill"],
  ["--cta-hover", "fill wipe"],
  ["--band", "green band"],
  ["--band-label", "labels on green"],
  ["--accent", "gold marks"],
  ["--accent-text", "gold small type"],
  ["--stage", "hero stage"],
  ["--film", "film stage"],
] as const;

const typeRoles = [
  ["type-display-xl", "Greenline Bond", "Newsreader 300 · clamp(48 → 144)"],
  ["type-display", "First the board. <em>Now the bond.</em>", "Newsreader 300 · clamp(44 → 112)"],
  ["type-h2", "The part <em>between</em> the parts.", "Newsreader 300 (400 < 525 px) · clamp(32 → 64)"],
  ["type-statement", "The surface gets the compliments, <em>the thin line of adhesive</em> beneath it does the work.", "Newsreader 300 / 350 dark · clamp(28 → 52)"],
  ["type-figure", "51 · 7,000 · 2–3 · 24", "Newsreader 300, lining tabular · clamp(36 → 72)"],
  ["type-h3", "G9 Advanced Waterproof Adhesive", "Geist 500 · 22 → 28"],
  ["type-lede", "Every adhesive in the range is made for a named material.", "Geist 400 · 17 → 21"],
  ["type-body", "Clear dust and grease from the surface: wood, particle board or MDF. Stir the adhesive, then spread it evenly on both surfaces.", "Geist 400 · 16 / 1.55"],
  ["type-small", "Full strength in 24 hours for G3, G6, G9 and G11.", "Geist 400 · 14"],
  ["type-label", "03 · Story · Est. Ahmedabad", "Geist Mono 500 · 12 · +0.08em"],
] as const;

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-16 first:mt-10">
      <Label as="h2" tone="ink" className="mb-5 block">
        {title}
      </Label>
      {children}
    </div>
  );
}

function ThemePanel({ theme }: { theme: "light" | "dark" }) {
  return (
    <div data-theme={theme} className="ground-paper p-6 md:p-8">
      <div className="flex items-center justify-between">
        <Label tone="ink">{theme}</Label>
        <Logo className="h-12 w-auto" />
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
        {colourTokens.map(([token, use]) => (
          <li key={token} className="flex items-center gap-3">
            <span
              className="size-9 shrink-0 rounded-full shadow-[inset_0_0_0_1px_var(--hairline)]"
              style={{ background: `var(${token})` }}
            />
            <span className="min-w-0">
              <span className="block font-mono text-[0.75rem] text-ink">{token}</span>
              <span className="block text-[0.75rem] text-ink-2">{use}</span>
            </span>
          </li>
        ))}
        <li className="col-span-full mt-2 flex items-center gap-3">
          <span className="h-2 w-40 rounded-full" style={{ background: "var(--gold-light)" }} />
          <span className="font-mono text-[0.75rem] text-ink">--gold-light (light only, never a fill)</span>
        </li>
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button arrow>See the range</Button>
        <Button variant="secondary">Become a dealer</Button>
        <TextLink href="#" arrow>
          Our story
        </TextLink>
      </div>
      <p className="type-h2 mt-8">
        The part <em className="text-brand-text">between</em> the parts.
      </p>
      <p className="type-statement mt-4 text-ink-2">Statement weight steps up in dark.</p>
    </div>
  );
}

function GroundSample({ ground, note }: { ground: Ground; note: string }) {
  return (
    <div className={`ground-${ground} p-6`}>
      <div className="flex items-baseline justify-between gap-4">
        <Eyebrow>{ground}</Eyebrow>
        <Logo className="h-8 w-auto" />
      </div>
      <div className="mt-3 h-px bg-hairline" />
      <p className="type-h2 mt-6">
        A joint takes <em>two sides</em>.
      </p>
      <p className="mt-3 text-ink-2">{note}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button size="sm" arrow>
          Primary
        </Button>
        <Button size="sm" variant="secondary">
          Secondary
        </Button>
      </div>
    </div>
  );
}

export default function FoundationLab() {
  return (
    <>
      <Header />
      <main id="main" className="pt-[var(--header-h)]">
        <SectionShell id="lab-intro" index="00" name="Foundation" context="Style guide">
          <h1 className="type-display mt-6">
            Tokens, type, <em>motion</em>.
          </h1>
          <p className="type-lede mt-6 max-w-[56ch] text-ink-2">
            Everything section agents build from: src/app/globals.css, src/lib/motion.ts and src/components/ui. Use the
            header toggle to see the circle wipe; the two panels below are pinned to each theme.
          </p>
          <ThemeLine className="mt-6" />

          <Block title="Colour · both themes">
            <div className="grid gap-px bg-hairline lg:grid-cols-2">
              <ThemePanel theme="light" />
              <ThemePanel theme="dark" />
            </div>
          </Block>

          <Block title="Section grounds (tokens remap inside)">
            <div className="grid gap-px md:grid-cols-2">
              <GroundSample ground="paper" note="Ground: 65–75% of the page." />
              <GroundSample ground="surface" note="Range and market." />
              <GroundSample ground="band" note="Benefits and the closing sheet. Green in both themes." />
              <GroundSample ground="stage" note="Hero stage. Dark in both themes." />
              <GroundSample ground="film" note="Film. #141613 in both themes." />
            </div>
          </Block>

          <Block title="Type scale">
            <ul className="divide-y divide-hairline border-y border-hairline">
              {typeRoles.map(([cls, sample, spec]) => (
                <li key={cls} className="grid gap-2 py-6 lg:grid-cols-[14rem_1fr] lg:gap-8">
                  <div>
                    <span className="block font-mono text-[0.8125rem] text-ink">{cls}</span>
                    <span className="block text-[0.8125rem] text-ink-2">{spec}</span>
                  </div>
                  <p className={`${cls} min-w-0 break-words`} dangerouslySetInnerHTML={{ __html: sample }} />
                </li>
              ))}
              <li className="grid gap-2 py-6 lg:grid-cols-[14rem_1fr] lg:gap-8">
                <div>
                  <span className="block font-mono text-[0.8125rem] text-ink">type-deva</span>
                  <span className="block text-[0.8125rem] text-ink-2">Noto Serif Devanagari 300 · lang=&quot;hi&quot;</span>
                </div>
                <p lang="hi" className="type-deva">
                  चलो जोड़े मजबूती से
                </p>
              </li>
              <li className="grid gap-2 py-6 lg:grid-cols-[14rem_1fr] lg:gap-8">
                <div>
                  <span className="block font-mono text-[0.8125rem] text-ink">text-gold-light</span>
                  <span className="block text-[0.8125rem] text-ink-2">Hero italic and footer glint only</span>
                </div>
                <div className="ground-stage -mx-2 px-4 py-4">
                  <p className="type-h2">
                    First the board. <em className="text-gold-light">Now the bond.</em>
                  </p>
                </div>
              </li>
            </ul>
          </Block>

          <Block title="Buttons, links, chips, labels">
            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" arrow>
                Become a dealer
              </Button>
              <Button arrow>View G9</Button>
              <Button size="sm">Enquire</Button>
              <Button variant="secondary" size="lg">
                Call +91 95125 33333
              </Button>
              <Button variant="secondary" arrow>
                Play film
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-8">
              <TextLink href="#">Products</TextLink>
              <TextLink href="#" arrow>
                Our story
              </TextLink>
              <TextLink href="#" bare>
                Bare (nav)
              </TextLink>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              <Chip>Marine ply · veneer · laminate</Chip>
              <Chip>Bond in 2–3 h</Chip>
              <Chip>1 to 60 kg</Chip>
              <Chip>Full strength in 24 h</Chip>
            </div>
            <FilterChipDemo />
            <div className="mt-8 flex flex-wrap items-baseline gap-8">
              <Eyebrow>Eyebrow · gold text</Eyebrow>
              <Label>Muted label</Label>
              <Label tone="ink">Ink label</Label>
            </div>
          </Block>

          <Block title="Motion">
            <dl className="grid gap-x-8 gap-y-2 font-mono text-[0.8125rem] sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(ease).map(([name, curve]) => (
                <div key={name} className="flex justify-between gap-4 border-b border-hairline py-2">
                  <dt className="text-ink">ease.{name}</dt>
                  <dd className="text-ink-2">{curve.join(", ")}</dd>
                </div>
              ))}
              {Object.entries(duration).map(([name, s]) => (
                <div key={name} className="flex justify-between gap-4 border-b border-hairline py-2">
                  <dt className="text-ink">duration.{name}</dt>
                  <dd className="text-ink-2">{s} s</dd>
                </div>
              ))}
              {Object.entries(stagger).map(([name, s]) => (
                <div key={name} className="flex justify-between gap-4 border-b border-hairline py-2">
                  <dt className="text-ink">stagger.{name}</dt>
                  <dd className="text-ink-2">{s} s</dd>
                </div>
              ))}
            </dl>
            <MotionDemos />
          </Block>

          <Block title="Logo">
            <div className="grid gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-4">
              <div data-theme="light" className="ground-paper grid place-items-center p-10">
                <Logo className="w-40" />
              </div>
              <div data-theme="dark" className="ground-paper grid place-items-center p-10">
                <Logo className="w-40" />
              </div>
              <div className="ground-band grid place-items-center p-10">
                <Logo className="w-40" />
              </div>
              <div className="ground-stage grid place-items-center p-10">
                <Logo className="w-40" />
              </div>
            </div>
          </Block>
        </SectionShell>

        <SectionShell id="lab-band" ground="band" index="01" name="Section shell" context="Band ground">
          <h2 className="type-h2 mt-6">
            Water, deadlines, <em>termites</em>.
          </h2>
        </SectionShell>
        <SectionShell id="lab-surface" ground="surface" index="02" name="Section shell" context="Surface ground">
          <h2 className="type-h2 mt-6">A range you can keep in your head.</h2>
        </SectionShell>
      </main>
    </>
  );
}
