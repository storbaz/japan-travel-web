import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mejor época para viajar a Japón",
  description: "Clima, temporadas y multitudes mes a mes para elegir cuándo viajar a Japón.",
  alternates: { canonical: "/seasons" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
