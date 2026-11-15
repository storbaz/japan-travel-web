import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Japón auténtico",
  description: "Experiencias locales en Japón: barrios, mercados, onsen y planes que no salen en las guías.",
  alternates: { canonical: "/authentic" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
