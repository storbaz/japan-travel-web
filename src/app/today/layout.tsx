import type { Metadata } from "next";
import ToolExplainer from "@/components/ToolExplainer";
import ToolGuide from "@/components/ToolGuide";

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
          "Si compartes tu ubicación, la página muestra el tiempo de donde estás y ajusta las ideas. Si vas a pasar el día en Tokio, Kioto u Osaka, combina esta información con el planificador de rutas y el presupuesto: así puedes mover actividades de exterior a otro día sin rehacer el viaje entero.",
          "Los datos de clima son orientativos y pueden no coincidir con el parte oficial. Para decisiones importantes, como excursiones a la montaña o al aeropuerto, consulta siempre la Agencia Meteorológica de Japón (JMA) y los avisos de tu transporte.",
        ]}
      />
      <ToolGuide
        sections={[
          {
            title: "Un día en Japón, hora por hora",
            table: {
              head: ["Hora", "Qué va bien"],
              rows: [
                ["Antes de las 8:00", "Santuarios y templos abiertos todo el día, como Fushimi Inari o Senso-ji, casi sin gente"],
                ["De 7:30 a 9:30", "Hora punta en el metro de las ciudades. Evita moverte con maletas"],
                ["De 10:00 a 11:00", "Abren casi todas las tiendas, los grandes almacenes y muchos museos"],
                ["De 11:30 a 14:00", "Menús de mediodía, más baratos que la cena. Llega pronto para no hacer cola"],
                ["Hacia las 16:30", "Última entrada en muchos templos y jardines, que cierran a las 17:00"],
                ["De 18:00 a 21:00", "Cena. En la izakaya, los últimos pedidos suelen ser antes del cierre"],
                ["Alrededor de medianoche", "Últimos trenes. Después solo queda taxi hasta las 5:00"],
              ],
            },
          },
          {
            title: "Qué mirar antes de salir del hotel",
            list: [
              "El día de la semana: muchos museos cierran los lunes, o el martes si el lunes es festivo.",
              "El tiempo. En junio y julio es época de lluvias, y de agosto a octubre pueden llegar tifones que paran los trenes.",
              "La hora de anochecer. En diciembre, en Tokio, ya es de noche a las 17:00.",
              "Que llevas el pasaporte: es obligatorio tenerlo encima y hace falta para comprar sin impuestos.",
              "Saldo en la tarjeta de transporte y algo de efectivo.",
            ],
          },
        ]}
      />
    </>
  );
}

