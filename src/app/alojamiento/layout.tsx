import type { Metadata } from "next";
import ToolGuide from "@/components/ToolGuide";

export const metadata: Metadata = {
  title: "Del aeropuerto a tu hotel en Japón",
  description: "Escribe tu hotel y mira qué aeropuerto te queda más cerca. Trenes, autobuses, tiempos y precios desde Narita, Haneda, Kansai, Sapporo, Fukuoka y Naha.",
  alternates: { canonical: "/alojamiento" },
  openGraph: {
    title: "Del aeropuerto al hotel en Japón | ViajApp",
    description: "Trenes, autobuses y taxi desde los aeropuertos japoneses, con tiempos y precios.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolGuide
        sections={[
          {
            title: "De Narita a Tokio",
            paragraphs: ["Narita está a unos 60 km de la ciudad. Elige según el barrio de tu hotel, no solo por el precio: un transbordo con maletas pesa más que diez minutos de diferencia."],
            table: {
              head: ["Opción", "Tiempo", "Precio", "Te conviene si"],
              rows: [
                ["Skyliner a Ueno", "40 min", "Unos 2.500 ¥", "Duermes en Ueno, Asakusa o Akihabara"],
                ["Narita Express", "60 min a la estación de Tokio", "3.140 ¥", "Vas a Tokio, Shinagawa, Shinjuku o Shibuya, o tienes JR Pass"],
                ["Autobús económico", "65 min a la estación de Tokio", "1.500 ¥; 3.000 ¥ de madrugada", "Quieres gastar lo mínimo"],
              ]
            },
          },
          {
            title: "De Haneda a Tokio",
            paragraphs: ["Haneda está dentro de la ciudad y es el aeropuerto más cómodo. Los últimos trenes salen poco después de medianoche y los primeros, pasadas las cinco. Entre medias toca taxi: de 5.000 a 11.000 yenes según el barrio, con un 20 % más de 22:00 a 5:00."],
            table: {
              head: ["Opción", "Tiempo", "Precio", "Te conviene si"],
              rows: [
                ["Línea Keikyu a Shinagawa", "15-20 min", "330 ¥", "Vas a Shinagawa, Shinjuku o Shibuya"],
                ["Monorraíl a Hamamatsucho", "15-20 min", "520 ¥", "Vas hacia la estación de Tokio o tienes JR Pass"],
              ]
            },
          },
          {
            title: "De Kansai a Osaka y Kioto",
            paragraphs: ["El aeropuerto está en una isla artificial al sur de Osaka. Para Namba, los trenes de Nankai; para Kioto, el Haruka, que va directo. El precio del Haruka de la tabla es el del billete para turistas extranjeros; sin él, hasta Kioto son unos 3.590 yenes."],
            table: {
              head: ["Opción", "Tiempo", "Precio"],
              rows: [
                ["Nankai Airport Express a Namba", "Unos 45 min", "970 ¥"],
                ["Nankai Rapi:t a Namba", "34-39 min", "1.670 ¥"],
                ["Haruka a Tennoji", "Unos 30 min", "1.600 ¥"],
                ["Haruka a Osaka o Shin-Osaka", "Unos 50 min", "1.900 ¥"],
                ["Haruka a Kioto", "Unos 75 min", "2.700 ¥"],
              ]
            },
          },
          {
            title: "Sapporo, Fukuoka y Okinawa",
            paragraphs: [
              "Desde New Chitose, el tren rápido de JR llega a Sapporo en 35 minutos por 1.230 yenes y entra en el JR Pass. El autobús cuesta 1.500 yenes y tarda más de una hora, pero te deja cerca de Susukino.",
              "Fukuoka tiene el aeropuerto casi en el centro: cinco minutos de metro hasta Hakata por 260 yenes. El metro sale de la terminal nacional; desde la internacional hay un autobús gratuito. En Naha, el monorraíl llega al centro en poco más de diez minutos.",
            ]
          },
          {
            title: "Antes de salir del aeropuerto",
            list: [
              "Ten a mano el nombre y la dirección del hotel en japonés: sirve para el taxi y para el formulario de entrada.",
              "Activa los datos del móvil con el wifi del aeropuerto, antes de salir de la terminal.",
              "Saca algo de efectivo en un cajero. Muchos locales pequeños siguen sin aceptar tarjeta.",
              "Si llegas tarde, avisa al hotel. Algunos cierran la recepción por la noche.",
            ]
          },
        ]}
        faqs={[
          {
            q: "¿Cuánto margen dejo entre el aterrizaje y el tren?",
            a: "Al menos una hora y media. Inmigración, maletas y aduana pueden ir rápido o alargarse bastante. Para estos trenes no hace falta comprar el billete con fecha desde casa.",
          },
          {
            q: "¿Merece la pena el taxi desde Narita?",
            a: "Casi nunca: son 60 km y sale muy caro. Tiene sentido para un grupo, con niños pequeños o si llegas sin trenes. En ese caso, compara con un traslado de precio cerrado.",
          },
          {
            q: "¿Activo el JR Pass para ir al hotel?",
            a: "Solo si vas a empezar ya los viajes largos. Activarlo para el trayecto del aeropuerto gasta un día del pase.",
          }
        ]}
        sources={[
          {
            label: "Japan Guide, aeropuerto de Narita",
            url: "https://www.japan-guide.com/e/e2027.html",
          },
          {
            label: "Japan Guide, aeropuerto de Haneda",
            url: "https://www.japan-guide.com/e/e2430.html",
          },
          {
            label: "Japan Guide, New Chitose",
            url: "https://www.japan-guide.com/e/e2435.html",
          },
          {
            label: "Japan Guide, aeropuerto de Fukuoka",
            url: "https://www.japan-guide.com/e/e2436.html",
          },
          {
            label: "Yui Rail, el monorraíl de Naha",
            url: "https://www.yui-rail.co.jp/en/",
          }
        ]}
      />
    </>
  );
}
