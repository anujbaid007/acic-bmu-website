import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Steering Committee",
  description:
    "The industry leaders and academicians who give ACIC-BMU Foundation strategic direction.",
  alternates: { canonical: "/about/steering-committee" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
