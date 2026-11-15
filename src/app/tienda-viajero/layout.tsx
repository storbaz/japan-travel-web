import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tienda del viajero",
  description: "Qué comprar en Japón: souvenirs, snacks, electrónica y productos útiles para tu viaje.",
  alternates: { canonical: "/tienda-viajero" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
