import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Emergencias en Japón: teléfonos y qué hacer",
  description: "Teléfonos de emergencia en Japón (110 y 119), embajadas de España, México, Argentina y Colombia, frases con audio, médicos, medicamentos y terremotos.",
  alternates: { canonical: "/emergency" },
};

export default function EmergencyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
