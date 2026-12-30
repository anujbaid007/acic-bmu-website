import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Hackathons, ideathons, bootcamps and graduation ceremonies at ACIC-BMU Foundation.",
  alternates: { canonical: "/events" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
