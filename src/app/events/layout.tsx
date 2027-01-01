import type { Metadata } from "next";
import ToolGuide from "@/components/ToolGuide";

export const metadata: Metadata = {
  title: "Festivales de Japón en 2027: fechas y ciudades",
  description: "Calendario de festivales de Japón en 2027: Nieve de Sapporo, cerezos, Kanda, Sanja, Gion, Nebuta y Awa Odori. Fechas, ciudades, consejos y días de más viajes.",
  alternates: { canonical: "/events" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolGuide
        sections={[
          {
            title: "Qué hay cada mes en 2027",
            table: {
              head: ["Mes", "Lo más destacado"],
              rows: [
                ["Enero", "Primera visita del año a templos y santuarios, del 1 al 3"],
                ["Febrero", "Setsubun, hacia el 3; Festival de la Nieve de Sapporo, del 4 al 11"],
                ["Marzo", "Omizutori en Nara, del 1 al 14; primeros cerezos a finales de mes"],
                ["Abril", "Cerezos en Tokio, Kioto y Osaka a principios; Takayama, el 14 y el 15"],
                ["Mayo", "Aoi Matsuri en Kioto, el 15; Kanda y Sanja en Tokio, a mediados"],
                ["Julio", "Gion Matsuri en Kioto, con desfiles el 17 y el 24; Yamakasa en Fukuoka, del 1 al 15; Tenjin en Osaka, el 24 y el 25"],
                ["Agosto", "Nebuta en Aomori, del 2 al 7; Awa Odori en Tokushima, del 12 al 15; Obon, del 13 al 16"],
                ["Octubre", "Takayama, el 9 y el 10; Jidai Matsuri en Kioto, el 22"],
                ["Noviembre", "Hojas de otoño en Kioto, Nara y Hakone"],
                ["Diciembre", "Chichibu Yomatsuri, el 2 y el 3"],
              ]
            },
          },
          {
            title: "Las semanas que conviene evitar",
            paragraphs: ["En tres momentos del año viaja medio Japón a la vez. Los trenes se llenan y los hoteles suben de precio."],
            list: [
              "Golden Week: el 29 de abril y del 3 al 5 de mayo son festivos. En 2027 los días con más viajes serán el 1, el 4 y el 5 de mayo.",
              "Obon: los desplazamientos se concentran del 7 al 16 de agosto.",
              "Año Nuevo: muchos museos, tiendas y restaurantes cierran hasta el 3 de enero.",
            ]
          },
          {
            title: "2027 es año de Kanda Matsuri",
            paragraphs: [
              "El Kanda es uno de los grandes festivales de Tokio, pero solo se celebra completo en los años impares. En 2027 toca, a mediados de mayo, casi a la vez que el Sanja de Asakusa, que va del 14 al 16. Si te interesan los desfiles de mikoshi, los santuarios portátiles, es el mejor mes para estar en la ciudad. El programa exacto del Kanda se publica más cerca de la fecha.",
            ]
          },
          {
            title: "Cómo encajar un festival en el viaje",
            list: [
              "Reserva el hotel en cuanto tengas fechas. En Aomori, Tokushima o Takayama se agotan meses antes.",
              "Si no queda sitio, busca en una ciudad cercana con tren directo y mira a qué hora sale el último.",
              "No cambies de ciudad con la maleta el mismo día del desfile: habrá calles cortadas.",
              "En verano hace mucho calor. Lleva agua y toalla, y descansa a mediodía.",
              "Las fechas de los cerezos y del otoño dependen del tiempo. Las primeras previsiones de floración salen en febrero.",
            ]
          },
        ]}
        faqs={[
          {
            q: "¿Hay que pagar por ver los desfiles?",
            a: "No, en la calle se ven gratis. Algunos venden gradas: en el Gion Matsuri, desde unos 6.000 yenes y con reserva.",
          },
          {
            q: "¿Se suspenden si llueve?",
            a: "Depende del festival. Muchos salen con lluvia suave y se aplazan o acortan con lluvia fuerte o tifón. Míralo esa mañana en la web del festival.",
          },
          {
            q: "¿Puedo participar?",
            a: "En algunos, sí. En el Nebuta puedes bailar si alquilas el traje, y en las danzas de Obon suele unirse cualquiera.",
          }
        ]}
        sources={[
          {
            label: "Japan Guide, calendario de festivales",
            url: "https://www.japan-guide.com/e/e2063.html",
          },
          {
            label: "Japan Guide, Golden Week",
            url: "https://www.japan-guide.com/e/e2282.html",
          },
          {
            label: "Japan Guide, Obon",
            url: "https://www.japan-guide.com/e/e2286.html",
          },
          {
            label: "Japan Guide, Festival de la Nieve",
            url: "https://www.japan-guide.com/e/e5311.html",
          },
          {
            label: "Japan Guide, Kanda Matsuri",
            url: "https://www.japan-guide.com/e/e3073.html",
          },
          {
            label: "Japan Guide, Sanja Matsuri",
            url: "https://www.japan-guide.com/e/e3063.html",
          },
          {
            label: "Japan Guide, Gion Matsuri",
            url: "https://www.japan-guide.com/e/e3942.html",
          }
        ]}
      />
    </>
  );
}
