import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Qué comer en Japón: platos por ciudad y precios",
  description: "Qué comer en Tokio, Osaka, Kioto y otras seis zonas de Japón, cuánto cuesta cada tipo de restaurante, konbini, comida vegetariana y avisos para celíacos.",
  alternates: { canonical: "/food" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
