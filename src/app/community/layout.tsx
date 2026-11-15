import type { Metadata } from "next";
import ToolExplainer from "@/components/ToolExplainer";

export const metadata: Metadata = {
  title: "Comunidad ViajApp",
  description: "Consejos y experiencias de viajeros en Japón. Comparte tu ruta y resuelve dudas antes de salir.",
  alternates: { canonical: "/community" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolExplainer
        title="Para qué sirve la comunidad"
        paragraphs={[
          "La comunidad reúne consejos breves de personas que ya han viajado a Japón: qué hacer con el equipaje, cómo pedir en un restaurante, qué barrio elegir para dormir o qué evitar en temporada alta. Puedes leer sin cuenta y publicar cuando inicies sesión.",
          "Antes de preguntar, usa el buscador del blog y las guías de Tokio, Kioto y Osaka: muchas dudas sobre transporte, presupuesto o etiqueta ya están resueltas con detalle. Si tu pregunta es muy concreta, incluye fechas, ciudades y presupuesto para recibir respuestas útiles.",
          "No compartas datos personales, números de reserva ni documentos. Los consejos son experiencias de otros viajeros, no información oficial: confirma horarios, precios y requisitos de entrada en las fuentes del gobierno japonés o en la web del lugar.",
        ]}
      />
    </>
  );
}

