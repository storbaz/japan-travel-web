import Link from "next/link";

const prices = [
  { place: "Ramen", price: "500-1.500 ¥", note: "Se pide y se come rápido, a menudo en la barra" },
  { place: "Soba y udon", price: "500-1.500 ¥", note: "Lo más barato, los locales de pie de las estaciones" },
  { place: "Sushi en cinta (kaitenzushi)", price: "1.000-3.000 ¥", note: "Pagas por plato" },
  { place: "Menú del día (shokudo)", price: "1.000-2.000 ¥", note: "Comida casera con arroz, sopa y un plato" },
  { place: "Izakaya", price: "1.000-5.000 ¥", note: "Raciones para compartir y bebida; sube según lo que bebas" },
  { place: "Puestos callejeros (yatai)", price: "500-2.000 ¥", note: "Típicos de Fukuoka y de las fiestas" },
  { place: "Kaiseki", price: "3.000-20.000 ¥", note: "Cocina de varios platos pequeños. Con reserva" },
];

const cities = [
  {
    name: "Tokio",
    href: "/tokyo",
    tour: "https://www.getyourguide.com/tokyo-l193/?q=food+tour&partner_id=NRWCY1R",
    dishes: [
      { name: "Sushi", text: "Nació aquí como comida rápida. Para probarlo sin gastar mucho, empieza por un local de cinta; para algo mejor, mira los menús de mediodía, que suelen ser más baratos que la cena." },
      { name: "Tempura", text: "Marisco y verdura en un rebozado ligero. En los locales de barra te la sirven pieza a pieza, recién frita." },
      { name: "Ramen", text: "Hay de todos los estilos. El clásico de Tokio es el de soja, con caldo claro." },
    ],
  },
  {
    name: "Osaka",
    href: "/osaka",
    tour: "https://www.getyourguide.com/osaka-l1204/?q=food+tour&partner_id=NRWCY1R",
    dishes: [
      { name: "Takoyaki", text: "Bolas de masa con pulpo. Por dentro queman mucho: ábrelas y espera." },
      { name: "Okonomiyaki", text: "Masa con col y carne o marisco, todo mezclado y hecho a la plancha." },
      { name: "Kushikatsu", text: "Brochetas empanadas y fritas, típicas del barrio de Shinsekai. Si la salsa es compartida, moja la brocheta una sola vez." },
    ],
  },
  {
    name: "Kioto",
    href: "/kyoto",
    tour: "https://www.getyourguide.com/kyoto-l96826/?q=food+tour&partner_id=NRWCY1R",
    dishes: [
      { name: "Yudofu", text: "Tofu suave cocido a fuego lento, habitual cerca de los templos. Un menú ronda los 1.500-2.000 yenes." },
      { name: "Kaiseki", text: "Muchos platos pequeños según la temporada. Al mediodía cuesta bastante menos." },
      { name: "Matcha y wagashi", text: "Té verde en polvo con dulces. El más conocido es el de Uji, a un paseo en tren." },
    ],
  },
  {
    name: "Hiroshima",
    href: "/hiroshima",
    dishes: [
      { name: "Okonomiyaki en capas", text: "Aquí no se mezcla: una capa fina de masa, mucha col y fideos debajo. En el edificio Okonomimura hay más de veinte locales pequeños que lo sirven." },
      { name: "Ostras", text: "La provincia produce más de la mitad de las de Japón. En Miyajima las hacen a la parrilla." },
    ],
  },
  {
    name: "Fukuoka",
    href: "/fukuoka",
    dishes: [
      { name: "Ramen tonkotsu", text: "Caldo de hueso de cerdo, blanco y espeso, con fideos finos. Se puede pedir otra ración de fideos para el mismo caldo." },
      { name: "Mentaiko", text: "Huevas de abadejo picantes. Con arroz blanco se entienden mejor que solas." },
    ],
  },
  {
    name: "Kanazawa",
    href: "/kanazawa",
    dishes: [
      { name: "Jibuni", text: "Guiso de pato o pollo pasado por harina, que espesa el caldo. Lleva también gluten de trigo." },
      { name: "Kaisendon", text: "Arroz con pescado crudo encima. Lo sirven en el mercado de Omicho; compara precios, porque los hay muy turísticos." },
    ],
  },
  {
    name: "Nara",
    href: "/nara",
    dishes: [
      { name: "Kakinoha-zushi", text: "Sushi de caballa o salmón envuelto en una hoja de caqui. La hoja no se come. Aguanta bien en la mochila para un día de templos." },
    ],
  },
  {
    name: "Hokkaido",
    dishes: [
      { name: "Jingisukan", text: "Cordero a la plancha con verduras, hecho en la mesa. La ropa acaba oliendo." },
      { name: "Ramen de miso", text: "El de Sapporo, contundente y pensado para el frío." },
    ],
  },
  {
    name: "Okinawa",
    dishes: [
      { name: "Soki soba", text: "Fideos de trigo con costilla de cerdo. Pese al nombre, no llevan trigo sarraceno." },
      { name: "Taco rice", text: "Arroz con carne picada, lechuga y queso: herencia de las bases estadounidenses." },
    ],
  },
];

