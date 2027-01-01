export interface PlaceSection {
  title: string;
  paragraphs: string[];
}

export interface Place {
  name: string;
  japanese: string;
  city: string;
  cityHref: string;
  type: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  facts: { label: string; value: string }[];
  sections: PlaceSection[];
  tips: string[];
  faqs: { q: string; a: string }[];
  mapQuery: string;
  sources: { label: string; url: string }[];
}

export const PLACES_CHECKED = "1 de enero de 2027";

export const places: Record<string, Place> = {
  "senso-ji": {
    name: "Senso-ji",
    japanese: "浅草寺",
    city: "Tokio",
    cityHref: "/tokyo",
    type: "Templo budista",
    metaTitle: "Senso-ji (Asakusa, Tokio): guía, horarios y consejos",
    metaDescription:
      "Senso-ji, en Asakusa: horario de verano y de invierno, qué ver desde la puerta Kaminarimon hasta la pagoda, cómo llegar y cuándo hay menos gente.",
    intro:
      "El templo más antiguo de Tokio nació, según su tradición, en el año 628, cuando unos pescadores sacaron del río Sumida una estatua de Kannon, la figura budista de la compasión. Entrar es gratis y se visita bien en una hora, o en media mañana si recorres también el barrio de Asakusa.",
    facts: [
      { label: "Sala principal", value: "De 6:00 a 17:00. De octubre a marzo abre a las 6:30" },
      { label: "Recinto", value: "Abierto siempre, también de noche" },
      { label: "Entrada", value: "Gratis" },
      { label: "Cómo llegar", value: "Estación de Asakusa, a unos 5 minutos a pie" },
    ],
    sections: [
      {
        title: "Qué ver, en orden",
        paragraphs: [
          "La visita empieza en Kaminarimon, la «puerta del trueno». Es una puerta de templo, no un torii: los torii marcan los santuarios sintoístas y Senso-ji es budista. A los lados están Fujin y Raijin, los dioses del viento y del trueno, y en el centro cuelga el farol rojo, que pesa unos 700 kilos. La puerta ardió en 1865 y la actual es de 1960, pagada por Konosuke Matsushita, el fundador de Panasonic.",
          "Detrás empieza Nakamise, una calle de unos 250 metros con cerca de 90 tiendas de dulces, abanicos y recuerdos. Termina en la puerta Hozomon, que da paso al patio con la sala principal y la pagoda de cinco pisos.",
          "Casi nada de lo que ves es antiguo, aunque el templo sí lo sea. La sala principal se quemó en el bombardeo del 10 de marzo de 1945 y se levantó de nuevo en 1958; la pagoda es de 1973. La estatua original de Kannon no se enseña: la tradición dice que está oculta desde el año 645.",
        ],
      },
      {
        title: "Cuándo ir",
        paragraphs: [
          "A primera hora hay espacio para hacer fotos, pero las tiendas de Nakamise todavía están cerradas. Si quieres las dos cosas, llega pronto al templo y deja las compras para después. La otra buena opción es la noche: los edificios se iluminan desde el atardecer hasta cerca de las 23:00 y el patio queda casi vacío, aunque la sala principal ya no se puede visitar.",
          "El tercer fin de semana de mayo se celebra el Sanja Matsuri, la fiesta del vecino santuario de Asakusa. Está dedicada a los tres hombres a los que se considera fundadores del barrio y reúne a una multitud enorme. Merece la pena si buscas ambiente, no si quieres ver el templo con calma. Los primeros días de enero también se llena por la primera visita del año.",
        ],
      },
    ],
    tips: [
      "No comas mientras andas por Nakamise: lo habitual es hacerlo junto al puesto donde has comprado.",
      "El santuario de Asakusa está justo al lado de la sala principal. Mucha gente se va sin verlo.",
      "Combínalo con un paseo por la orilla del río Sumida o con la torre Tokyo Skytree, que se ve desde allí.",
    ],
    faqs: [
      { q: "¿Hay que comprar entrada para Senso-ji?", a: "No. El recinto y la sala principal son gratis y no se reserva." },
      { q: "¿Se puede visitar de noche?", a: "Sí, el recinto no cierra y está iluminado hasta cerca de las 23:00. Lo que cierra a las 17:00 es la sala principal." },
    ],
    mapQuery: "Senso-ji Temple Tokyo",
    sources: [
      { label: "Templo Senso-ji", url: "https://www.senso-ji.jp/english/" },
      { label: "GO TOKYO", url: "https://www.gotokyo.org/en/spot/15/index.html" },
      { label: "Turismo de Japón", url: "https://www.japan.travel/en/spot/1691/" },
      { label: "Santuario de Asakusa", url: "https://asakusajinja.jp/english/" },
      { label: "Japan Guide", url: "https://www.japan-guide.com/e/e3001.html" },
    ],
  },
  "fushimi-inari": {
    name: "Fushimi Inari Taisha",
    japanese: "伏見稲荷大社",
    city: "Kioto",
    cityHref: "/kyoto",
    type: "Santuario sintoísta",
    metaTitle: "Fushimi Inari Taisha (Kioto): ruta de los torii",
    metaDescription:
      "Fushimi Inari: cuánto se tarda en subir, hasta dónde merece la pena llegar, cómo ir desde la estación de Kioto y por qué hay unos 10.000 torii.",
    intro:
      "Es el santuario de los túneles de puertas rojas: unos 10.000 torii de todos los tamaños repartidos por los senderos del monte Inari, de 233 metros. Está abierto siempre, es gratis y queda a dos paradas de tren de la estación de Kioto.",
    facts: [
      { label: "Horario", value: "Abierto siempre" },
      { label: "Entrada", value: "Gratis" },
      { label: "Tiempo", value: "De 30 a 45 minutos hasta Yotsutsuji; de 2 a 3 horas ida y vuelta a la cima" },
      { label: "Cómo llegar", value: "Estación JR Inari, al lado, o Keihan Fushimi-Inari, a 5 minutos a pie" },
    ],
    sections: [
      {
        title: "Hasta dónde subir",
        paragraphs: [
          "No hace falta llegar arriba para disfrutarlo. El tramo más fotografiado, con dos filas de torii muy juntos, está cerca de la entrada y por eso es también el más lleno. Según subes, la gente va desapareciendo.",
          "El mejor punto para dar la vuelta es Yotsutsuji, un cruce a media montaña con vistas sobre Kioto, a unos 30 o 45 minutos. Desde allí el camino se convierte en una ruta circular hasta la cima. Si vas justo de tiempo o de piernas, no te pierdes las mejores vistas por quedarte ahí. Son escaleras casi todo el rato, así que lleva calzado cómodo.",
        ],
      },
      {
        title: "Por qué hay tantas puertas",
        paragraphs: [
          "Cada torii es una donación de una persona o de una empresa. Por detrás llevan grabados el nombre de quien lo pagó y la fecha: por eso las inscripciones solo se ven al bajar. Uno pequeño cuesta alrededor de 400.000 yenes y los grandes pasan del millón. Quien tiene menos presupuesto deja uno en miniatura en los altares del camino.",
          "El santuario sitúa su origen en el año 711 y está dedicado a Inari. Los zorros de piedra que verás por todas partes no son el dios, sino sus mensajeros: zorros blancos e invisibles, según explica el propio santuario.",
        ],
      },
      {
        title: "Cómo llegar y cuándo",
        paragraphs: [
          "Desde la estación de Kioto, toma la línea JR Nara hasta Inari: son dos paradas y unos 5 minutos, y sales justo delante de la entrada. Comprueba que tu tren para allí, porque los rápidos no lo hacen. El santuario pide ir en transporte público porque sus aparcamientos se llenan.",
          "Como no cierra, puedes ir muy temprano o al final de la tarde, que es cuando mejor se está. De noche los senderos tienen luz, pero hay tramos oscuros: si subes, lleva una linterna y no vayas solo.",
        ],
      },
    ],
    tips: [
      "Para una foto sin gente, sube al menos 15 o 20 minutos antes de sacar la cámara.",
      "Lleva agua, sobre todo en verano: se suda más de lo que parece.",
      "Desde la montaña sale un camino hacia el templo Tofuku-ji. La oficina de turismo de Kioto lo propone como caminata de 2 a 3 horas.",
    ],
    faqs: [
      { q: "¿Cuánto se tarda en visitar Fushimi Inari?", a: "Cuenta una hora para ver el santuario y los primeros túneles, hora y media si llegas a Yotsutsuji y de 2 a 3 horas para la cima." },
      { q: "¿Vale el JR Pass para ir?", a: "Sí, en la línea JR Nara hasta Inari. En los trenes de Keihan no sirve." },
    ],
    mapQuery: "Fushimi Inari Taisha Kyoto",
    sources: [
      { label: "Santuario Fushimi Inari", url: "https://inari.jp/en/" },
      { label: "Cómo llegar, web del santuario", url: "https://inari.jp/en/access/" },
      { label: "Turismo de Kioto", url: "https://kyoto.travel/en/itineraries/fushimi-inari-tofukuji-hike/" },
      { label: "Japan Guide", url: "https://www.japan-guide.com/e/e3915.html" },
    ],
  },
  "shibuya-crossing": {
    name: "Cruce de Shibuya",
    japanese: "渋谷スクランブル交差点",
    city: "Tokio",
    cityHref: "/tokyo",
    type: "Lugar famoso",
    metaTitle: "Shibuya Crossing: el cruce más famoso de Tokio",
    metaDescription:
      "Cruce de Shibuya: desde dónde verlo, cuánto cuesta Shibuya Sky, dónde está Hachiko y la norma que prohíbe beber en la calle por la noche.",
    intro:
      "Cuando los semáforos se ponen en verde para los peatones, hasta unas mil personas cruzan a la vez en todas las direcciones, según la oficina de turismo de Tokio. Está frente a la salida Hachiko de la estación de Shibuya, es gratis y en diez minutos lo has visto. Lo interesante es elegir bien desde dónde.",
    facts: [
      { label: "Horario", value: "Siempre" },
      { label: "Precio", value: "Gratis. Shibuya Sky se paga aparte" },
      { label: "Mejor momento", value: "Al anochecer, con las pantallas encendidas" },
      { label: "Cómo llegar", value: "Estación de Shibuya, salida Hachiko" },
    ],
    sections: [
      {
        title: "Desde dónde verlo",
        paragraphs: [
          "Primero, desde abajo: cruza un par de veces con la gente. Para verlo desde arriba sin pagar mirador, la opción clásica es el Starbucks que hay justo encima del cruce. Las mesas junto al cristal están muy solicitadas.",
          "Shibuya Sky es otra cosa: un mirador al aire libre en lo alto de Shibuya Scramble Square, un edificio de unos 230 metros. Abre de 10:00 a 22:30, con última entrada a las 21:20. La entrada de adulto cuesta desde 2.700 yenes por internet, y es más cara por la tarde y en taquilla. Las horas del atardecer se agotan pronto, así que resérvala con antelación y confirma el precio en la web oficial antes de ir.",
        ],
      },
      {
        title: "Hachiko, el punto de encuentro",
        paragraphs: [
          "Junto al cruce está la estatua de Hachiko, el perro que iba a esperar a su dueño a la estación y siguió haciéndolo durante años después de que este muriera. Es uno de los lugares donde más se queda en Tokio, así que casi siempre hay gente alrededor y a veces cola para la foto.",
        ],
      },
      {
        title: "Una norma que muchos turistas no conocen",
        paragraphs: [
          "Desde el 1 de octubre de 2024 está prohibido beber alcohol en la calle y en los parques de la zona de la estación, todos los días, de 18:00 a 5:00. No hay multa, pero los vigilantes te pedirán que dejes la bebida. En los bares y restaurantes no cambia nada.",
          "En Halloween y en Nochevieja el barrio pide desde hace años que no se vaya al cruce a celebrarlo. No hay cuenta atrás oficial y puede haber cortes: para esas noches, busca otro plan.",
        ],
      },
    ],
    tips: [
      "No te pares en mitad del cruce a hacer fotos: el semáforo dura poco y estorbas a quien va con prisa.",
      "Con lluvia, el mar de paraguas da una de las mejores imágenes.",
      "Desde allí puedes seguir a pie hasta Harajuku y el santuario Meiji Jingu.",
    ],
    faqs: [
      { q: "¿Cuánta gente cruza cada vez?", a: "Hasta unas mil personas en los momentos de más gente, según GO TOKYO. De madrugada está casi vacío." },
      { q: "¿Merece la pena pagar Shibuya Sky?", a: "Si quieres un mirador al aire libre, sí. Si solo te interesa el cruce, no hace falta: desde tan arriba se ve pequeño." },
    ],
    mapQuery: "Shibuya Crossing Tokyo",
    sources: [
      { label: "GO TOKYO", url: "https://www.gotokyo.org/en/spot/78/index.html" },
      { label: "Shibuya Sky", url: "https://www.shibuya-scramble-square.com/sky/" },
      { label: "Nippon.com, sobre la norma del alcohol", url: "https://www.nippon.com/en/in-depth/d01062/" },
      { label: "Japan Guide", url: "https://www.japan-guide.com/e/e3007.html" },
    ],
  },
  "arashiyama-bamboo": {
    name: "Bosque de bambú de Arashiyama",
    japanese: "嵐山 竹林の小径",
    city: "Kioto",
    cityHref: "/kyoto",
    type: "Naturaleza",
    metaTitle: "Bosque de bambú de Arashiyama (Kioto)",
    metaDescription:
      "Bosque de bambú de Arashiyama: qué esperar, cómo llegar en tren, a qué hora ir y qué ver al lado, con los precios de Tenryu-ji, Okochi Sanso y los monos.",
    intro:
      "Es un sendero corto entre bambúes muy altos, al oeste de Kioto. Gratis y siempre abierto. Conviene saberlo antes de ir: el camino se recorre en pocos minutos, así que el viaje compensa si dedicas medio día a todo Arashiyama.",
    facts: [
      { label: "Horario", value: "Abierto siempre" },
      { label: "Entrada", value: "Gratis" },
      { label: "Mejor momento", value: "A primera hora de la mañana" },
      { label: "Cómo llegar", value: "JR Saga-Arashiyama, a unos 10 minutos a pie" },
    ],
    sections: [
      {
        title: "Qué esperar",
        paragraphs: [
          "Las fotos con el camino vacío están hechas muy temprano. A media mañana es un paseo lleno de gente, y entonces decepciona a quien esperaba silencio. Si no puedes madrugar, quédate con los alrededores, que aguantan mejor las multitudes.",
          "Turismo de Japón recomienda entrar por la puerta lateral del templo Tenryu-ji: ves antes su jardín y sales directamente al bambú. Al lado está también el pequeño santuario Nonomiya.",
        ],
      },
      {
        title: "Qué ver al lado, con precios",
        paragraphs: [
          "Tenryu-ji abre de 8:30 a 17:00, con último acceso a las 16:50. El jardín cuesta 500 yenes y los edificios, 300 más. La sala con el dragón pintado en el techo se paga aparte y abre sobre todo los fines de semana y festivos.",
          "Okochi Sanso es la antigua villa de un actor de cine, detrás del bambú. Cuesta 1.000 yenes, con té matcha y un dulce incluidos, y abre de 9:00 a 17:00. Suele haber bastante menos gente. Las casas solo se ven por fuera: se va por los jardines y las vistas.",
          "El parque de los monos de Iwatayama está al sur del puente Togetsukyo. Abre de 9:00 a 16:30, con entrada hasta las 16:00, y cuesta 800 yenes. Hay que subir unos 10 minutos a pie y cierra si llueve o nieva mucho.",
        ],
      },
      {
        title: "Cómo llegar",
        paragraphs: [
          "Lo más rápido desde la estación de Kioto es la línea JR Sagano hasta Saga-Arashiyama: unos 15 minutos y 240 yenes, o gratis con el JR Pass. El tranvía Randen te deja en el centro de Arashiyama y el tren de Hankyu, al otro lado del río. Desde la estación de Hankyu cruzas el puente Togetsukyo, cuya versión actual es de los años treinta.",
        ],
      },
    ],
    tips: [
      "Haz primero el bambú y deja Tenryu-ji para cuando abra, a las 8:30.",
      "No grabes nada en los troncos ni te salgas del camino: las marcas no se van.",
      "No lo pongas el mismo día que Fushimi Inari si vas con prisa: están en lados opuestos de la ciudad.",
    ],
    faqs: [
      { q: "¿Cuánto tiempo hace falta?", a: "El bosque de bambú, entre 15 y 30 minutos. Para ver Arashiyama con un templo y el río, medio día." },
      { q: "¿Merece la pena si hay mucha gente?", a: "Solo por el bambú, no. Junto con Tenryu-ji u Okochi Sanso, sí." },
    ],
    mapQuery: "Arashiyama Bamboo Grove Kyoto",
    sources: [
      { label: "Turismo de Japón", url: "https://www.japan.travel/en/spot/1141/" },
      { label: "Templo Tenryu-ji, horarios y precios", url: "https://www.tenryuji.com/en/visit/" },
      { label: "Japan Guide", url: "https://www.japan-guide.com/e/e3912.html" },
    ],
  },
  dotonbori: {
    name: "Dotonbori",
    japanese: "道頓堀",
    city: "Osaka",
    cityHref: "/osaka",
    type: "Barrio",
    metaTitle: "Dotonbori (Osaka): qué comer y qué ver de noche",
    metaDescription:
      "Dotonbori en 2027: el cartel de Glico está en obras hasta primavera. Qué comer, cuánto cuesta el paseo en barco y cómo llegar desde Namba.",
    intro:
      "Es la calle de los neones de Osaka, junto a un canal que se empezó a excavar en 1612 y lleva el nombre de quien lo pagó, Doton Yasui. Se viene a cenar y a pasear de noche. Un aviso antes de hacer planes: el cartel del corredor de Glico está en obras.",
    facts: [
      { label: "Horario", value: "La calle, siempre. Cada local tiene el suyo" },
      { label: "Precio", value: "Gratis" },
      { label: "Mejor momento", value: "De noche, con los carteles encendidos" },
      { label: "Cómo llegar", value: "Estación de Namba, a pocos minutos a pie" },
    ],
    sections: [
      {
        title: "El cartel de Glico está en obras",
        paragraphs: [
          "El corredor de Glico lleva en Dotonbori desde 1935 y es la foto más típica de Osaka. La empresa lo está renovando y prevé tener listo el nuevo en la primavera de 2027. Si viajas antes, cuenta con no verlo como en las fotos.",
          "Quedan muchos otros: el cangrejo mecánico de Kani Doraku, el pulpo de los puestos de takoyaki o el muñeco de Kushikatsu Daruma. Los carteles en relieve son la gracia de la calle.",
        ],
      },
      {
        title: "Qué comer",
        paragraphs: [
          "Takoyaki: bolas de masa con pulpo dentro. Salen ardiendo, así que ábrelas antes de morder. Okonomiyaki: una especie de tortilla gruesa de col con carne o marisco, hecha a la plancha. Kushikatsu: brochetas empanadas y fritas. Si la salsa es compartida, la brocheta se moja una sola vez, antes de morderla.",
          "La cola más larga no siempre es la mejor comida. En las calles paralelas suele haber sitio antes y a mejor precio. Muy cerca está Hozenji Yokocho, un callejón estrecho con restaurantes junto a un pequeño templo, mucho más tranquilo.",
        ],
      },
      {
        title: "El paseo en barco",
        paragraphs: [
          "El Tombori River Cruise recorre el canal en unos 20 minutos. Cuesta 2.000 yenes y sale cada media hora, de 11:00 a 21:00, desde el embarcadero del puente Tazaemon. Los billetes se venden para el mismo día y la taquilla abre una hora antes de la primera salida: para la noche, cómpralos pronto. Puede cancelarse por el tiempo y cierra algunos días, como en Año Nuevo.",
        ],
      },
    ],
    tips: [
      "Ve con hambre y comparte: es mejor probar tres cosas que sentarse en un solo sitio.",
      "Busca una papelera en el propio puesto donde compras. En la calle casi no hay.",
      "El paseo junto al canal permite ver los carteles con menos empujones que la calle principal.",
    ],
    faqs: [
      { q: "¿Se puede ver ahora el cartel de Glico?", a: "Está en renovación. Glico prevé el nuevo para la primavera de 2027; mira la fecha exacta antes de viajar." },
      { q: "¿Es mejor ir de día o de noche?", a: "De noche. De día es una calle comercial más; los carteles encendidos son lo que la hace especial." },
    ],
    mapQuery: "Dotonbori Osaka",
    sources: [
      { label: "Turismo de Osaka", url: "https://osaka-info.jp/en/spot/dotonbori/" },
      { label: "Glico, sobre el cartel (en japonés)", url: "https://www.glico.com/jp/health/contents/glicosign/" },
      { label: "Tombori River Cruise, Turismo de Osaka", url: "https://osaka-info.jp/en/special/dc/event/detail376/" },
      { label: "Japan Guide", url: "https://www.japan-guide.com/e/e4001.html" },
    ],
  },
};
