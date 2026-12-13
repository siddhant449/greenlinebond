// Temporary progress hub while the redesign is researched and built.
// It is replaced by the real home page when the build phase starts.

const links: { group: string; items: { label: string; href: string; note: string }[] }[] = [
  {
    group: "Design direction (for approval)",
    items: [
      { label: "Art-direction board: “The seam”", href: "/research/direction/index.html", note: "Concept, palette, type, motion, and every section with its references" },
    ],
  },
  {
    group: "Prototypes",
    items: [
      { label: "WebGL stage: “The seam” (v2)", href: "/lab/webgl", note: "Scroll slowly. Sharper boards, one studio key light, no glow" },
      { label: "WebGL v1 vs v2", href: "/research/webgl/v2-before-after.jpg", note: "Left: first pass. Right: revision" },
      { label: "WebGL v2 vs photograph", href: "/research/webgl/v2-compare-photo.jpg", note: "Render beside a real plywood photo" },
    ],
  },
  {
    group: "Colour (decided: green + gold as light)",
    items: [
      { label: "Accent comparison", href: "/research/reference/colour/compare.html", note: "Gold, lime, celery and none, light and dark" },
      { label: "Category proposal", href: "/research/reference/colour/proposals/category.html", note: "Logo green, charcoal and gold" },
      { label: "Award proposal", href: "/research/reference/colour/proposals/award.html", note: "Green with a lime accent" },
      { label: "Trend proposal", href: "/research/reference/colour/proposals/trend.html", note: "Green with celery" },
    ],
  },
  {
    group: "Type (chosen: Newsreader + Geist + Geist Mono)",
    items: [
      { label: "All eight systems compared", href: "/research/reference/type/specimens/compare.html", note: "Headline, figures, Devanagari" },
      { label: "Winning system specimen", href: "/research/reference/type/specimens/a-newsreader-geist.html", note: "Light and dark" },
      { label: "Devanagari audition", href: "/research/reference/type/specimens/devanagari-audition.html", note: "Hindi tagline in 16 faces" },
    ],
  },
];

const status = [
  ["Done", "Live site audit, competitors (31 sites), Awwwards (21 winners), heroes, nav, footers, components, trends, fonts, palette, copy deck"],
  ["Waiting", "Your review of the direction board and the WebGL v2"],
  ["Next", "Your approval of the direction board, then the build"],
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F2E9] px-6 py-16 text-[#1A1E19] sm:px-12">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#585C52]">Greenline Bond redesign · work in progress</p>
        <h1 className="mt-4 text-5xl font-light tracking-tight sm:text-6xl">
          What we are building, <span className="text-[#1F5233] italic">as it happens.</span>
        </h1>

        <dl className="mt-10 grid gap-3 border-t border-[#D8D1C2] pt-6 text-sm">
          {status.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6rem_1fr] gap-4">
              <dt className="font-mono text-xs uppercase tracking-[0.08em] text-[#7D6224]">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        {links.map((g) => (
          <section key={g.group} className="mt-12">
            <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-[#585C52]">{g.group}</h2>
            <ul className="mt-4 divide-y divide-[#D8D1C2] border-y border-[#D8D1C2]">
              {g.items.map((it) => (
                <li key={it.href}>
                  <a href={it.href} className="group flex items-baseline justify-between gap-6 py-4 transition-colors hover:text-[#1F5233]">
                    <span className="text-xl">{it.label}</span>
                    <span className="text-right text-sm text-[#585C52]">{it.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
