import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mera Business: Women Entrepreneurs",
  description:
    "Training and mentoring that helps women start and grow micro-businesses. 800+ women trained so far.",
  alternates: { canonical: "/programs/mera-business" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
