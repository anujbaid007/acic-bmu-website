import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Programmes", template: "%s | ACIC-BMU Foundation" },
  description:
    "Startup incubation, Yuva Udyami, Mera Business, corporate innovation and the CIF Programme at ACIC-BMU Foundation.",
  alternates: { canonical: "/programs" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
