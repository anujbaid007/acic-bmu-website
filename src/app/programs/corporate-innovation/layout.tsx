import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate Innovation",
  description:
    "Innovation programmes with industry, including the BOSCH-BMU Innovation Challenge on road safety and sustainable mobility.",
  alternates: { canonical: "/programs/corporate-innovation" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
