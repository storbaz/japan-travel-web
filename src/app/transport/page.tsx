import Link from "next/link";
import ToolGuide, { type GuideSection } from "@/components/ToolGuide";

const sections: GuideSection[] = [
  {
    title: "Entre ciudades: el Shinkansen",
    paragraphs: [
      "El tren bala es la forma más cómoda de ir de una ciudad a otra. Sale con mucha frecuencia, es puntual y te deja en el centro. Salvo en festivos, no hace falta comprar el billete con semanas de antelación: se saca en la web, en las máquinas de la estación o en el mostrador de JR.",
      "Hay coches con asiento reservado y, en muchos trenes, otros sin reservar. En Golden Week, Obon y Año Nuevo reserva siempre, porque el tren Nozomi pasa a llevar solo asientos reservados.",
    ],
    table: {
      head: ["Trayecto", "Precio por persona"],
      rows: [
        ["Tokio - Kioto", "13.650 ¥"],
        ["Osaka - Tokio", "14.200 ¥"],
        ["Kioto - Osaka, en tren JR normal", "580 ¥"],
        ["Kioto - Hiroshima", "11.100 ¥"],
        ["Hiroshima - Tokio", "18.710 ¥"],
        ["Hiroshima - Fukuoka", "8.900 ¥"],
        ["Fukuoka - Tokio", "22.550 ¥"],
      ],
    },
  },
  {
    title: "¿Necesitas el JR Pass?",
    paragraphs: [
      "En la mayoría de primeros viajes, no. Tokio, Kioto, Osaka y vuelta a Tokio cuesta 28.430 yenes en billetes sueltos, y el pase de 7 días, 50.000. Empieza a salir a cuenta si en una misma semana llegas hasta Hiroshima o Fukuoka y vuelves a Tokio. Haz la suma con la tabla de arriba.",
      "Además, para subir al Nozomi o al Mizuho, los trenes más rápidos, hay que pagar un suplemento aunque lleves el pase.",
    ],
    table: {
      head: ["JR Pass", "Turista", "Green (primera clase)"],
      rows: [
        ["7 días", "50.000 ¥", "70.000 ¥"],
        ["14 días", "80.000 ¥", "110.000 ¥"],
        ["21 días", "100.000 ¥", "140.000 ¥"],
      ],
    },
    list: [
      "Son los precios de la web oficial. En agencias cuesta algo más: 53.000, 84.000 y 105.000 yenes en turista.",
      "De 6 a 11 años se paga la mitad.",
    ],
  },
  {
    title: "Dentro de la ciudad: tarjetas Suica, Pasmo e Icoca",
    paragraphs: [
      "Son tarjetas de saldo. La acercas al entrar, la acercas al salir y te cobran el trayecto exacto. Sirven en metro, trenes de cercanías y autobuses de casi todo el país, y también para pagar en konbini y máquinas de bebidas. Da igual en qué ciudad la compres.",
      "No valen para el Shinkansen sin un billete aparte, ni para ir en un solo viaje de una región a otra, por ejemplo de Tokio a Osaka en trenes locales.",
    ],
    list: [
      "Suica física: lleva un depósito de 500 yenes que te devuelven al entregarla.",
      "Welcome Suica: para turistas, sin depósito. Dura 28 días y el saldo que sobra no se devuelve.",
      "En el iPhone puedes crear una Suica en la cartera de Apple y recargarla desde el móvil, aunque algunas tarjetas de fuera de Japón dan error al recargar.",
      "Cada persona necesita la suya: no se puede pasar dos veces la misma tarjeta para dos viajeros.",
    ],
  },
  {
    title: "El metro de Tokio sin liarte",
    paragraphs: [
      "En Tokio conviven dos empresas de metro, los trenes de JR y varias líneas privadas. Si cambias de empresa en un trayecto pagas dos billetes, pero con la tarjeta ni te enteras. Google Maps te dice la línea, el andén, la salida y el precio.",
      "Si vas a coger el metro cuatro o cinco veces al día, mira el Tokyo Subway Ticket para turistas: 1.000 yenes por 24 horas, 1.500 por 48 y 2.000 por 72. Vale para Tokyo Metro y Toei, pero no para JR, así que no sirve en la línea Yamanote.",
    ],
  },
  {
    title: "Autobuses y trenes nocturnos",
    paragraphs: [
      "El autobús nocturno entre Tokio y Kioto u Osaka tarda unas ocho horas, cuesta bastante menos que el Shinkansen y te ahorra una noche de hotel. A cambio, se duerme regular. Elige asiento de tres filas si puedes.",
      "Entre Tokio y Kioto u Osaka no hay trenes con camas a diario. El único tren nocturno regular que queda en Japón es el Sunrise, de Tokio a Okayama, y desde ahí a Takamatsu o a Izumo. Hay que reservarlo con tiempo porque se agota.",
    ],
  },
  {
    title: "Taxi",
    paragraphs: [
      "La bajada de bandera va de unos 400 a 750 yenes e incluye el primer kilómetro o los dos primeros. De 22:00 a 5:00 se paga un 20 % más. La puerta trasera se abre y se cierra sola: no tires de ella. No se deja propina.",
      "Compensa de noche, cuando ya no hay trenes, o en trayectos cortos entre tres o cuatro personas con maletas. Lleva la dirección escrita en japonés.",
    ],
  },
  {
    title: "Alquilar un coche",
    paragraphs: [
      "En Tokio, Kioto y Osaka estorba: atascos, aparcamientos caros y peajes. Es buena idea en Okinawa, Hokkaido, los Alpes Japoneses o el interior de Kyushu, donde los trenes no llegan a todo. Se conduce por la izquierda.",
      "Necesitas el permiso internacional del Convenio de Ginebra de 1949, además de tu carné. Otros modelos, como el de la Convención de Viena de 1968, no sirven en Japón. Antes de reservar, comprueba que en la portada del tuyo pone 1949. Vale un año como máximo desde la entrada en el país o desde su expedición.",
    ],
  },
  {
    title: "Normas que te ahorran un mal rato",
    list: [
      "En el andén se hace cola en las marcas del suelo y se deja salir antes de entrar.",
      "Dentro se habla bajo y no se llama por teléfono.",
      "En hora punta, la mochila va delante o en la rejilla.",
      "En algunas líneas hay coches solo para mujeres a ciertas horas. Están señalados en rosa en el andén.",
      "Los últimos trenes salen alrededor de medianoche y no vuelven hasta las cinco. Mira la hora del tuyo antes de salir de noche.",
    ],
  },
];

