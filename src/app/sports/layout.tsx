import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Deporte en Japón",
  description: "Béisbol, sumo, fútbol y deportes en Japón: entradas, estadios y fechas de los eventos.",
  alternates: { canonical: "/sports" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
