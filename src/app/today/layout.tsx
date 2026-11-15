import type { Metadata } from "next";
import ToolExplainer from "@/components/ToolExplainer";

export const metadata: Metadata = {
  title: "Hoy en Japón",
  description: "Qué hacer hoy en Japón: eventos, clima, consejos y planes según la temporada y la ciudad que visites.",
  alternates: { canonical: "/today" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolExplainer
        title="Cómo aprovechar «Hoy en Japón»"
        paragraphs={[
          "Esta página reúne en un solo vistazo lo que necesitas para el día: la fecha y la estación, una frase útil en japonés, consejos según la temperatura y los festivales que se celebran en ese momento. Está pensada para consultarla por la mañana, antes de salir del hotel, y decidir si conviene cambiar el plan por lluvia, calor o una celebración local.",
          "Elige la ciudad en la parte superior para ajustar las recomendaciones. Si vas a pasar el día en Tokio, Kioto u Osaka, combina esta información con el planificador de rutas y el presupuesto: así puedes mover actividades de exterior a otro día sin rehacer el viaje entero.",
          "Los datos de clima son orientativos y pueden no coincidir con el parte oficial. Para decisiones importantes, como excursiones a la montaña o al aeropuerto, consulta siempre la Agencia Meteorológica de Japón (JMA) y los avisos de tu transporte.",
        ]}
      />
    </>
  );
}