const faqs = [
  { q: "¿Se puede viajar sin saber japonés?", a: "Sí. En las ciudades, las estaciones tienen nombre y número en letras latinas y los trenes dan avisos en inglés. En zonas rurales hay menos ayuda: lleva la ruta guardada en el móvil." },
  { q: "¿Qué hago si no tengo saldo para salir?", a: "Antes de los tornos hay máquinas de ajuste de tarifa, marcadas como «Fare Adjustment». Recargas allí y sales." },
  { q: "¿Los niños pagan?", a: "De 6 a 11 años pagan la mitad. Los menores de 6 suelen viajar gratis si van con una persona adulta y no ocupan asiento reservado." },
  { q: "¿Puedo comer en el tren?", a: "En el Shinkansen y otros trenes de largo recorrido, sí, y es parte de la gracia: compra un bento en la estación. En el metro y los cercanías no se come." },
  { q: "¿Qué pasa si pierdo el Shinkansen?", a: "Con un billete reservado normal sueles poder subir a un tren posterior del mismo día, en los coches sin reserva. Pregunta al personal antes de entrar." },
];

const sources = [
  { label: "JR Pass, precios oficiales", url: "https://japanrailpass.net/en/purchase/price/" },
  { label: "Japan Guide, tarjetas de transporte", url: "https://www.japan-guide.com/e/e2359_003.html" },
  { label: "Japan Guide, metro de Tokio", url: "https://www.japan-guide.com/e/e2017.html" },
  { label: "Japan Guide, trenes nocturnos", url: "https://www.japan-guide.com/e/e2356.html" },
  { label: "Japan Guide, taxis", url: "https://www.japan-guide.com/e/e2021.html" },
  { label: "Policía de Tokio, permiso internacional de conducir (PDF)", url: "https://www.keishicho.metro.tokyo.lg.jp/multilingual/english/traffic_safety/drivers_licenses/index.files/kokusaimenkyo_english.pdf" },
];

const bookings = [
  { icon: "🚄", name: "Billetes de Shinkansen", text: "Compra por internet con asiento reservado.", url: "https://www.japan-bullettrain.com/?via=antonio-perez-cortes" },
  { icon: "🚌", name: "Autobuses", text: "Rutas diurnas y nocturnas entre ciudades.", url: "https://www.japan-bus-tickets.com/?via=antonio" },
  { icon: "📱", name: "eSIM para Japón", text: "Datos en el móvil sin cambiar de tarjeta.", url: "https://www.japan-wireless.com/esim?via=antonio" },
  { icon: "🚕", name: "Traslado al aeropuerto", text: "Coche privado con precio cerrado en Tokio.", url: "https://www.airport-taxi.tokyo/en?via=antonio" },
];

const related = [
  { href: "/alojamiento", label: "Del aeropuerto a tu hotel" },
  { href: "/equipaje", label: "Maletas en el Shinkansen" },
  { href: "/blog/merece-la-pena-jr-pass", label: "Cuándo compensa el JR Pass" },
  { href: "/trip-planner", label: "Planificador de viaje" },
];

export default function TransportPage() {
  return (
    <>
      <div className="max-w-4xl mx-auto px-4 pt-12 pb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">🚃 Transporte en Japón</h1>
        <p className="text-gray-700 leading-relaxed mb-6">
          Para un primer viaje basta con dos cosas: billetes sueltos de Shinkansen entre ciudades y una tarjeta de saldo para todo lo demás. Aquí tienes los precios, cuándo compensa el JR Pass y qué hacer de noche, con maletas o si quieres conducir.
        </p>
        <div className="flex flex-wrap gap-2">
          {related.map((item) => (
            <Link key={item.href} href={item.href} className="px-4 py-2 rounded-full text-sm font-medium bg-white text-gray-700 border border-gray-200 hover:border-red-300 transition">
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <ToolGuide sections={sections} faqs={faqs} sources={sources} />

      <section className="max-w-4xl mx-auto px-4 pb-14">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Reservar el transporte</h2>
        <p className="text-sm text-gray-600 mb-4">Son enlaces de afiliado: si reservas, ViajApp puede recibir una comisión sin que pagues más.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {bookings.map((item) => (
            <a key={item.url} href={item.url} target="_blank" rel="noopener noreferrer sponsored" className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-lg transition">
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="font-bold text-gray-900">{item.name}</div>
              <div className="text-sm text-gray-600 mt-1">{item.text}</div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
