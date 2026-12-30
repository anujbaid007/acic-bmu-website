import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "The team that runs ACIC-BMU Foundation and supports its startups day to day.",
  alternates: { canonical: "/about/team" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
