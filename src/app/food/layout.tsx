import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comida japonesa: guía gastronómica",
  description: "Qué comer en Japón: platos típicos, konbini, ramen, sushi y opciones vegetarianas por ciudad.",
  alternates: { canonical: "/food" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
