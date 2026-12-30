import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Board Members",
  description:
    "The board members guiding ACIC-BMU Foundation.",
  alternates: { canonical: "/about/board" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
