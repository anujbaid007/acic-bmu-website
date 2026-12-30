import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Startups",
  description:
    "Startups supported by ACIC-BMU Foundation, from battery recycling and robotics to healthcare and education.",
  alternates: { canonical: "/startups" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