const cards = [
  { japanese: "小麦を食べられません。醤油や味噌に小麦が入っていますか？", romaji: "Komugi o taberaremasen. Shōyu ya miso ni komugi ga haitte imasu ka?", text: "No puedo comer trigo. ¿La salsa de soja o el miso llevan trigo?" },
  { japanese: "肉と魚を食べません。だしに魚を使っていますか？", romaji: "Niku to sakana o tabemasen. Dashi ni sakana o tsukatte imasu ka?", text: "No como carne ni pescado. ¿El caldo lleva pescado?" },
];

const faqs = [
  { q: "¿Hay que dejar propina?", a: "No. En Japón no es costumbre y lo más probable es que salgan detrás de ti a devolvértela." },
  { q: "¿El agua se paga?", a: "Casi nunca. Al sentarte te ponen un vaso de agua o de té gratis." },
  { q: "¿Está mal hacer ruido con los fideos?", a: "No, sorber ramen o soba es normal. Lo que sí está mal visto es sonarse la nariz en la mesa." },
  { q: "¿Hace falta reservar?", a: "Para ramen, cadenas y locales de barrio, no: se hace cola. Para kaiseki, sushi de barra y sitios conocidos, sí, y a veces con semanas de antelación." },
  { q: "¿Qué es lo que me han puesto sin pedirlo en la izakaya?", a: "Probablemente el otoshi, un aperitivo pequeño que se cobra como cubierto. Es habitual y suele costar unos cientos de yenes." },
];

const sources = [
  { label: "Japan Guide, tipos de restaurante y precios", url: "https://www.japan-guide.com/e/e2036.html" },
  { label: "Japan Guide, comer en un restaurante", url: "https://www.japan-guide.com/e/e2040.html" },
  { label: "Turismo de Japón, guía vegetariana", url: "https://www.japan.travel/en/guide/vegetarian-guide/" },
  { label: "Legal Nomads, Japón para celíacos", url: "https://www.legalnomads.com/gluten-free/japan/" },
  { label: "Japan Guide, la comida de Hiroshima", url: "https://www.japan-guide.com/e/e3408.html" },
  { label: "Ministerio de Agricultura, el jibuni", url: "https://local-cuisine.maff.go.jp/en/recipe/490/" },
];

const sectionTitle = "text-2xl font-bold text-gray-900 mb-4";
const paragraph = "text-gray-700 leading-relaxed mb-4";

