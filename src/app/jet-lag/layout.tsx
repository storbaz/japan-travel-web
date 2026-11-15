import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calculadora de jet lag",
  description: "Calcula el jet lag de tu viaje a Japón y recibe un plan para adaptarte al horario local.",
  alternates: { canonical: "/jet-lag" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
