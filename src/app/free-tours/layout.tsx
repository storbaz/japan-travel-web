import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free tours en Japón",
  description: "Tours gratuitos en Japón con guías locales: qué incluyen, cómo reservar y qué propina se deja.",
  alternates: { canonical: "/free-tours" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
