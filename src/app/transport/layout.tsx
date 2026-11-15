import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Transporte en Japón",
  description: "Cómo moverte por Japón: tren, metro, autobús, JR Pass y tarjetas de transporte explicados paso a paso.",
  alternates: { canonical: "/transport" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
