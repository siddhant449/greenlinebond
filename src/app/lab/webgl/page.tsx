import type { Metadata } from "next";
import LabStage from "./LabStage";

// Throwaway lab route for the WebGL stage spike (docs/reference/webgl/README.md).
// Not linked from anywhere; not indexed.
export const metadata: Metadata = {
  title: "Lab: WebGL bond stage",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LabStage />;
}
