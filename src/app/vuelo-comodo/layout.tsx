import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vuelo cómodo a Japón",
  description: "Trucos para volar cómodo a Japón: asientos, equipaje, escalas, hidratación y jet lag.",
  alternates: { canonical: "/vuelo-comodo" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
