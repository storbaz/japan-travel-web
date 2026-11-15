import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Planificador de viaje a Japón",
  description: "Organiza tu itinerario a Japón día a día: ciudades, duración, presupuesto y transporte en una sola ruta.",
  alternates: { canonical: "/trip-planner" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
