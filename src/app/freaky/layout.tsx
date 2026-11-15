import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Japón friki",
  description: "Anime, manga, gaming y cultura otaku en Japón: barrios, tiendas y experiencias imprescindibles.",
  alternates: { canonical: "/freaky" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
