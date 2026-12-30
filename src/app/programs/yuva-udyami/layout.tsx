import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yuva Udyami: Young Entrepreneurs",
  description:
    "Ideathons, hackathons, HULT Prize and pre-incubation for students, by ACIC-BMU Foundation.",
  alternates: { canonical: "/programs/yuva-udyami" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
