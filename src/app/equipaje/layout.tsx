import type { Metadata } from "next";
import ToolGuide from "@/components/ToolGuide";

export const metadata: Metadata = {
  title: "Maletas en el Shinkansen: medidas y reserva",
  description: "Comprueba si tu maleta puede ir en el tren bala. Hasta 160 cm no necesitas nada; de 161 a 250 cm hay que reservar un asiento con espacio para equipaje.",
  alternates: { canonical: "/equipaje" },
  openGraph: {
    title: "Maletas en el Shinkansen | ViajApp",
    description: "Mide tu maleta y comprueba si necesitas reservar espacio en el tren bala.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolGuide
        sections={[
          {
            title: "Qué maletas puedes llevar en el tren bala",
            paragraphs: [
              "La norma suma las tres medidas de la maleta: alto, ancho y fondo, con ruedas y asas. Lo que salga decide si subes sin más o si necesitas un asiento especial. Se aplica en las líneas Tokaido, Sanyo y Kyushu, es decir, en todo el trayecto de Tokio a Kioto, Osaka, Hiroshima, Fukuoka y Kagoshima.",
            ],
            table: {
              head: ["Suma de medidas", "Qué hacer"],
              rows: [
                ["Hasta 160 cm", "Súbela sin reserva especial. Va en la rejilla o contigo"],
                ["De 161 a 250 cm", "Reserva un asiento «con espacio para equipaje grande». Cuesta lo mismo que uno reservado normal"],
                ["Más de 250 cm", "No se admite. Hay que enviarla por mensajería"],
              ]
            },
          },
          {
            title: "Cómo reservar el espacio grande",
            paragraphs: [
              "El espacio está detrás de la última fila de cada coche, y va unido a los asientos de esa fila. Se elige al comprar el billete, en la web, en las máquinas o en el mostrador de JR: busca la opción «oversized baggage». Con el JR Pass también se reserva, sin pagar más.",
              "Si subes con una maleta de más de 160 cm y sin esa reserva, el revisor te cobra 1.000 yenes y te dice dónde dejarla. En temporada alta esos asientos se acaban pronto, así que no lo dejes para el mismo día.",
            ]
          },
          {
            title: "La rejilla de encima del asiento",
            paragraphs: [
              "En el Tokaido Shinkansen la rejilla tiene unos 42 cm de fondo, y por lo general entra una maleta de hasta 160 cm. El problema suele ser el peso: hay que subirla por encima de la cabeza. Si no puedes levantarla, el espacio de la última fila es más cómodo aunque la maleta no sea grande.",
              "Cada persona puede llevar dos bultos de hasta 30 kg cada uno.",
            ]
          },
          {
            title: "Enviar la maleta al siguiente hotel",
            paragraphs: [
              "En Japón es muy habitual mandar la maleta por mensajería, el takkyubin, y viajar solo con una mochila. La recepción de casi todos los hoteles lo gestiona. Como referencia, Yamato cobra desde 3.160 yenes por una maleta de talla 160 de la estación de Tokio a un hotel de Kioto, y llega al día siguiente si la entregas antes de las 18:00.",
              "Guarda contigo una muda, la medicación, los cargadores y el pasaporte. Y avisa al hotel de destino si la maleta va a llegar antes que tú.",
            ],
            list: [
              "Para el vuelo de vuelta, mándala al aeropuerto con uno o dos días de margen.",
              "Yamato no acepta bultos cuya suma de medidas llegue a 200 cm.",
              "En los trenes de cercanías y el metro no hay norma de reserva, pero evita las horas punta de la mañana.",
            ]
          },
        ]}
        faqs={[
          {
            q: "¿Mi maleta de 28 pulgadas necesita reserva?",
            a: "Normalmente no. Una de 75 × 50 × 30 cm suma 155 cm. Mide la tuya con las ruedas: por pocos centímetros puede pasarse de 160.",
          },
          {
            q: "¿Y un carrito de bebé?",
            a: "JR Central no exige reserva para los carritos de bebé, pero reservar la última fila te asegura un sitio para dejarlo.",
          },
          {
            q: "¿Puedo dejar la maleta entre los coches?",
            a: "No es buena idea: estorba y nadie la vigila. Usa la rejilla o el espacio de la última fila.",
          }
        ]}
        sources={[
          {
            label: "JR Central, equipaje grande en el Shinkansen",
            url: "https://global.jr-central.co.jp/en/info/oversized-baggage/",
          },
          {
            label: "Yamato, viajar sin maletas",
            url: "https://www.global-yamato.com/en/hands-free-travel/",
          }
        ]}
      />
    </>
  );
}
