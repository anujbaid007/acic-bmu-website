import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "About Us", template: "%s | ACIC-BMU Foundation" },
  description:
    "ACIC-BMU Foundation is an Atal Community Innovation Centre at BML Munjal University, supported by Atal Innovation Mission, NITI Aayog. Our vision, mission and facilities.",
  alternates: { canonical: "/about" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
