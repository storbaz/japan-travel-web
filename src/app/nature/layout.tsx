import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Naturaleza en Japón",
  description: "Parques, montañas y rutas naturales en Japón: cuándo ir, cómo llegar y qué llevar.",
  alternates: { canonical: "/nature" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