export default function FoodPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Qué comer en Japón</h1>
      <p className="text-lg text-gray-700 mb-6">
        Se puede comer bien por menos de 1.000 yenes. Aquí tienes qué pedir en cada ciudad, cuánto cuesta y qué vigilar si no comes carne, pescado o gluten.
      </p>

      <nav aria-label="En esta página" className="flex flex-wrap gap-2 mb-10">
        {[
          ["#precios", "Precios"],
          ["#ciudades", "Por ciudad"],
          ["#konbini", "Konbini"],
          ["#gluten", "Sin gluten"],
          ["#vegetariano", "Vegetarianos"],
          ["#preguntas", "Preguntas"],
        ].map(([href, label]) => (
          <a key={href} href={href} className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 text-sm font-medium">{label}</a>
        ))}
      </nav>

      <section id="precios" className="mb-12 scroll-mt-24">
        <h2 className={sectionTitle}>Cuánto cuesta comer</h2>
        <p className={paragraph}>Precios orientativos por persona. Un truco que funciona en todas partes: muchos restaurantes caros tienen un menú de mediodía mucho más barato que la cena.</p>
        <ul className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-100">
          {prices.map((item) => (
            <li key={item.place} className="p-4 sm:flex sm:items-baseline sm:gap-4">
              <span className="font-bold text-gray-900 sm:w-56 block shrink-0">{item.place}</span>
              <span className="text-red-600 font-medium sm:w-36 block shrink-0">{item.price}</span>
              <span className="text-sm text-gray-600">{item.note}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-gray-600 mt-3">
          Pásalo a tu moneda con el <Link href="/currency" className="text-red-600 hover:underline">convertidor de yenes</Link> o calcula el viaje entero en el <Link href="/budget" className="text-red-600 hover:underline">presupuesto</Link>.
        </p>
      </section>

      <section id="ciudades" className="mb-12 scroll-mt-24">
        <h2 className={sectionTitle}>Qué pedir en cada ciudad</h2>
        <div className="space-y-6">
          {cities.map((city) => (
            <div key={city.name} className="bg-white rounded-xl border border-gray-100 p-5 sm:p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">{city.name}</h3>
              <dl className="space-y-3">
                {city.dishes.map((dish) => (
                  <div key={dish.name}>
                    <dt className="font-bold text-gray-900">{dish.name}</dt>
                    <dd className="text-gray-700">{dish.text}</dd>
                  </div>
                ))}
              </dl>
              {(city.href || city.tour) && (
                <p className="mt-4 text-sm flex flex-wrap gap-x-5 gap-y-2">
                  {city.href && <Link href={city.href} className="text-red-600 hover:underline">Guía de {city.name}</Link>}
                  {city.tour && (
                    <a href={city.tour} target="_blank" rel="noopener noreferrer sponsored" className="text-orange-700 hover:underline">
                      Rutas gastronómicas en GetYourGuide (enlace de afiliado)
                    </a>
                  )}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="konbini" className="mb-12 scroll-mt-24">
        <h2 className={sectionTitle}>Comer de konbini</h2>
        <p className={paragraph}>
          Los konbini son las tiendas de barrio que casi siempre abren las 24 horas: 7-Eleven, FamilyMart y Lawson son las tres grandes y hay más de 50.000 en todo el país. No son un último recurso. Un onigiri (bola de arroz rellena) y un sándwich de huevo resuelven un desayuno, y una bandeja de bento, una cena en el hotel.
        </p>
        <p className={paragraph}>
          En caja te preguntarán si calientas la comida; basta con asentir. En invierno busca el oden, un guiso que se sirve junto a la caja, y el pollo frito del mostrador caliente. Tira la basura en la propia tienda: fuera casi no hay papeleras.
        </p>
      </section>

      <section id="gluten" className="mb-12 scroll-mt-24">
        <h2 className={sectionTitle}>Si eres celíaco: lo que parece seguro y no lo es</h2>
        <p className={paragraph}>Japón es difícil sin gluten, porque el trigo está en las salsas y no se ve. Estos son los errores más comunes:</p>
        <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
          <li><strong>Salsa de soja:</strong> la normal lleva trigo. Eso afecta a casi todo lo que se marina, se guisa o se moja.</li>
          <li><strong>Soba:</strong> aunque sea de trigo sarraceno, la mayoría lleva también harina de trigo. La que es 100 % sarraceno se llama <em>jūwari</em> (<span lang="ja">十割</span>), y aun así puede cocerse en la misma agua y servirse con salsa de soja.</li>
          <li><strong>Sushi:</strong> el arroz puede llevar un vinagre o aliño con cereales, y muchas piezas van ya pintadas con salsa.</li>
          <li><strong>Miso:</strong> algunos se hacen con cebada o llevan trigo.</li>
          <li><strong>Té de cebada</strong> (<em>mugicha</em>, <span lang="ja">麦茶</span>): a veces es lo que te ponen gratis en la mesa en lugar de agua.</li>
        </ul>
        <p className={paragraph}>
          En las etiquetas, busca <span lang="ja">小麦</span> (trigo) y <span lang="ja">大麦</span> o <span lang="ja">麦</span> (cebada). Lleva tu propia salsa tamari sin gluten y una tarjeta que lo explique en japonés. En los sitios pequeños, cuenta con que haya contaminación cruzada.
        </p>
      </section>

      <section id="vegetariano" className="mb-12 scroll-mt-24">
        <h2 className={sectionTitle}>Vegetarianos y veganos: el problema es el caldo</h2>
        <p className={paragraph}>
          Un plato de verduras o de tofu puede no ser vegetariano, porque casi todo se cocina con <em>dashi</em>, un caldo que suele llevar pescado. Está en la sopa de miso, en los guisos y en la salsa de la tempura. Pregunta por el caldo, no solo por la carne.
        </p>
        <p className={paragraph}>
          Lo más seguro es el <em>shojin ryori</em>, la cocina vegetariana de los templos budistas, fácil de encontrar en Kioto y en el monte Koya. En las ciudades grandes también hay cada vez más locales veganos.
        </p>
        <h3 className="font-bold text-gray-900 mb-3">Para enseñar en el restaurante</h3>
        <div className="space-y-3">
          {cards.map((card) => (
            <div key={card.japanese} className="bg-white rounded-xl border border-gray-100 p-5">
              <p lang="ja" className="text-lg font-bold text-gray-900">{card.japanese}</p>
              <p className="text-red-600 italic text-sm mt-1">{card.romaji}</p>
              <p className="text-gray-700 text-sm mt-1">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="preguntas" className="mb-12 scroll-mt-24">
        <h2 className={sectionTitle}>Preguntas frecuentes</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 mb-1">{faq.q}</h3>
              <p className="text-gray-700 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="text-sm text-gray-600">
        <h2 className="font-bold text-gray-900 mb-2">Fuentes</h2>
        <p className="mb-2">Revisado el 1 de enero de 2027. Los precios son orientativos.</p>
        <ul className="list-disc pl-5 space-y-1">
          {sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{source.label}</a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
