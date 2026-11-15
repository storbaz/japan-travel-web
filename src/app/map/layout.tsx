import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mapa de Japón",
  description: "Mapa interactivo con los lugares imprescindibles de Japón: Tokio, Kioto, Osaka y más destinos.",
  alternates: { canonical: "/map" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
