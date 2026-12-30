import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CIF Programme",
  description:
    "Support for community innovators solving local problems with technology, at ACIC-BMU Foundation.",
  alternates: { canonical: "/programs/cif" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
