import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cultura japonesa",
  description: "Tradiciones, etiqueta y costumbres japonesas para viajar con respeto y entender el país.",
  alternates: { canonical: "/culture" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
