import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentors",
  description:
    "Industry veterans, investors and domain experts who mentor startups at ACIC-BMU Foundation.",
  alternates: { canonical: "/about/mentors" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
