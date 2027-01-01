export interface Airport {
  name: string;
  city: string;
  code: string;
  lat: number;
  lng: number;
  distance_to_city: string;
  transport_to_city: { name: string; duration: string; price: number; covered_by_jrpass: boolean }[];
  tips: string;
}

export const airports: Airport[] = [
  {
    name: "Narita",
    city: "Tokio",
    code: "NRT",
    lat: 35.7647,
    lng: 140.3864,
    distance_to_city: "60 km",
    transport_to_city: [
      { name: "Skyliner (Keisei) a Ueno", duration: "40 min", price: 2500, covered_by_jrpass: false },
      { name: "Narita Express (JR) a la estación de Tokio", duration: "60 min", price: 3140, covered_by_jrpass: true },
      { name: "Autobús económico a la estación de Tokio", duration: "65 min", price: 1500, covered_by_jrpass: false },
    ],
    tips: "Si vas y vuelves por Narita, mira el billete de ida y vuelta del Narita Express para extranjeros: cuesta unos 5.200 yenes y vale dos semanas.",
  },
  {
    name: "Haneda",
    city: "Tokio",
    code: "HND",
    lat: 35.5494,
    lng: 139.7798,
    distance_to_city: "15 km",
    transport_to_city: [
      { name: "Keikyu a Shinagawa", duration: "15-20 min", price: 330, covered_by_jrpass: false },
      { name: "Monorraíl a Hamamatsucho", duration: "15-20 min", price: 520, covered_by_jrpass: true },
    ],
    tips: "Los últimos trenes salen poco después de medianoche. Si tu vuelo llega más tarde, cuenta con un taxi.",
  },
  {
    name: "Kansai",
    city: "Osaka y Kioto",
    code: "KIX",
    lat: 34.432,
    lng: 135.2304,
    distance_to_city: "50 km",
    transport_to_city: [
      { name: "Nankai Airport Express a Namba", duration: "45 min", price: 970, covered_by_jrpass: false },
      { name: "Nankai Rapi:t a Namba", duration: "34-39 min", price: 1670, covered_by_jrpass: false },
      { name: "JR Haruka a Kioto, billete para turistas", duration: "75 min", price: 2700, covered_by_jrpass: true },
    ],
    tips: "A Namba, el tren normal de Nankai tarda unos minutos más que el Rapi:t y cuesta bastante menos. A Kioto, el Haruka va directo.",
  },
  {
    name: "New Chitose",
    city: "Sapporo",
    code: "CTS",
    lat: 42.7752,
    lng: 141.6923,
    distance_to_city: "50 km",
    transport_to_city: [
      { name: "JR Rapid Airport a Sapporo", duration: "35 min", price: 1230, covered_by_jrpass: true },
      { name: "Autobús a Susukino y Odori", duration: "70-90 min", price: 1500, covered_by_jrpass: false },
    ],
    tips: "En invierno, deja margen: la nieve retrasa trenes y vuelos.",
  },
  {
    name: "Fukuoka",
    city: "Fukuoka",
    code: "FUK",
    lat: 33.5857,
    lng: 130.4506,
    distance_to_city: "5 km",
    transport_to_city: [
      { name: "Metro a Hakata", duration: "5 min", price: 260, covered_by_jrpass: false },
      { name: "Metro a Tenjin", duration: "12 min", price: 260, covered_by_jrpass: false },
    ],
    tips: "El metro sale de la terminal nacional. Desde la internacional hay un autobús gratuito hasta allí.",
  },
  {
    name: "Naha",
    city: "Okinawa",
    code: "OKA",
    lat: 26.1958,
    lng: 127.6457,
    distance_to_city: "6 km",
    transport_to_city: [{ name: "Monorraíl Yui Rail a Kencho-mae", duration: "12 min", price: 300, covered_by_jrpass: false }],
    tips: "El monorraíl solo cubre Naha y alrededores. Para las playas del norte hace falta autobús o coche.",
  },
];
