import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Startup Incubation & Government Schemes",
  description:
    "Incubation, mentoring and funding support for startups, including the Startup India Seed Fund Scheme, GENESIS and SAMRIDH.",
  alternates: { canonical: "/programs/incubation" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
