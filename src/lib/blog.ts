export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  date: string;
  content: string;
  tags: string[];
}

// Klook pide que k_site sea el último parámetro; las etiquetas separan los clics de cada artículo en su panel.
const klook = (producto: string, articulo: string) =>
  `https://affiliate.klook.com/redirect?aid=128948&aff_label1=blog&aff_label2=${articulo}&k_site=${encodeURIComponent(`https://www.klook.com/es/activity/${producto}/`)}`;

export const blogPosts: BlogPost[] = [
  {
    slug: "guia-completa-viajar-japon",
    title: "Guia Completa para Viajar a Japon: Todo lo que Necesitas Saber",
    description: "La guia definitiva para viajar a Japon por primera vez: cuando ir, presupuesto, visado, transporte, itinerario de 14 dias, comida, alojamiento y consejos practicos.",
    category: "Guias",
    readTime: "15 min",
    date: "2026-08-01",
    tags: ["viajar a japon", "guia viajar japon", "como viajar a japon", "primer viaje a japon", "planificar viaje japon", "itinerario japon", "consejos viajar japon", "viaje japon blog"],
    content: `
Viajar a Japon es una experiencia que cambia la vida: templos milenarios, ciudades futuristas, comida increible y una cultura que sorprende en cada esquina. Pero tambien es un destino que exige planificacion. Esta guia completa para viajar a Japon reune todo lo que necesitas saber antes de comprar el billete.

## Cuando viajar a Japon: la mejor epoca

Japon tiene cuatro estaciones bien diferenciadas y cada una ofrece algo distinto:

- **Primavera (marzo-mayo):** la temporada de los cerezos en flor (sakura). Es la epoca mas popular y bonita, pero tambien la mas cara. Los precios de hoteles se disparan.
- **Verano (junio-agosto):** calor y humedad intensos, pero hay festivales espectaculares y fuegos artificiales. Junio es temporada de lluvias.
- **Otono (septiembre-noviembre):** las hojas rojas (koyo) pintan Kioto y Nikko. Clima agradable y paisajes increibles. Mi recomendacion personal.
- **Invierno (diciembre-febrero):** ideal para onsen en los Alpes japoneses, esqui y evitar aglomeraciones. Japon iluminado en Navidad es magico.

**Si puedes elegir, ve en otono o primavera.** Evita la Golden Week (finales de abril-principios de mayo), cuando todo Japon esta de vacaciones.

## Cuanto cuesta viajar a Japon

Japon ya no es el pais caro que era. Con el yen debil, viajar a Japon es mas barato que nunca. Un presupuesto realista:

- **Viaje economico:** 60-90 euros/dia (hostales, konbini, transporte publico)
- **Viaje medio:** 120-180 euros/dia (hoteles de 3 estrellas, restaurantes normales)
- **Viaje premium:** 250+ euros/dia (hoteles de lujo, cenas en restaurantes de renombre)

El billete de avion desde Espana cuesta entre 500 y 900 euros ida y vuelta. El alojamiento en Tokio ronda los 50-150 euros la noche. **Lleva efectivo:** Japon sigue siendo un pais muy de efectivo, aunque aceptan tarjeta en cadenas grandes.

## Visado y documentacion para viajar a Japon

Los espanoles no necesitan visado para estancias turisticas de hasta 90 dias. Solo necesitas:

- **Pasaporte** valido durante todo el viaje. Japon no exige 6 meses de margen, pero algunas aerolineas o paises de escala si
- **Billete de vuelta** (pueden pedirtelo en inmigracion)
- **Confirmacion de alojamiento** (aunque no siempre lo piden)

A la llegada al aeropuerto rellenaras un formulario de inmigracion y uno de aduanas. Ahora tambien puedes hacerlo online en Visit Japan Web para ahorrar tiempo.

## Vuelos a Japon y como llegar

Los vuelos directos desde Madrid y Barcelona tardan unas 13-14 horas. Las principales aeropuertos de llegada son:

- **Narita (NRT):** el mas comun para vuelos internacionales, a 1 hora de Tokio
- **Haneda (HND):** mas cercano a Tokio, cada vez con mas rutas internacionales
- **Kansai (KIX):** puerta de entrada a Kioto y Osaka

Para llegar al centro desde el aeropuerto usa el Narita Express o la Skyliner (desde Narita) o el monorrail y la linea Keikyu (desde Haneda). No cojas taxi a menos que sea emergencia: es carisimo.

## Transporte en Japon: JR Pass, Suica y el Shinkansen

### La tarjeta IC (Suica o Pasmo)

Es tu mejor amiga en Japon. Se compra en cualquier estacion, se recarga con efectivo y sirve para:

- Metro y trenes urbanos
- Autobuses
- Konbini (7-Eleven, Lawson, FamilyMart)
- Maquinas expendedoras y taquillas

### El Japan Rail Pass (JR Pass)

El JR Pass te da acceso ilimitado a la red de JR, incluido el **Shinkansen** (tren bala). Vale la pena si vas a moverte entre ciudades. Recuerda:

- **7 dias:** unos 50,000 yenes (~320 euros)
- **14 dias:** ~80,000 yenes
- **21 dias:** ~100,000 yenes

Antes de comprarlo, calcula si te sale rentable. Si solo haces Tokio-Kioto-Osaka, un billete de ida en shinkansen cuesta ~13,000 yenes, asi que un JR Pass de 7 dias solo se amortiza con al menos 3-4 viajes largos. Puedes usar la [calculadora gratuita de ViajApp](/jr-pass) para comprobarlo o leer [cuando merece la pena el JR Pass](/blog/merece-la-pena-jr-pass).

### El Shinkansen (tren bala)

El tren mas famoso del mundo. Es puntual (hasta el segundo), comodo y rapido:

- Tokio-Kioto: ~2h 20min
- Tokio-Osaka: ~2h 30min
- Tokio-Hiroshima: ~4h

Reserva asiento en los trenes Nozomi y Mizuho con el JR Pass solo si pagas suplemento; los trenes Hikari y Sakura si estan incluidos.

## Itinerario de 14 dias para viajar a Japon (ideal para primera vez)

### Dias 1-4: Tokio
El gigante futurista. Imprescindibles: Shibuya Crossing, Shinjuku, templo Sensoji en Asakusa, Akihabara, Harajuku, y el mercado de Toyosu, al lado de [teamLab Planets](${klook("25300-teamlab-planets-toyosu-tokyo-ticket", "guia")}). Dedica un dia a Nikko o Kamakura si tienes tiempo.

### Dias 5-6: Hakone o Fuji
El monte Fuji y sus onsen. Un ryokan (posada tradicional) con baños termales es una experiencia imprescindible. Ver el lago Ashi y el cablecar. Si no quieres dormir allí, hay [excursiones de un día al Fuji desde Tokio](${klook("2675-mount-fuji-classic-route-day-tour-tokyo", "guia")}).

### Dias 7-9: Kioto
La capital cultural de Japon. El santuario Fushimi Inari con sus miles de torii rojos, el bosque de bambu de Arashiyama, el barrio de Gion, y el templo dorado Kinkaku-ji.

### Dias 10-11: Nara
A 45 minutos de Kioto. Los ciervos libres del parque y el Gran Buda del templo Todai-ji. Media jornada basta.

### Dias 12-13: Osaka
La capital gastronomica. Dotonbori con sus luces de neon, el castillo de Osaka, y un dia en el parque de atracciones Universal Studios si te apetece.

### Dia 14: Osaka y vuelta a casa
Aprovecha para comprar souvenirs en Shinsaibashi y toma el vuelo desde Kansai.

Este itinerario es relajado y combina ciudad, naturaleza y cultura. Si tienes mas dias, anade Hiroshima (la bomba atomica y el santuario de Miyajima) o Kanazawa.

## Alojamiento en Japon: donde dormir

- **Ryokan:** posadas tradicionales con futon, tatami y onsen. La experiencia mas japonesa (80-300 euros/noche)
- **Hotel capsula:** barato y curioso, ideal para 1-2 noches (30-60 euros)
- **Hostal:** perfecto para presupuesto ajustado (25-50 euros/noche)
- **Business hotel:** el equilibrio ideal, pequeños pero comodos (50-100 euros)
- **Hotel occidental:** lo que esperas de un hotel clasico (100-250 euros)

**Reserva con antelacion.** En temporada de cerezos y otono los hoteles de Kioto se llenan meses antes.

## Comida en Japon: que probar

Japon es un paraiso gastronomico. Imprescindibles:

- **Ramen:** el plato de fideos mas reconfortante
- **Sushi y sashimi:** fresco, delicioso y asequible en los kaitenzushi (sushi rotativo)
- **Tempura:** fritura ligera de marisco y verduras
- **Okonomiyaki:** crepe-salvaje con repollo, especialidad de Osaka
- **Takoyaki:** bolas de pulpo, el street food rey
- **Kaiseki:** la alta cocina japonesa tradicional (si el presupuesto lo permite)
- **Convenience stores:** los onigiri, bentos y postres de 7-Eleven son adictivos y baratisimos

**Tip:** en las konbini los bento se descuentan 20-30% a partir de las 20:00.

## Apps imprescindibles para viajar a Japon

- **Google Maps:** funciona perfectamente para transporte
- **Google Translate:** con camara para menus y senales
- **Hyperdia o Jorudan:** para consultar horarios de tren
- **ViajApp:** la app gratis con planificador de viajes con mapa, calculadora de JR Pass, traductor de frases, conversor de moneda y guia de presupuesto

## Etiqueta: 10 reglas para no meter la pata

1. **No hables alto** en transporte publico; pon el telefono en silencio
2. **No comas caminando**; en Japon se come sentado
3. **Quitate los zapatos** en casas, ryokan y algunos restaurantes
4. **No des propina**; en Japon se considera de mal gusto
5. **Lleva pañuelo** para limpiarte las manos (no hay jabon en muchos banos)
6. **Recicla y separa la basura**; en la calle hay casi no hay papeleras
7. **No te pongas el abanico/paraguas de otros**... en realidad: no uses el movil en el tren ni hables por el
8. **Salta la linea en el metro** (los pasajeros se forman en orden)
9. **El lado izquierdo de las escaleras** para subir, el derecho para bajar (en Tokio)
10. **Sonrie y di "arigato"** siempre: te abrira puertas

## Preguntas frecuentes sobre viajar a Japon

### Es seguro viajar a Japon?
Japon es uno de los paises mas seguros del mundo. La delincuencia es minimisima y puedes caminar de noche sin problema.

### Necesito saber japones?
No. En Tokio y zonas turisticas mucha gente habla ingles basico, y las senales del transporte son bilingues. Aun asi, aprender 10 frases basicas (arigato, sumimasen, kudasai) cambia por completo la experiencia.

### Japones habla ingles?
Menos de lo que piensas, pero el turismo ha mejorado mucho. Ten a mano un traductor y los carteles del metro tienen nombres en ingles.

### Cuantos dias son recomendables para la primera vez?
De 10 a 14 dias es lo ideal. Con menos te quedaras corto; con mas, puedes explorar Japon mas profundo.

### Que epoca es mejor para evitar lluvia?
Otono (octubre-noviembre) y primavera (abril) son las menos lluviosas. Junio y septiembre son los meses mas humedos.

### Puedo beber agua del grifo?
Si, el agua del grifo en Japon es potable y de excelente calidad. Lleva una botella reutilizable.

## Resumen: viajar a Japon paso a paso

1. Decide la fecha (primavera u otono idealmente)
2. Compra el vuelo con 2-4 meses de antelacion
3. Reserva hoteles pronto, sobre todo en Kioto
4. Evalua si te conviene el JR Pass con una calculadora
5. Prepara la tarjeta Suica o compra una en el aeropuerto
6. Lleva efectivo (30-50% de tus pagos seran en cash)
7. Descarga ViajApp con el mapa interactivo y el traductor
8. Disfruta sin prisa y respeta las costumbres

Viajar a Japon no es un viaje mas: es una experiencia que cambia tu forma de ver el mundo. Con esta guia estas preparado para disfrutarlo al maximo. Si quieres planificar tu ruta con mapa, presupuesto y frases utiles, prueba la guia de viaje gratuita de [ViajApp](https://viajapp.app) y conviertelo en el viaje de tu vida.

[cta:presupuesto]

Los enlaces a Klook son de afiliado: si reservas desde ellos, ViajApp recibe una comisión y tú pagas lo mismo.
    `,
  },
  {
    slug: "viajapp-todo-necesitas-viajar-japon",
    title: "ViajApp: Todo lo que Necesitas para Viajar a Japon en 2026",
    description: "Descubre todas las herramientas gratuitas de ViajApp: Kit de Supervivencia interactivo, planificador de viajes, calculadora JR Pass, traductor y mas.",
    category: "Guias",
    readTime: "7 min",
    date: "2026-07-25",
    tags: ["app japon", "viajapp", "herramientas japon", "planificar viaje japon", "guia japon 2026"],
    content: `
Viajar a Japon puede ser abrumador: idioma diferente, transporte complejo, costumbres desconocidas. **ViajApp** nacio para resolver exactamente eso. Aqui te contamos todo lo que puedes hacer con ella.

## 1. Kit de Supervivencia Interactivo

El corazon de ViajApp es un mapa interactivo con **+100 puntos de interes** en 9 ciudades japonesas. Divide en 10 categorias:

- **💧 Agua** - Fuentes publicas para rellenar tu botella
- **🚻 Baños** - Baños limpios (incluye occidentales)
- **💴 ATM** - Cajeros que aceptan tarjetas extranjeras
- **🔒 Taquillas** - Para dejar equipaje en estaciones
- **📶 WiFi** - Zonas con conexion gratuita
- **🏪 24h** - Konbini abiertas toda la noche
- **🗑️ Papelera** - Contenedores de reciclaje
- **💊 Farmacia** - Matsumoto Kiyoshi, Tomod's
- **🚬 Fumar** - Zonas designadas (prohibido en la calle)
- **ℹ️ Info** - Oficinas de turismo multilingue

Filtra por ciudad y categoria. Los puntos aparecen en el mapa de tu ruta de viaje.

## 2. Planificador de Viajes con Mapa

Selecciona tus ciudades de destino, duracion del viaje e intereses (comida, cultura, naturaleza, anime...). ViajApp genera:

- **Itinerario dia por dia** con actividades recomendadas
- **Mapa interactivo** con la ruta optimizada y marcadores numerados
- **Survival Kit integrado** - ves los POIs mas cercanos a tu ruta
- **Costes estimados** de cada actividad
- **Links directos** a GetYourGuide y Klook para reservar

## 3. Calculadora de JR Pass

El Japan Rail Pass es una inversion importante (50,000 yenes por 7 dias). Nuestra calculadora:

- Introduce las ciudades que vas a visitar
- Analiza si el JR Pass te conviene en funcion de tu ruta
- Muestra el desglose en euros
- Incluye alternativas: tarjeta IC (Suica/Pasmo) vs JR Pass

## 4. Traductor Japones-Espanol

+120 frases traducidas organizadas por categorias: transporte, restaurantes, compras, emergencias. Funciona con deteccion automatica del idioma de entrada.

Frases como "Donde esta la estacion mas cercana?" o "Esto es vegetariano?" al alcance de un click.

## 5. Buscador de Vuelos

Comparador con 45+ ciudades de origen (Espa~na, Latinoamerica, Europa, EE.UU.). Busca por ciudad o introduce codigo IATA directamente.

## 6. Blog con Contenido Automatico

Sistema de generacion automatica de articulos sobre cultura japonesa, guias de ciudades, gastronomia y consejos practicos. Nuevo contenido cada pocos dias sin depender de IA.

## 7. Paginas de Ciudades Detalladas

Tokio, Kioto, Osaka, Hiroshima, Nara, Kanazawa, Hakone y Fukuoka. Cada ciudad con:

- Lugares imprescindibles
- Comida recomendada
- Transporte local
- Links de afiliado a Booking, GetYourGuide y Amazon

## Proximamente

- **Shopping List** - Lista de productos y tiendas con sharing
- **Cash vs Card Map** - Donde pagar con tarjeta vs efectivo
- **Food Allergy Card** - Tarjeta traducida para alergias alimentarias

---

**ViajApp es 100% gratis.** Sin registro obligatorio. Sin ads invasivos. Creada por viajeros, para viajeros.

> [Visita ViajApp](https://viajapp.app) y empieza a planificar tu viaje a Japon.

[cta:itinerario]
    `,
  },
  {
    slug: "10-consumidor-ahorrar-dinero-japon",
    title: "10 Formas de Ahorrar Dinero en Japon en 2026",
    description: "Descubre como viajar a Japon gastando menos. Tips reales de ahorradores: konbini, JR Pass, alojamiento barato y mas.",
    category: "Ahorro",
    readTime: "5 min",
    date: "2026-07-15",
    tags: ["ahorrar dinero japón", "viajar barato japon", "tips japon economicos", "presupuesto japon"],
    content: `
## 1. Come en Konbini (tiendas de conveniencia)

Las konbini como 7-Eleven, Lawson y FamilyMart tienen comida deliciosa y barata. Un bento cuesta entre 300-600 yenes (2-4 euros). Los onigiri cuestan apenas 120-150 yenes.

**Pro tip:** Los bento se descuentan 20-30% despues de las 8pm.

## 2. Usa el JR Pass sabiamente

El JR Pass de 7 dias cuesta ~50,000 yenes. Si planeas hacer Tokyo-Kioto-Osaka y volver a Tokio, no compensa: los billetes sueltos cuestan unos 28,400 yenes. Mira [cuando merece la pena el JR Pass](/blog/merece-la-pena-jr-pass) antes de comprarlo.

## 3. Alojamiento en hostales y capsule hotels

Los hostales cuestan 2,000-4,000 yenes/noche. Los capsule hotels 3,000-5,000. Mucho mas barato que un hotel (8,000+).

## 4. Agua del grifo es potable

No compres botellas. Lleva una botella reutilizable y rellena en estaciones de tren que tienen fuentes gratuitas.

## 5. Usa transporte publico, no taxis

Un taxi corto cuesta 1,500+ yenes. El metro cuesta 170-300 yenes por viaje. Compra una Suica o Pasmo card.

## 6. Aprovecha los 100-yen shops

Daiso, Seria y Can Do tienen de todo por 100 yenes. Souvenirs, utensilios de cocina, accesorios.

## 7. Templos gratuitos

Muchos templos y santuarios son gratuitos. Meiji Jingu, Sensoji, Fushimi Inari no cuestan nada.

## 8. Almuerzo en vez de cena

Los restaurantes ofrecen "lunch sets" mucho mas baratos que los platos de la noche. Un lunch puede costar 800-1,200 yenes vs 2,000+ en la noche.

## 9. Evita el roaming

Compra un eSIM antes de viajar. Datos ilimitados por 15-20 euros/mes. Mucho mas barato que el roaming.

## 10. Descarga ViajApp

Nuestra app tiene conversor de moneda, guias de restaurantes y mapa interactivo. Todo gratis para ayudarte a gastar menos.

[cta:presupuesto]
    `,
  },
  {
    slug: "guia-completa-tokio-primerizo",
    title: "Guia Completa de Tokio para Primerizos",
    description: "Todo lo que necesitas saber para tu primer viaje a Tokio: transporte, barrios que visitar, comida recomendada y consejos practicos.",
    category: "Guias",
    readTime: "8 min",
    date: "2026-07-10",
    tags: ["guia tokio", "tokio primerizo", "que hacer en tokio", "tokio japon"],
    content: `
## Los barrios imprescindibles

### Shibuya
El cruce mas famoso del mundo. Visita el Hachiko statue y el Shibuya Sky para vistas panoramicas. Al mirador se entra con hora reservada: puedes comprar la [entrada de Shibuya Sky en Klook](${klook("70672-shibuya-sky-tokyo", "tokio")}).

### Shinjuku
Estacion mas grande del mundo. Kabukicho para vida nocturna, Golden Gai para bares pequeños, Omoide Yokocho para ramen.

### Asakusa
El templo Sensoji es imprescindible. La calle Nakamise tiene souvenirs tradicionales. Al otro lado del río está la Tokyo Skytree, con [entradas en Klook](${klook("41352-tokyo-skytree", "tokio")}).

### Akihabara
El barrio de los animes, manga y electronica. Tiendas de pisos y maid cafes.

### Harajuku
Takeshita Street para moda juvenil, Meiji Jingu para un santuario tranquilo.

## Transporte en Tokio

Compra una tarjeta Suica o Pasmo en la estacion. Sirve para metro, trenes y hasta konbini. El metro es limpio, puntual y seguro.

Si vas a hacer muchos viajes en metro, el [Tokyo Subway Ticket](${klook("1552-subway-ticket-tokyo", "tokio")}) te deja usarlo sin límite durante 24, 48 o 72 horas. Vale en las líneas de Tokyo Metro y Toei, pero no en los trenes JR.

## Comida que debes probar

- **Ramen** en Ichiran o Fuunji
- **Sushi** en un kaitenzushi (sushi rotativo) por 100 yenes/plato
- **Tempura** en un tempura-ya
- **Wagyu** en un yakiniku (parrilla japonesa)

## Consejos importantes

- No comas caminando. En Japon se come sentado.
- Descarga un traductor offline. Muy util para menus.
- Los cajeros 7-Eleven aceptan tarjetas extranjeras.

[cta:itinerario]

Los enlaces a Klook son de afiliado: si reservas desde ellos, ViajApp recibe una comisión y tú pagas lo mismo.
    `,
  },
  {
    slug: "mejores-estaciones-para-viajar-japon",
    title: "Las Mejores Estaciones para Viajar a Japon",
    description: "Cada estacion en Japon tiene algo especial: cerezos en primavera, festivales en verano, hojas rojas en otono y nieve en invierno.",
    category: "Planificacion",
    readTime: "6 min",
    date: "2026-07-05",
    tags: ["mejor epoca japon", "cuando viajar japon", "cerezos japon", "hojas rojas japon"],
    content: `
## Primavera (Marzo-Mayo): Los cerezos

La estacion mas popular. Los sakura florecen entre finales de marzo y abril. Los mejores lugares para verlos: Ueno Park (Tokio), Maruyama Park (Kioto), Osaka Castle.

**Consejo:** Reserva alojamiento con 3 meses de antelacion. Los precios suben 50%.

## Verano (Junio-Agosto): Festivales y fuegos artificiales

Junio-Julio es temporada de lluvias (tsuyu). Agosto es caluroso pero lleno de festivales (matsuri). Los fuegos artificiales (hanabi) son espectaculares.

**Consejo:** Lleva un abanico y mantente hidratado.

## Otono (Septiembre-Noviembre): Hojas rojas

Los momiji (hojas rojas) pintan los templos de rojo y naranja. Los mejores lugares: Nikko, Kioto (Tofukuji), Hakone.

**Consejo:** Noviembre es la mejor平衡 entre buen clima y belleza natural.

## Invierno (Diciembre-Febrero): Nieve y onsen

Hokkaido y las montanas de Nagano tienen nieve perfecta para esquiar. Los onsen (baños termales) son especialmente disfrutables con nieve.

**Consejo:** Diciembre tiene buenos precios excepto Año Nuevo.

[cta:meteorologo]
    `,
  },
  {
    slug: "frases-esenciales-japones-viajeros",
    title: "30 Frases en Japones que Todo Viajero Debe Conocer",
    description: "No necesitas hablar japones perfectamente. Estas 30 frases te ayudaran a comunicarte, ser cortes y disfrutar mas de tu viaje.",
    category: "Idioma",
    readTime: "4 min",
    date: "2026-06-28",
    tags: ["frases japones", "japones basico", "aprender japones", "comunicarse japon"],
    content: `
## Saludos y cortesia

1. **Konnichiwa** (Hola) - Para el dia
2. **Ohayou gozaimasu** (Buenos dias) - Antes de las 10am
3. **Konbanwa** (Buenas tardes/noches) - Despues de las 5pm
4. **Arigatou gozaimasu** (Muchas gracias) - Formal
5. **Sumimasen** (Disculpe/Perdon) - El mas util de todos

## En restaurantes

6. **Kudasai** (Por favor) - Cuando pidas algo
7. **Oishii** (Delicioso) - Para elogiar la comida
8. **Okaikei onegaishimasu** (La cuenta, por favor)
9. **Tabemasen** (No como eso) - Para restricciones alimentarias
10. **Biiru hitotsu** (Una cerveza, por favor)

## En transporte

11. **Doko desu ka?** (Donde esta?)
12. **Eki wa doko desu ka?** (Donde esta la estacion?)
13. **Kippu** (Boleto)
14. **Tasukete** (Ayuda) - En emergencia

## Compras

15. **Ikura desu ka?** (Cuanto cuesta?)
16. **Takai** (Caro)
17. **Yasui** (Barato)
18. **Kore wo kudasai** (Este, por favor) - Señalando
19. **Cardo wa?** (Aceptan tarjeta?)

## Cortesia diaria

20. **Otsukaresama desu** (Gracias por tu trabajo)
21. **Itadakimasu** (Antes de comer)
22. **Gochisousama** (Despues de comer)
23. **Shitsurei shimasu** (Perdon por molestar)
24. **Douzo** (Adelante/Por favor)

## Emergencias

25. **Tasukete kudasai** (Ayudeme, por favor)
26. **Byouin wa doko?** (Donde esta el hospital?)
27. **Keisatsu** (Policia)
28. **Benjo** (Bano) - Muy util!
29. **Wakarimasen** (No entiendo)
30. **Eigo wa?** (Habla ingles?)

**Tip:** Descarga ViajApp para tener un traductor con audio siempre a mano.

[cta:frases]
    `,
  },
  {
    slug: "que-comer-japon-guia-gastronomica",
    title: "Que Comer en Japon: Guia Gastronomica Completa",
    description: "Desde ramen y sushi hasta wagyu y matcha. Descubre la mejor gastronomia de Japon con precios recomendados y donde encontrarla.",
    category: "Comida",
    readTime: "7 min",
    date: "2026-06-20",
    tags: ["comida japonesa", "gastronomia japon", "ramen japon", "sushi japon", "wagyu"],
    content: `
## Los must-try de la gastronomia japonesa

### Ramen
Cada region tiene su estilo: tonkotsu (Okinawa), miso (Sapporo), shoyu (Tokio). Precios: 800-1,200 yenes.

**Donde probar:** Ichiran (cadena), Fuunji (Shinjuku), Afuri (ramen de limon).

### Sushi
Desde kaitenzushi (sushi rotativo) por 100 yenes/plato hasta sushi premium en el Mercado de Tsukiji.

### Tempura
Mariscos y verduras rebozadas y fritas. Un plato de tempura cuesta 1,000-2,000 yenes.

### Yakitori
Brochetas de pollo a la parrilla. Perfectas con cerveza. 100-200 yenes por brocheta.

### Wagyu
La mejor carne del mundo. Un plato de wagyu cuesta 3,000-15,000 yenes. En yakiniku o como steak.

### Udon
Fideos gruesos en caldo. Sencillo y delicioso. 500-800 yenes.

### Okonomiyaki
Tortilla salada japonesa. Osaka y Hiroshima tienen los mejores.

### Matcha
Helado, tartas, dulces. El sabor mas unico de Japon.

## Comida de konbini (barata y buena)

- Bento: 300-600 yenes
- Onigiri: 120-150 yenes
- Ramen instantaneo: 200-300 yenes
- Pan: 150-300 yenes

## Propina: NO se da en Japon

En Japon no hay propina. Incluso se considera grosero. El precio es el precio.

[cta:comida]
    `,
  },
  {
    slug: "error-comunes-viajar-japon",
    title: "10 Errores Comunes al Viajar a Japon (y Como Evitarlos)",
    description: "No cometas estos errores que hacen los turistas por primera vez en Japon. Aprende de los errores de otros para tener un viaje perfecto.",
    category: "Consejos",
    readTime: "5 min",
    date: "2026-06-15",
    tags: ["errores japon", "consejos japon", "tips viaje japon", "turista japon"],
    content: `
## 1. No reservar con suficiente antelacion

Los hoteles y vuelos se llenan rapido en temporada alta (abril y octubre). Reserva con 3-6 meses de antelacion.

## 2. No traer efectivo suficiente

Japon sigue siendo una sociedad de efectivo. Muchos restaurantes y tiendas pequenas no aceptan tarjeta. Lleva al menos 10,000 yenes en efectivo.

## 3. No respetar las reglas del tren

No comas en el tren (excepto trenes bala). No hables por telefono. No reserves asientos que no vas a usar.

## 4. Comprar souvenirs en el aeropuerto

Los precios en el aeropuerto son 2-3 veces mas caros. Compra en los 100-yen shops o en los souvenirs de los templos.

## 5. No aprender frases basicas

Inglés es limitado fuera de Tokyo. Aprende 10-15 frases basicas en japones. La gente lo apreciara mucho.

## 6. No probar la comida local

Los turistas comen en McDonald's porque "no saben que es". Pide recomendaciones o usa ViajApp para encontrar restaurantes.

## 7. No traer calzado comodo

Caminaras 15,000-25,000 pasos al dia. Trae zapatillas comodos y calcetines extra.

## 8. No usar el luggage forwarding

Takkyubin envia tu equipaje de hotel en hotel por ~2,000 yenes. No arrastres maletas por el metro.

## 9. Ignorar los onsen

Los baños termales son una experiencia unica. No tengas verguenza, todos estan desnudos.

## 10. No descarga apps utiles

Descarga: Google Maps, ViajApp, Google Translate (con japon offline), una app de trenes.

[cta:transporte]
    `,
  },
  {
    slug: "nuevas-herramientas-viajapp-2026",
    title: "Nuevas Herramientas de ViajApp: Tu Viaje a Japon Ahora es Mas Facil que Nunca",
    description: "Descubre las nuevas funciones de ViajApp: mapa interactivo del planificador de viajes, gastos compartidos, consejos de la comunidad y mucho mas.",
    category: "Novedades",
    readTime: "4 min",
    date: "2026-07-22",
    tags: ["viajapp", "nuevas funciones", "herramientas viaje japon", "planificador viaje"],
    content: `
## Mapa Interactivo del Planificador de Viajes

El generador de itinerarios ahora incluye un **mapa interactivo** que muestra tu recorrido por Japon con OpenStreetMap. Puedes ver las ciudades que visitaras, la ruta que seguiras y cuantos dias pasaras en cada lugar.

El mapa se genera automaticamente cuando creas un itinerario. Los marcadores numerados muestran el orden de las ciudades, y una linea punteada conecta todos los puntos del recorrido.

## Gastos Compartidos

ViajApp ahora permite crear **grupos de gastos compartidos** para viajar con amigos o familia. Puedes:

- Crear un grupo con tus companeros de viaje
- Anadir gastos y dividirlos entre los miembros
- Ver balances pendientes (quien le debe a quien)
- Eliminar gastos que ya estan pagados

Perfecto para grupos que viajan juntos y no quieren llevar cuentas complicadas.

## Consejos de la Comunidad

La seccion de **consejos de la comunidad** permite a los viajeros compartir sus mejores tips. Cada consejo puede tener likes y categorias, y los usuarios pueden filtrar por ciudades o temas de interes.

## 8 Paginas de Ciudades

ViajApp ahora tiene paginas dedicadas para las 8 ciudades mas importantes de Japon:

- **Tokio** - Shibuya, Shinjuku, Asakusa, Akihabara
- **Kioto** - Templos, geishas, arroz
- **Osaka** - Street food, vida nocturna
- **Hiroshima** - Memorial de la paz, Miyajima
- **Nara** - Ciervos, templos antiguos
- **Fukuoka** - Ramen, mercados
- **Hakone** - Onsen, vistas del Fuji
- **Kanazawa** - Jardines, artesania

Cada pagina incluye que ver, donde comer, barrios recomendados y enlaces para reservar actividades.

## Pagina de Herramientas

Si no sabes que herramienta usar, la nueva **pagina de herramientas** muestra todas las funcionalidades disponibles: calculadora de JR Pass, generador de viajes, traductor con camara, cartera digital y mas.

## Blog con Respaldo Local

El blog de ViajApp ahora funciona con **respaldo local**. Si el servidor no esta disponible, los articulos se cargan directamente desde la cache del navegador. Nunca te pierdes contenido.

---

Prueba todas las herramientas en [viajapp.app](https://www.viajapp.app) y descubre como ViajApp puede hacer tu viaje a Japon mas facil y organizado.

[cta:itinerario]
    `,
  },
  {
    slug: "volar-a-japon-vuelos-largos",
    title: "Volar a Japon: Guia para Sobrevivir a un Vuelo de 13 Horas",
    description: "Como llegar comodo y descansado al vuelo de 13-14 horas a Japon: consejos para dormir en el avion, ropa comoda, higiene, jet lag y los productos imprescindibles.",
    category: "Vuelos",
    readTime: "7 min",
    date: "2026-08-07",
    tags: ["volar a japon", "vuelo largo japon", "vuelo 13 horas", "como dormir en el avion", "jet lag japon", "que llevar en el avion", "comodidad en avion"],
    content: `
Volar a Japon desde Espana es un viaje largo: los vuelos directos desde Madrid y Barcelona tardan entre 13 y 14 horas. Es como pasar medio dia encerrado en un asiento. La diferencia entre llegar destrozado y llegar funcionando esta en prepararlo bien: estrategia para dormir, ropa comoda, un poco de higiene y los productos adecuados.

En esta guia te cuento como sobrevivir (y disfrutar) un vuelo largo a Japon, y que productos valen la pena comprar antes de despegar.

## Por que el vuelo a Japon es diferente

Un vuelo transoceanico no es un vuelo normal:

- **13-14 horas** seguidas en el asiento, casi el doble de un vuelo a Nueva York
- **Cambio horario de +8 horas**: llegas al atardecer cuando en Espana es mediodia
- **Aire muy seco** en cabina que deshidrata piel, labios y garganta
- **Escasa actividad**: estar sentado tantas horas afecta la circulacion de las piernas

Con eso en mente, la clave es simple: dormir cuando puedas, moverte cuando toque e hidratarte siempre.

## Como dormir en el avion (estrategia real)

Dormir en un asiento de clase turista se puede, pero no ocurre solo. Esto funciona:

- **Ajusta el reloj a la hora de Japon** nada mas sentarte. Duerme y despierta segun el horario japones, no el de casa. Asi reduces el jet lag.
- **Cena y pantallas fuera**. Despues de la comida principal, apaga la pantalla y baja la luz.
- **Almohadilla cervical + antifaz + tapones o auriculares** son la combinacion ganadora. La almohadilla sujeta el cuello, el antifaz bloquea la luz y el sonido deja de existir.
- **No te quedes en la posicion de la muerte**: reclina un poco el asiento y apoya la almohadilla en la ventanilla si puedes.

### Los imprescindibles para dormir

- [Almohadilla cervical de viaje](https://www.amazon.es/s?k=almohadilla+cervical+avion&tag=viajapp-21): la base de todo. Con memoria y ajustable, no ocupa espacio en la mochila.
- [Antifaz para dormir](https://www.amazon.es/s?k=antifaz+dormir+avion&tag=viajapp-21): la luz de cabina apenas se atenua. Un buen antifaz lo soluciona.
- [Auriculares con cancelacion de ruido](https://www.amazon.es/s?k=auriculares+cancelacion+ruido&tag=viajapp-21): el motor, los vecinos y los llantos desaparecen. La mejor inversion para vuelos largos.
- [Tapones de oido](https://www.amazon.es/s?k=tapones+oidos+dormir&tag=viajapp-21): plan B barato que cabe en el bolsillo.

## Ropa y calzado comodo

Lo que llevas puesto importa mas que cualquier producto. La regla de oro: **capas**.

- **Pantalones elasticos o joggers**: nada que apriete la cintura 13 horas.
- **Zapatillas o calzado que puedas aflojar**: cambiate las botas al despegar. Los pies se hinchan en cabina.
- **Una capa fina o sudadera**: la temperatura baja por la noche y las mantas de la aerolinea no siempre alcanzan.
- **Calcetines de compresion**: previenen la hinchazon de tobillos y piernas. Se nota muchisimo al aterrizar.

- [Calcetines de compresion](https://www.amazon.es/s?k=calcetines+compresion+vuelo&tag=viajapp-21): imprescindibles en vuelos de mas de 8 horas.
- [Cojin lumbar de viaje](https://www.amazon.es/s?k=cojin+lumbar+viaje&tag=viajapp-21): salva la espalda baja cuando la silla no ayuda.
- [Zapatillas plegables](https://www.amazon.es/s?k=zapatillas+plegables+viaje&tag=viajapp-21): ligeras y ocupan nada.

## Higiene en la cabina

La cabina reseca todo: piel, labios, ojos y garganta. Un mini ritual a mitad de vuelo cambia la sensacion por completo:

- **Bebe agua con frecuencia**. Pedir un vaso cada hora es normal en vuelos largos.
- **Balsamo de labios y crema hidratante** al alcance de la mano.
- **Cepillate los dientes** a mitad de vuelo. Es el gesto que mas refresca.
- **Pasea por el pasillo** cada 1-2 horas y mueve tobillos y piernas: la mejor prevencion contra las piernas cansadas.

- [Neceser de viaje tamano avion](https://www.amazon.es/s?k=neceser+viaje+tamano+avion&tag=viajapp-21): para llevar liquidos en formato mini en el equipaje de mano.
- [Balsamo labial hidratante](https://www.amazon.es/s?k=balsamo+labial+hidratante&tag=viajapp-21): tu labios te lo agradeceran al aterrizar.
- [Kit de cepillo y pasta](https://www.amazon.es/s?k=cepillo+dientes+viaje+mini&tag=viajapp-21): refrescante y ocupa un hueco minimo.

## Electronica y entretenimiento

Un vuelo de 13 horas tiene mucha pantalla por delante. La pantalla del asiento ayuda, pero prepara lo tuyo:

- **Descarga contenido antes**: series, peliculas, musica y mapas offline. En el avion no hay wifi fiable (y en Japon lo veras al llegar).
- **Power bank cargado**: por si el puerto de carga del asiento no funciona.
- **Un e-reader** es ideal: ocupa cero espacio y aguanta semanas sin cargar.

- [Power bank de 10000mAh](https://www.amazon.es/s?k=power+bank+10000mah&tag=viajapp-21): capacidad suficiente para dos cargas completas.
- [E-reader](https://www.amazon.es/s?k=e-reader+kindle&tag=viajapp-21): ligero, con miles de libros y bateria eterna.
- [Botella de agua plegable](https://www.amazon.es/s?k=botella+agua+plegable+viaje&tag=viajapp-21): rellenala tras el control de seguridad y ahorra en botellas de agua.

## Jet lag: llega ajustado a la hora japonesa

El jet lag se combate desde el avion:

- **La noche antes del vuelo**: duerme normal, no acumules deudas.
- **En el vuelo**: duerme segun la noche de Japon (la hora de Tokio). Si despegas por la tarde desde Madrid, intenta dormir pronto.
- **Al llegar**: sol, paseo y horario japones desde el minuto uno, aunque tengas sueno. Nada de siesta de 4 horas a las 5 de la tarde.
- **Cafeina**: solo por la manana segun la hora de Japon.

## Lista rapida del equipaje de mano

Todo esto en la mochila que va contigo en cabina:

- Pasaporte y billetes
- Almohadilla cervical, antifaz y tapones
- Cargador, cable y power bank
- Balsamo labial, crema y cepillo
- Capa fina de abrigo
- Muda de ropa interior y calcetines
- Medicacion personal en formato permitido

## La guia completa de productos

Esta guia es el resumen. Si quieres la lista completa con precios orientativos y mas opciones por categoria (descanso, comodidad, higiene, electronica y entretenimiento), entra en la [pagina de comodidad en vuelos largos](https://www.viajapp.app/vuelo-comodo).

Y cuando aterrices en Narita o Haneda, recuerda que Japón te espera con sus trenes puntuales y su comida increible. Con el vuelo superado, lo mejor esta por llegar.

[cta:equipaje]
    `,
  },
  {
    slug: "merece-la-pena-jr-pass",
    title: "¿Merece la pena el JR Pass en 2026? Tres rutas con números",
    description: "Para Tokio, Kioto y Osaka el JR Pass no compensa. Comparamos su precio de 2026 con los billetes sueltos en tres rutas para que sepas cuándo comprarlo.",
    category: "Guias",
    readTime: "5 min",
    date: "2026-12-23",
    tags: ["jr pass", "merece la pena jr pass", "jr pass 2026", "precio jr pass", "japan rail pass", "shinkansen precio", "trenes japon"],
    content: `
Para la ruta clásica, Tokio, Kioto, Osaka y vuelta a Tokio, **el JR Pass no compensa**: los billetes sueltos cuestan unos 28.400 yenes y el pase de 7 días, 50.000. Empieza a salir a cuenta cuando juntas varios trayectos muy largos en una misma semana, por ejemplo si llegas hasta Fukuoka y vuelves.

## Cuánto cuesta el JR Pass

El precio depende de dónde lo compres. Estos son los del pase ordinario para un adulto:

- **7 días:** 50.000 yenes en la web oficial, 53.000 en agencias fuera de Japón
- **14 días:** 80.000 yenes en la web oficial, 84.000 en agencias
- **21 días:** 100.000 yenes en la web oficial, 105.000 en agencias

Los niños de 6 a 11 años pagan la mitad. Con el cambio de finales de diciembre de 2026, 50.000 yenes son unos 290 euros. Confirma el precio en la [web oficial del Japan Rail Pass](https://japanrailpass.net/en/purchase/price/) antes de pagar.

## Tres rutas con números

He sumado asientos reservados en trenes Hikari, Kodama o Sakura, que son los que cubre el pase, en temporada normal y con las [tarifas de smartEX](https://smart-ex.jp/en/product/plan/service/), la web oficial de reservas. En taquilla pagarás unos 200 yenes más por trayecto.

### Ruta 1: Tokio, Kioto, Osaka y vuelta a Tokio

- Tokio a Kioto: 13.650 yenes
- Kioto a Osaka en tren local: 580 yenes
- Osaka a Tokio: 14.200 yenes
- **Total: 28.430 yenes. Con el pase pagarías 21.570 de más.**

### Ruta 2: Tokio, Kioto, Hiroshima y vuelta a Tokio

- Tokio a Kioto: 13.650 yenes
- Kioto a Hiroshima: 11.100 yenes
- Hiroshima a Tokio: 18.710 yenes
- **Total: 43.460 yenes. El pase sigue costando 6.540 más.** Solo se acerca si añades otras excursiones en trenes JR.

### Ruta 3: Tokio, Kioto, Hiroshima, Fukuoka y vuelta a Tokio

- Tokio a Kioto: 13.650 yenes
- Kioto a Hiroshima: 11.100 yenes
- Hiroshima a Fukuoka: 8.900 yenes
- Fukuoka a Tokio: 22.550 yenes
- **Total: 56.200 yenes. Aquí el pase ahorra 6.200**, siempre que hagas los cuatro trayectos en 7 días.

¿Tu ruta es otra? Prueba con la calculadora:

[cta:jrpass]

## El truco que más ahorra: no volver a Tokio

Si llegas a Tokio y te vas desde Osaka, te quitas el tren de vuelta. La ruta 1 baja de 28.430 a 14.230 yenes, además de ahorrarte unas dos horas y media de viaje. Compara el precio de ese vuelo antes de pensar en el pase.

## Lo que el pase no incluye

- **Nozomi y Mizuho**, los trenes más rápidos. Puedes subir pagando un [suplemento](https://japanrailpass.net/en/use/special-ticket/): 4.960 yenes entre Tokio y Kioto y 6.500 entre Tokio e Hiroshima, por trayecto. El Nozomi tarda unas 2 horas y 15 minutos hasta Kioto y el Hikari unos 25 minutos más.
- **El metro** de Tokio, Kioto y Osaka. En Tokio puedes usar el [Tokyo Subway Ticket](${klook("1552-subway-ticket-tokyo", "jrpass")}), con viajes ilimitados durante 24, 48 o 72 horas.
- **Los trenes privados.** Para Hakone, por ejemplo, el pase solo te lleva hasta Odawara. Desde allí puedes moverte con el [Hakone Freepass](${klook("821-hakone-transport-day-pass-tokyo", "jrpass")}), que incluye el tren, los autobuses, el teleférico y el barco de la zona.

Sí incluye el monorraíl del aeropuerto de Haneda y el ferri de JR a Miyajima, salvo la tasa de visitante de 100 yenes.

## Si pasas por Kanazawa

Mira el [Hokuriku Arch Pass](https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/), que une Tokio con Kioto y Osaka por Kanazawa. Cuesta 35.000 yenes y dura 7 días. De Tokio a Kioto por Kanazawa pagarías unos 22.100 yenes en billetes sueltos, así que compensa si haces ese camino de ida y vuelta, pero no para un solo sentido.

## Cómo decidir en un minuto

1. Apunta solo los trayectos entre ciudades. Los viajes en metro no cuentan.
2. Mira cuántos caben en 7 días seguidos, que es como corre el pase.
3. Si suman menos de 50.000 yenes, compra billetes sueltos.
4. Si suman más, compra el pase en la web oficial, que es más barata que las agencias y te deja reservar asientos antes de llegar.

Cuando sepas cuánto se va en trenes, añádelo al resto del viaje:

[cta:presupuesto]

Precios consultados el 23 de diciembre de 2026. Los trenes cambian de tarifa según la temporada. Los enlaces a Klook son de afiliado: si reservas desde ellos, ViajApp recibe una comisión y tú pagas lo mismo.
    `,
  },
  {
    slug: "yenes-a-euros-que-comprar-japon",
    title: "1.500 yenes en euros y qué compras con eso en Japón",
    description: "1.500 yenes son unos 8,70 euros: dos días de metro en Tokio. Mira cuánto son 500, 800, 8.000 o 18.000 yenes y qué se compra en Japón con cada cantidad.",
    category: "Ahorro",
    readTime: "4 min",
    date: "2026-12-23",
    tags: ["yenes a euros", "1500 yenes a euros", "8000 yenes a euros", "800 yenes a euros", "precios en japon", "cuanto cuesta comer en japon"],
    content: `
**1.500 yenes son 8,68 euros** con el cambio del 23 de diciembre de 2026, cuando el [Banco Central Europeo](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-jpy.en.html) publicó 172,73 yenes por euro. Dan para dos días de metro en Tokio o para un ramen y un onigiri.

Otras cantidades, con el mismo cambio:

- **500 yenes:** 2,89 €
- **800 yenes:** 4,63 €
- **1.000 yenes:** 5,79 €
- **1.500 yenes:** 8,68 €
- **5.000 yenes:** 28,95 €
- **8.000 yenes:** 46,32 €
- **18.000 yenes:** 104,21 €
- **50.000 yenes:** 289,47 €

¿Buscas otra cantidad? El conversor usa el cambio más reciente:

[cta:moneda]

## El truco para calcular de cabeza

Quita tres ceros y multiplica por seis. Si un menú cuesta 1.500 yenes, son 1,5 por 6: unos 9 euros. El resultado sale un poco más alto que el real, que es el lado bueno para equivocarse.

## Qué compras con menos de 500 yenes

- **Un plato de sushi en una cadena:** desde 110 yenes (0,64 €) en Kura y desde 120 en Sushiro.
- **Un onigiri de 7-Eleven:** entre 182 y 215 yenes, poco más de un euro.
- **Un bol de ternera con arroz en Sukiya:** 480 yenes (2,78 €) el de tamaño normal. Es una comida completa.

Estos precios vienen de la [recopilación de cadenas de Arigato Japan](https://arigatojapan.com/food/what-a-meal-costs-in-japan/), de 2026, y pueden cambiar de un local a otro.

## Qué compras con 1.000 o 1.500 yenes

- **Un ramen en Ichiran:** de 980 a 1.180 yenes según el local, entre 5,67 y 6,83 €.
- **Un día de metro en Tokio:** el [Tokyo Subway Ticket](https://www.tokyometro.jp/tst/en/) de 24 horas cuesta 1.000 yenes.
- **Dos días de metro:** 1.500 yenes. El de tres días, 2.000.

Ese billete es para visitantes y cubre las líneas de Tokyo Metro y Toei, pero no los trenes JR. Subió de precio en marzo de 2026, así que no te fíes de las guías que aún dicen 800 yenes.

## Qué compras con 2.000 o 3.000 yenes

- **Subir a la Tokyo Skytree:** desde [1.800 yenes](https://en.tokyo-skytree.jp/ticket/) (10,42 €) comprando antes. En taquilla el mismo día son 500 más, y hay fechas bastante más caras.
- **Entrar en el castillo de Himeji:** [2.500 yenes](https://www.himejicastle.jp/en) (14,47 €) para los adultos de fuera de la ciudad. Los menores de 18 años entran gratis.

## Un día en Tokio por menos de 5.000 yenes

Sumemos un día barato, sin contar el hotel:

- Metro de 24 horas: 1.000 yenes
- Dos onigiris para desayunar: 430 yenes
- Bol de ternera a mediodía: 480 yenes
- Skytree comprada con antelación, en un día de tarifa mínima: 1.800 yenes
- Ramen para cenar: 1.180 yenes
- **Total: 4.890 yenes, unos 28 euros**

Con **8.000 yenes** (46,32 €) harías lo mismo y te sobrarían más de 3.000 para un café, una cerveza o un recuerdo.

## Qué compras con 18.000 yenes

Aquí ya hablamos de trenes. Con 104,21 € pagas el tren bala de Tokio a Kioto (13.650 yenes) o de Osaka a Tokio (14.200). Por poco no llegas al de Hiroshima a Tokio, que cuesta 18.710.

Si vas a hacer varios trayectos largos, antes mira [si te compensa el JR Pass](https://www.viajapp.app/blog/merece-la-pena-jr-pass). El de 7 días cuesta 50.000 yenes (289,47 €) y para la ruta clásica no sale a cuenta.

## Dos detalles al pagar

- **Elige pagar en yenes.** Si el datáfono o el cajero te ofrece cobrar en euros, di que no: suele aplicar un cambio peor que el de tu banco.
- **Mira qué precio es el final.** Muchas etiquetas muestran dos, con y sin impuestos. Pagarás el más alto, marcado como 税込.

Cuando tengas claro lo que gastas en un día, multiplícalo por los días de viaje y añade hotel y trenes:

[cta:presupuesto]

Precios y cambio consultados el 23 de diciembre de 2026.
    `,
  },
  {
    slug: "clima-japon-mes-a-mes-que-ropa-llevar",
    title: "Clima en Japón mes a mes: temperaturas y qué ropa llevar",
    description: "En enero Tokio va de 1 a 10 °C y en agosto pasa de 31. Temperaturas medias de cada mes en Tokio, Kioto, Sapporo y Okinawa, y qué ropa meter en la maleta.",
    category: "Clima",
    readTime: "5 min",
    date: "2026-12-24",
    tags: ["clima en japon", "clima de japon", "temperatura japon", "tiempo en japon por meses", "que ropa llevar a japon", "mejor epoca para viajar a japon"],
    content: `
Japón tiene cuatro estaciones muy marcadas. En Tokio, Kioto y Osaka el invierno es frío y seco, y el verano, muy caluroso y húmedo. **Los meses más cómodos para pasear son abril, mayo, finales de octubre y noviembre.** Sapporo, en el norte, pasa el invierno bajo la nieve, y en Okinawa las máximas rondan los 20 °C incluso en enero.

¿Viajas ya? Mira la previsión de los próximos días en [el tiempo por ciudades](https://www.viajapp.app/weather).

## Temperaturas de cada mes

La primera cifra es la mínima media y la segunda, la máxima media:

- **Enero:** Tokio 1 a 10 °C, Kioto 2 a 9, Sapporo -6 a 0, Okinawa 15 a 20
- **Febrero:** Tokio 2 a 11 °C, Kioto 2 a 10, Sapporo -6 a 0, Okinawa 15 a 20
- **Marzo:** Tokio 5 a 14 °C, Kioto 4 a 14, Sapporo -2 a 5, Okinawa 17 a 22
- **Abril:** Tokio 10 a 19 °C, Kioto 9 a 20, Sapporo 3 a 12, Okinawa 19 a 24
- **Mayo:** Tokio 15 a 24 °C, Kioto 15 a 25, Sapporo 9 a 18, Okinawa 22 a 27
- **Junio:** Tokio 19 a 26 °C, Kioto 19 a 28, Sapporo 13 a 22, Okinawa 25 a 30
- **Julio:** Tokio 22 a 30 °C, Kioto 24 a 32, Sapporo 18 a 25, Okinawa 27 a 32
- **Agosto:** Tokio 24 a 31 °C, Kioto 25 a 34, Sapporo 19 a 26, Okinawa 27 a 32
- **Septiembre:** Tokio 20 a 28 °C, Kioto 21 a 29, Sapporo 15 a 23, Okinawa 26 a 31
- **Octubre:** Tokio 15 a 22 °C, Kioto 14 a 23, Sapporo 8 a 16, Okinawa 24 a 28
- **Noviembre:** Tokio 9 a 17 °C, Kioto 8 a 17, Sapporo 2 a 9, Okinawa 20 a 25
- **Diciembre:** Tokio 4 a 12 °C, Kioto 4 a 12, Sapporo -4 a 2, Okinawa 17 a 22

Osaka se parece mucho a Kioto, con noches entre 1 y 2 grados más suaves. Son medias de 30 años (1991-2020) de la Agencia Meteorológica de Japón para [Tokio](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=44&block_no=47662), [Kioto](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=61&block_no=47759), [Osaka](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=62&block_no=47772), [Sapporo](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=14&block_no=47412) y [Okinawa](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=91&block_no=47936), medidas en Naha. Un día concreto puede salirse bastante de ahí.

## Cuándo llueve más

Se suele hablar de junio, pero en Tokio los meses con más lluvia son septiembre y octubre:

- **Enero:** 60 mm
- **Junio:** 168 mm
- **Septiembre:** 225 mm
- **Octubre:** 235 mm

- **Temporada de lluvias:** en Tokio, Kioto y Osaka suele ir de principios de junio a mediados de julio. En Okinawa se adelanta y ocupa de mediados de mayo a finales de junio.
- **Tifones:** la [media oficial](https://www.data.jma.go.jp/typhoon/statistics/average/average.html) es de tres al año que tocan tierra en las islas principales, la mayoría entre julio y septiembre. Si viajas en esos meses, deja algo de margen en los traslados.

En invierno pasa lo contrario: Tokio tiene muchos días secos y soleados.

## Qué ropa llevar en invierno (diciembre a febrero)

Hace frío de verdad al anochecer, así que viste por capas. En trenes, tiendas y restaurantes suele haber calefacción y agradecerás poder quitarte alguna.

- Abrigo que corte el viento y jersey
- [Camiseta térmica](https://www.amazon.es/s?k=camiseta+termica&tag=viajapp-21) fina, que abulta menos que otro jersey
- Gorro, guantes y bufanda para las noches
- Calcetines gordos y sin agujeros: te descalzarás en templos, ryokan y algunos restaurantes

**Si vas a Sapporo o a la nieve,** en enero la máxima media está por debajo de cero. Necesitas botas impermeables con buen agarre, y unos [crampones para el calzado](https://www.amazon.es/s?k=crampones+zapatos+nieve+ciudad&tag=viajapp-21) ayudan en las aceras heladas.

## Qué ropa llevar en primavera (marzo a mayo)

Marzo todavía es fresco: en Kioto las noches rondan los 4 °C. En mayo ya vas en manga corta durante el día.

- Chaqueta ligera y una sudadera o jersey fino
- Camisetas de manga corta y larga para combinar
- Pañuelo o bufanda fina para ver los cerezos de noche

**Cerezos de 2027:** la [primera previsión](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/17/cherry-blossoms-expected-to-bloom-earlier-across-japan-in-2027-tokyo-to-kick-off-season-on-march-19), del 17 de diciembre, espera las primeras flores en Tokio el 19 de marzo y la plena floración el 27, unos días antes de lo normal. Irá cambiando durante el invierno, así que vuelve a mirarla antes de cerrar fechas.

## Qué ropa llevar en verano (junio a septiembre)

El problema no es solo el calor, sino la humedad. En agosto la máxima media es de 34 °C en Kioto y las noches rondan los 25.

- Ropa muy ligera, de lino, algodón fino o tejido que seque rápido
- Gorra o sombrero, crema solar y una toalla pequeña para el sudor
- [Ventilador de cuello o de mano](https://www.amazon.es/s?k=ventilador+portatil+mano&tag=viajapp-21) para las colas y los templos
- [Paraguas plegable](https://www.amazon.es/s?k=paraguas+plegable+viaje&tag=viajapp-21) que resista el viento
- Una capa fina para el aire acondicionado, que suele estar fuerte

Planifica lo de aire libre a primera hora y deja museos y tiendas para el mediodía.

## Qué ropa llevar en otoño (octubre y noviembre)

Octubre empieza templado y todavía con lluvia. Noviembre es más seco y fresco, con las hojas rojas en Kioto hacia el final del mes.

- Chaqueta de entretiempo, y abrigo si viajas a finales de noviembre
- Pantalón largo y calzado cómodo que aguante la lluvia
- Paraguas plegable en octubre

## Lo que sirve en cualquier mes

- **Zapatos fáciles de quitar.** Caminarás mucho y te los quitarás a menudo.
- **Maleta con hueco.** Es fácil lavar ropa durante el viaje, porque muchos hoteles tienen lavadoras de monedas. Con ropa para una semana suele bastar.
- **Nada de paraguas grande.** Si te pilla la lluvia, en cualquier tienda de barrio venden paraguas baratos.

Para no olvidarte nada, usa la lista según tu época y tus ciudades:

[cta:equipaje]

## Entonces, ¿cuándo es mejor ir?

1. **Mayo, después del día 6:** buen tiempo y ya ha pasado la Golden Week, cuando viaja medio país.
2. **Noviembre:** poca lluvia, temperaturas suaves y hojas rojas.
3. **Finales de marzo y principios de abril:** cerezos, a cambio de más gente y hoteles más caros.
4. **Enero y febrero:** frío, pero con cielos despejados en Tokio y nieve en Hokkaido.

Cuando tengas el mes elegido, monta la ruta:

[cta:itinerario]

Datos consultados el 24 de diciembre de 2026. Los enlaces a Amazon son de afiliado. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.
    `,
  },
  {
    slug: "internet-en-japon-esim-o-wifi-portatil",
    title: "Internet en Japón: qué eSIM comprar y cuándo conviene el wifi portátil",
    description: "Comparamos precios de cuatro eSIM para Japón: 10 GB para 15 días salen por unos 13 euros. Cuándo pagar datos ilimitados y cuándo alquilar un wifi portátil.",
    category: "Guias",
    readTime: "5 min",
    date: "2026-12-24",
    tags: ["esim japon", "mejor esim para viajar a japon", "internet en japon", "wifi portatil japon", "pocket wifi japon", "esim japon 15 dias", "esim japon datos ilimitados"],
    content: `
Para la mayoría de viajes de dos semanas basta con **una eSIM de 10 GB, que cuesta unos 13 euros**. Los datos ilimitados cuestan casi el triple y solo compensan si ves mucho vídeo o trabajas con el móvil. El wifi portátil interesa sobre todo a grupos y a quien tiene un móvil sin eSIM.

He comparado los precios que publican cuatro vendedores el 24 de diciembre de 2026. No he probado sus redes, así que aquí no encontrarás opiniones sobre la velocidad.

## eSIM con datos fijos

Precio de 10 GB, de más barata a más cara:

- **Japan Wireless:** unos 13 euros, 15 días (14,04 dólares)
- **Airalo:** 14,50 euros, 15 días
- **Ubigi:** unos 15,50 euros, 30 días (16,50 dólares)

Si te llegan 5 GB, las tres rondan los 10 euros por 15 días. Holafly solo anuncia planes ilimitados para Japón.

Puedes ver los planes en [Japan Wireless](https://www.japan-wireless.com/esim/es/choosePlan?via=antonio), [Airalo](https://www.airalo.com/es/japan-esim) y [Ubigi](https://cellulardata.ubigi.com/esim-japan/).

## eSIM con datos ilimitados

Para una semana:

- **Airalo:** 19,50 euros
- **Ubigi:** unos 23,50 euros, 8 días
- **Holafly:** 25,50 euros
- **Japan Wireless:** unos 26,50 euros

Para 15 días:

- **Ubigi:** unos 36,50 euros
- **Airalo:** 37 euros
- **Holafly:** 46,90 euros
- **Japan Wireless:** unos 49 euros

**Ilimitado no significa sin condiciones.** Japan Wireless y [Holafly](https://esim.holafly.com/es/esim-japon/) avisan de que pueden bajar la velocidad si haces un uso muy intensivo. Las dos incluyen 1 GB por cada día contratado para compartir internet con otros dispositivos. Si vas a conectar un portátil, míralo antes de pagar.

## Cuántos gigas necesitas

Míralo en tu móvil: en los ajustes de datos móviles aparece lo que gastas en un mes normal. En el viaje usarás más los mapas y el traductor, pero también tendrás el wifi del hotel.

Tres trucos para gastar menos:

- Descarga el mapa de cada ciudad y el japonés del traductor antes de salir
- Haz la copia de seguridad de las fotos solo con wifi
- Quita la reproducción automática de vídeos en las redes sociales

## Cuándo conviene el wifi portátil

Es un aparato pequeño que da internet a varios móviles a la vez. Tiene sentido en tres casos:

- **Tu móvil no admite eSIM**, o está bloqueado por tu operador
- **Viajáis tres o más**, siempre juntos y con mucho gasto de datos
- **Llevas tableta y portátil** y no quieres depender del móvil

A cambio hay que recogerlo, cargarlo cada noche y devolverlo. Y si el grupo se separa, solo uno se queda con internet. En [Japan Wireless](https://www.japan-wireless.com/es/pocket-wifi?via=antonio) admite hasta 8 dispositivos y se devuelve en un buzón de correos.

## Antes de comprar una eSIM

1. **Comprueba que tu móvil la admite.** Busca en los ajustes la opción de añadir una eSIM. También tiene que estar libre.
2. **Instálala en casa, con wifi.** Necesitas conexión para escanear el código.
3. **Mira cuándo empieza a contar.** Unas se activan al llegar a Japón y otras tienen un plazo máximo desde la compra.
4. **Al aterrizar, usa la eSIM para los datos** y activa su itinerancia. En tu línea de siempre, déjala desactivada para evitar cargos.

Estas eSIM son solo de datos: no traen número japonés. Tu WhatsApp seguirá con tu número de siempre, y puedes dejar tu línea encendida para recibir los SMS del banco. Pregunta a tu operador qué cobra por las llamadas en Japón.

## Qué elegiría en cada caso

- **Dos semanas con un uso normal:** 10 GB, en Japan Wireless o Airalo
- **Una semana con mucho vídeo:** ilimitada de Airalo
- **Dos semanas con mucho vídeo:** ilimitada de Ubigi o Airalo
- **Familia que va siempre junta:** compara un wifi portátil con la suma de las eSIM

Cuando lo tengas decidido, apúntalo con el resto de gastos:

[cta:presupuesto]

Precios consultados el 24 de diciembre de 2026. Los que están en dólares los he pasado a euros con el cambio del [Banco Central Europeo](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) del día anterior. Cambian a menudo y suele haber promociones.

Los enlaces de Japan Wireless son de afiliado: si compras desde ellos, ViajApp recibe una comisión y tú pagas lo mismo. Los de Airalo, Ubigi y Holafly no lo son.
    `,
  },
  {
    slug: "tax-free-japon-como-funciona",
    title: "Tax free en Japón en 2027: pagas el impuesto y lo recuperas al salir",
    description: "Desde noviembre de 2026 las tiendas de Japón ya no descuentan el impuesto en caja. Cómo pedir la devolución en el aeropuerto y los errores que te dejan sin ella.",
    category: "Ahorro",
    readTime: "5 min",
    date: "2026-12-28",
    tags: ["tax free japón", "devolución de impuestos japón", "compras en japón", "aeropuerto", "ahorrar en japón"],
    content: `
Si has leído que en Japón te descuentan el impuesto en la propia tienda, esa información ya no vale. **Desde el 1 de noviembre de 2026 pagas el precio completo y te devuelven el impuesto después de pasar por la aduana del aeropuerto**, al irte del país.

El cambio tiene una consecuencia práctica: si facturas la maleta antes de hacer el trámite, pierdes la devolución.

## Cuánto dinero recuperas

El impuesto al consumo es del 10 %, y del 8 % en la mayoría de alimentos y bebidas sin alcohol. Para tener derecho a la devolución hay que gastar **5.000 yenes o más sin impuestos, en la misma tienda y el mismo día**.

- **Ropa, cosmética o electrónica:** 5.500 yenes con el impuesto incluido. Recuperas 500.
- **Dulces, té y otros alimentos:** 5.400 yenes con el impuesto incluido. Recuperas 400.
- **Una compra de 22.000 yenes al 10 %:** recuperas 2.000 yenes, unos 11,60 euros.

La empresa que gestiona la devolución puede descontar una comisión, así que quizá recibas algo menos.

[cta:moneda]

## Qué hacer en la tienda

1. Busca el cartel de **Tax-free**. No todas las tiendas lo ofrecen, ni siquiera dentro de la misma cadena.
2. Dilo antes de pagar y enseña el **pasaporte original**. Una foto no sirve.
3. Pagas el precio con impuesto.
4. Registra cómo quieres cobrar, por ejemplo en tu tarjeta. Suele hacerse con un código QR que te da la tienda.
5. Guarda el recibo hasta que te llegue el dinero.

Cada persona necesita su propia compra mínima y su pasaporte: no puedes sumar lo que gasta tu pareja.

## Qué hacer en el aeropuerto

**Haz el trámite antes de entregar la maleta**, con todo lo que compraste a mano:

1. Busca las máquinas de devolución de impuestos en la zona de salidas internacionales.
2. Escanea el pasaporte.
3. Si sale **verde**, has terminado. Si sale **rojo**, tienes que enseñar las compras en el mostrador de aduanas.
4. Ahora sí, factura la maleta o llévate las compras contigo.

En Narita, Haneda, Kansai, Chubu, Fukuoka, New Chitose y Naha también puedes hacerlo con el móvil. Necesitas tener preparado Visit Japan Web y conectarte al wifi del aeropuerto destinado a ese trámite, antes del control de seguridad.

El dinero no te lo da la aduana. Te lo envía después la tienda, o la empresa que trabaja con ella, por el método que registraste.

## Cinco errores que te dejan sin devolución

- **Facturar antes de tiempo.** La aerolínea no te devolverá la maleta para hacer el trámite.
- **Hacer escala dentro de Japón con las compras facturadas.** Si vuelas de Sapporo a Tokio y de ahí a España, el trámite se hace en Tokio. Lleva las compras en la cabina, o recoge la maleta en Tokio antes de seguir.
- **Comerte parte de la compra.** Los dulces, las bebidas y los cosméticos no se pueden empezar en Japón. Si falta un solo producto, pierdes la devolución de todo lo que había en ese recibo.
- **Enviar las compras por correo.** Tienen que salir contigo.
- **Dejar pasar más de 90 días.** Es el plazo desde la compra para hacer el trámite.

Si te apetece probar algo durante el viaje, págalo en un recibo aparte.

## Lo que ha mejorado

- Ya no meten los cosméticos y la comida en una bolsa precintada
- Puedes sumar ropa y alimentos para llegar a los 5.000 yenes
- Ha desaparecido el tope de 500.000 yenes que tenían los productos de consumo

## Al volver a España

La devolución japonesa no te libra de la aduana española. Si llegas en avión, puedes traer compras por un valor de **hasta 430 euros por persona**, o 150 euros si tiene menos de 15 años. Si te pasas, hay que declararlo. Si vuelves a otro país, consulta su límite.

## ¿Merece la pena?

Para una compra de 5.500 yenes recuperas menos de 3 euros, y a cambio tienes que llegar antes al aeropuerto. Para una cámara, un reloj o varias compras grandes, sí compensa. Intenta juntarlas en una sola tienda y un mismo día.

Reserva margen el día de la vuelta: la propia aduana avisa de que puede haber colas.

Información comprobada el 28 de diciembre de 2026 en la [aduana de Japón](https://www.customs.go.jp/kaigairyoko/taxrefund.htm), la [Agencia de Turismo de Japón](https://www.mlit.go.jp/kankocho/tax-free/faq.html), la [guía de taxfree.jp](https://taxfree.jp/en/faq/) y la [Agencia Tributaria](https://sede.agenciatributaria.gob.es/Sede/viajeros-trabajadores-desplazados-fronterizos/viajeros/franquicias-tabaco-alcohol-otras-mercancias.html). Los euros están calculados con el cambio del 23 de diciembre.
    `,
  },
];
