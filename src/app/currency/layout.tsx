import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yenes a euros: conversor y tabla con el cambio de hoy",
  description: "Cuánto son 800, 1.500, 8.000 o 18.000 yenes en euros. Conversor y tabla de 100 a 1.000.000 de yenes con el cambio actualizado a diario.",
};

export default function CurrencyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
