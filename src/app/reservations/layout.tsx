import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reservas en Japón",
  description: "Qué reservar antes de viajar a Japón: restaurantes, trenes, alojamiento y actividades con antelación.",
  alternates: { canonical: "/reservations" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
