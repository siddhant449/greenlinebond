import type { Metadata } from "next";
import MacroLab from "./MacroLab";

// Lab route for the macro still library (docs/reference/macro/README.md).
// Used by scripts/macro/render-macro.mjs. Not linked from anywhere; not indexed.
export const metadata: Metadata = {
  title: "Lab: macro stills",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <MacroLab />;
}
