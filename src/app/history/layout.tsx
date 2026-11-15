import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Historia de Japón",
  description: "Historia de Japón explicada para viajeros: periodos, templos y lugares clave que visitar.",
  alternates: { canonical: "/history" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
