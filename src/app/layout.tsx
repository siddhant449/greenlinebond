import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/providers/providers";
import { bootScript } from "@/components/sections/intro/boot-script";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Greenline Bond | Banaye Har Jod Majboot",
  description:
    "Greenline Bond is a range of furniture adhesives from Ruhi Resins and Adhesives, Ahmedabad: G3 for furniture, G6 and G9 for marine plywood, veneer and laminate, G11 for acrylic, PVC and charcoal panels.",
  applicationName: "Greenline Bond",
  openGraph: {
    title: "Greenline Bond | Banaye Har Jod Majboot",
    description:
      "Furniture adhesives from Ahmedabad, each made for a named material. First the board. Now the bond.",
    type: "website",
    locale: "en_IN",
    siteName: "Greenline Bond",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F7F2" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1510" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // next-themes writes data-theme and color-scheme on <html> before hydration.
    <html lang="en-IN" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Theme, intro and hero-stage decisions before first paint (html[data-theme], html.intro,
            html[data-seam]); see boot-script.ts. */}
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <noscript>
          {/* Without JavaScript, nothing waits for a reveal. */}
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
