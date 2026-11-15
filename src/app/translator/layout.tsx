import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Traductor español-japonés",
  description: "Traduce frases al japonés con pronunciación y audio para moverte por Japón sin problemas.",
  alternates: { canonical: "/translator" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
