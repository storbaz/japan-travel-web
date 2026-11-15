import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Qué comprar antes de volver",
  description: "Souvenirs y productos que merece la pena comprar antes de volver de Japón, con precios orientativos.",
  alternates: { canonical: "/forgot-to-buy" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
