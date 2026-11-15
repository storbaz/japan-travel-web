import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vuelos a Japón",
  description: "Cómo buscar y comparar vuelos a Japón: fechas baratas, escalas, aerolíneas y equipaje.",
  alternates: { canonical: "/flights" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
