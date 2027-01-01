import type { Metadata } from "next";
import ToolGuide from "@/components/ToolGuide";

export const metadata: Metadata = {
  title: "Planificador de viaje a Japón",
  description: "Organiza tu itinerario a Japón día a día: ciudades, duración, presupuesto y transporte en una sola ruta.",
  alternates: { canonical: "/trip-planner" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolGuide
        sections={[
          {
            title: "Cuántos días necesitas",
            table: {
              head: ["Días", "Ruta razonable", "Cambios de hotel"],
              rows: [
                ["7", "Tokio y Kioto, con Nara en el día", "1"],
                ["10", "Tokio, Kioto y Osaka, con Nara y Hakone o Nikko", "2"],
                ["14", "Lo anterior más Hiroshima y Miyajima, y Kanazawa o Takayama", "3-4"],
                ["21", "Añade una región entera: Kyushu, Hokkaido u Okinawa", "5-6"],
              ]
            },
          },
          {
            title: "Cómo repartir el tiempo",
            paragraphs: [
              "El error más común es querer verlo todo. Cada cambio de hotel se lleva media jornada entre hacer la maleta, el tren y el check-in. Es mejor dormir varias noches en Tokio y en Kioto u Osaka y hacer desde allí excursiones de un día.",
              "Agrupa lo que esté en el mismo barrio y deja una tarde libre cada cuatro o cinco días. El primer día, con el cambio de hora, no reserves nada con hora fija.",
            ]
          },
          {
            title: "Entrar por una ciudad y salir por otra",
            paragraphs: ["Si el vuelo cuesta parecido, llega a Tokio y vuelve desde Osaka, o al revés. Te ahorras el tren de vuelta, que son unos 14.200 yenes por persona y casi tres horas."],
          },
          {
            title: "Lo que cuestan los trenes de la ruta clásica",
            paragraphs: ["El JR Pass de 7 días cuesta 50.000 yenes en su web oficial. La ruta Tokio, Kioto, Osaka y vuelta a Tokio sale por 28.430 yenes en billetes sueltos, así que no compensa. Haz la suma de tu ruta antes de comprarlo."],
            table: {
              head: ["Trayecto en Shinkansen o tren JR", "Precio"],
              rows: [
                ["Tokio - Kioto", "13.650 ¥"],
                ["Kioto - Osaka", "580 ¥"],
                ["Osaka - Tokio", "14.200 ¥"],
                ["Kioto - Hiroshima", "11.100 ¥"],
                ["Hiroshima - Tokio", "18.710 ¥"],
              ]
            },
          },
          {
            title: "Qué reservar y cuándo",
            list: [
              "Vuelos y hoteles: cuanto antes si vas en cerezos, Golden Week, Obon o noviembre en Kioto.",
              "Entradas con hora, como el museo Ghibli o teamLab: en cuanto salgan a la venta tus fechas.",
              "Trenes: unos días antes suele bastar, salvo en festivos.",
              "Restaurantes especiales: con semanas de margen. Para comer bien a diario no hace falta reservar.",
            ]
          },
        ]}
        faqs={[
          {
            q: "¿Qué época es mejor?",
            a: "Primavera y otoño tienen el mejor tiempo y también más gente y precios altos. El invierno es seco y tranquilo. En verano hace mucho calor, pero es la época de los festivales.",
          },
          {
            q: "¿Es exacto el presupuesto?",
            a: "No, es una estimación para comparar opciones. No incluye el vuelo, y el precio de los hoteles cambia mucho según la fecha.",
          },
          {
            q: "¿Cambio el itinerario si llueve?",
            a: "Ten apuntado un plan bajo techo por ciudad: un museo, un mercado cubierto o unos grandes almacenes.",
          }
        ]}
        sources={[
          {
            label: "JR Pass, precios oficiales",
            url: "https://japanrailpass.net/en/purchase/price/",
          },
          {
            label: "Japan Guide, itinerarios",
            url: "https://www.japan-guide.com/e/e2400.html",
          }
        ]}
      />
    </>
  );
}
