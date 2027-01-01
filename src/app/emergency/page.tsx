import RelatedTools from "@/components/RelatedTools";
import SpeakButton from "@/components/SpeakButton";

const urgent = [
  { number: "119", name: "Ambulancia y bomberos", note: "Di primero si es una urgencia médica o un incendio" },
  { number: "110", name: "Policía", note: "Robos, agresiones y accidentes de tráfico" },
  { number: "118", name: "Guardia costera", note: "Solo para emergencias en el mar" },
];

const help = [
  { number: "050-3816-2787", name: "Japan Visitor Hotline", note: "Ayuda al turista las 24 horas, en inglés, chino y coreano. Desde fuera de Japón: +81 50-3816-2787" },
  { number: "#7119", name: "¿Llamo a una ambulancia o no?", note: "En Tokio, personal médico te orienta las 24 horas. No cubre todo Japón y no garantizan que hablen otros idiomas" },
  { number: "#9110", name: "Policía, consultas no urgentes", note: "Para dudas o problemas que no necesitan una patrulla" },
  { number: "0800-300-8355", name: "TELL Lifeline", note: "Apoyo emocional gratis, en inglés. No atiende de madrugada todos los días: mira su horario en telljp.com" },
];

const embassies = [
  { flag: "🇪🇸", country: "España", phone: "+81 3-3583-8531", emergency: "+81 80-4368-2817", address: "1-3-29 Roppongi, Minato-ku, Tokio 106-0032", website: "https://www.exteriores.gob.es/Embajadas/tokio/es/Paginas/index.aspx" },
  { flag: "🇲🇽", country: "México", phone: "+81 3-3581-1131", emergency: "+81 80-9980-8022", address: "2-15-1 Nagata-cho, Chiyoda-ku, Tokio 100-0014", website: "https://embamex.sre.gob.mx/japon" },
  { flag: "🇦🇷", country: "Argentina", phone: "+81 3-5420-7107", emergency: "+81 80-1327-9416", address: "2-14-14 Moto-Azabu, Minato-ku, Tokio 106-0046", website: "https://ejapo.cancilleria.gob.ar" },
  { flag: "🇨🇴", country: "Colombia", phone: "+81 3-3440-6451", emergency: "+81 70-1456-3508", address: "3-10-53 Kami-Osaki, Shinagawa-ku, Tokio 141-0021", website: "https://japon.embajada.gov.co" },
];

const phrases = [
  { japanese: "助けてください！", romaji: "Tasukete kudasai!", translation: "¡Ayuda, por favor!" },
  { japanese: "救急車を呼んでください", romaji: "Kyūkyūsha o yonde kudasai", translation: "Llame a una ambulancia, por favor" },
  { japanese: "警察を呼んでください", romaji: "Keisatsu o yonde kudasai", translation: "Llame a la policía, por favor" },
  { japanese: "病院に行きたいです", romaji: "Byōin ni ikitai desu", translation: "Quiero ir al hospital" },
  { japanese: "ここが痛いです", romaji: "Koko ga itai desu", translation: "Me duele aquí" },
  { japanese: "アレルギーがあります", romaji: "Arerugī ga arimasu", translation: "Tengo alergia" },
  { japanese: "パスポートをなくしました", romaji: "Pasupōto o nakushimashita", translation: "He perdido el pasaporte" },
  { japanese: "火事です！", romaji: "Kaji desu!", translation: "¡Fuego!" },
  { japanese: "どこに避難すればいいですか？", romaji: "Doko ni hinan sureba ii desu ka?", translation: "¿Dónde tengo que refugiarme?" },
  { japanese: "スペイン語か英語を話せる人はいますか？", romaji: "Supeingo ka eigo o hanaseru hito wa imasu ka?", translation: "¿Hay alguien que hable español o inglés?" },
];

const sources = [
  { label: "Japan Visitor Hotline, Turismo de Japón", url: "https://www.japan.travel/en/plan/hotline/" },
  { label: "Guía de ambulancias en español, Agencia de Incendios y Desastres (PDF)", url: "https://www.fdma.go.jp/publication/portal/items/portal001_pamphiet_spanish.pdf" },
  { label: "Enfermedades, heridas y desastres, Agencia de Turismo", url: "https://www.mlit.go.jp/kankocho/en/shisaku/kokusai/traveltojapan.html" },
  { label: "Medicamentos para uso personal, Ministerio de Sanidad", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/tp010401-1_00001.html" },
  { label: "Policía de Tokio", url: "https://www.keishicho.metro.tokyo.lg.jp/multilingual/english/" },
  { label: "TELL Lifeline", url: "https://telljp.com/lifeline/" },
];

const telHref = (number: string) => `tel:${number.replace(/[^0-9+#]/g, "").replace("#", "%23")}`;

const sectionTitle = "text-2xl font-bold text-gray-900 mb-4";
const paragraph = "text-gray-700 leading-relaxed mb-4";

export default function EmergencyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Emergencias en Japón</h1>
      <p className="text-lg text-gray-700 mb-6">
        Ambulancia y bomberos: 119. Policía: 110. Si hay alguien que hable japonés cerca, pídele que llame por ti.
      </p>

      <section className="bg-red-50 rounded-2xl border border-red-200 p-5 sm:p-6 mb-8">
        <h2 className="text-xl font-bold text-red-800 mb-4">Urgencias</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {urgent.map((item) => (
            <a key={item.number} href={telHref(item.number)} className="bg-white rounded-xl p-4 border border-red-100 hover:border-red-300 transition block">
              <span className="text-3xl font-bold text-red-600 block">{item.number}</span>
              <span className="font-bold text-gray-900 block mt-1">{item.name}</span>
              <span className="text-sm text-gray-600">{item.note}</span>
            </a>
          ))}
        </div>
      </section>

      <nav aria-label="En esta página" className="flex flex-wrap gap-2 mb-10">
        {[
          ["#ambulancia", "Llamar al 119"],
          ["#ayuda", "Otros teléfonos"],
          ["#frases", "Frases con audio"],
          ["#medico", "Ir al médico"],
          ["#medicamentos", "Medicamentos"],
          ["#terremoto", "Terremotos"],
          ["#embajadas", "Embajadas"],
        ].map(([href, label]) => (
          <a key={href} href={href} className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 text-sm font-medium">
            {label}
          </a>
        ))}
      </nav>

      <section id="ambulancia" className="mb-12 scroll-mt-24">
        <h2 className={sectionTitle}>Qué decir al llamar al 119</h2>
        <p className={paragraph}>
          La ambulancia atiende a cualquier persona que esté en Japón, también a turistas. Habla despacio y contesta por orden. Si el caso es grave, la envían antes de terminar las preguntas.
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-gray-700">
          <li>Di que es una urgencia médica: <strong lang="ja">救急です</strong> (<em>kyūkyū desu</em>).</li>
          <li>Di dónde estás. Si no sabes la dirección, describe un edificio o un cruce cercano.</li>
          <li>Explica qué ha pasado y cuándo empezó.</li>
          <li>Da la edad de la persona, aunque sea aproximada.</li>
          <li>Deja tu nombre y un teléfono. No lo apagues: pueden llamarte si no te encuentran.</li>
        </ol>
      </section>

      <section id="ayuda" className="mb-12 scroll-mt-24">
        <h2 className={sectionTitle}>Otros teléfonos útiles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {help.map((item) => (
            <a key={item.number} href={telHref(item.number)} className="bg-white rounded-xl p-5 border border-gray-100 hover:border-blue-300 transition block">
              <span className="font-bold text-gray-900 block">{item.name}</span>
              <span className="text-blue-600 font-bold block my-1">{item.number}</span>
              <span className="text-sm text-gray-600">{item.note}</span>
            </a>
          ))}
        </div>
      </section>

      <section id="frases" className="mb-12 scroll-mt-24">
        <h2 className={sectionTitle}>Frases de emergencia en japonés</h2>
        <p className={paragraph}>Toca el altavoz para oírlas o enseña la pantalla a quien tengas delante.</p>
        <div className="space-y-3">
          {phrases.map((phrase) => (
            <div key={phrase.japanese} className="bg-white rounded-xl border border-gray-100 p-5 flex items-center justify-between gap-4">
              <div>
                <p lang="ja" className="text-xl sm:text-2xl font-bold text-gray-900">{phrase.japanese}</p>
                <p className="text-red-600 italic">{phrase.romaji}</p>
                <p className="text-gray-700">{phrase.translation}</p>
              </div>
              <SpeakButton text={phrase.japanese} />
            </div>
          ))}
        </div>
      </section>

      <section id="medico" className="mb-12 scroll-mt-24">
        <h2 className={sectionTitle}>Si te pones enfermo y no es urgente</h2>
        <p className={paragraph}>
          Para algo leve, lo normal en Japón es ir a una clínica, no a un gran hospital. Muchos hospitales grandes piden una carta de otro médico a los pacientes nuevos, o cobran un recargo si no la llevas. Llama antes de ir, sobre todo por la tarde y en fin de semana.
        </p>
        <p className={paragraph}>
          Turismo de Japón tiene un{" "}
          <a href="https://www.jnto.go.jp/emergency/eng/mi_guide.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">buscador de centros médicos que aceptan a visitantes extranjeros</a>
          , por zona, especialidad e idioma. Está en inglés. Si no te aclaras, llama al Japan Visitor Hotline y te ayudan a encontrar uno.
        </p>
        <p className={paragraph}>
          Sin seguro, la factura la pagas tú y puede ser muy alta. El propio Gobierno japonés recomienda viajar con un seguro médico y avisa de que se puede negar la entrada en un viaje futuro a quien haya dejado facturas médicas sin pagar. Lleva el número de tu póliza y guarda los recibos.
        </p>
      </section>

      <section id="medicamentos" className="mb-12 scroll-mt-24">
        <h2 className={sectionTitle}>Llevar tus medicamentos a Japón</h2>
        <p className={paragraph}>Para uso personal, no hay que pedir permiso si no superas estas cantidades:</p>
        <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
          <li>Medicamentos con receta: hasta 1 mes de tratamiento.</li>
          <li>Medicamentos sin receta: hasta 2 meses.</li>
          <li>Cremas y otros productos de uso externo sin receta: hasta 24 unidades de cada uno.</li>
          <li>Inyectables con su jeringa precargada o su kit de autoinyección: hasta 1 mes.</li>
        </ul>
        <p className={paragraph}>
          Si necesitas más, pide antes de viajar el certificado de importación (<em>Yunyu Kakunin-sho</em>). Hay excepciones importantes: las anfetaminas están prohibidas aunque tengas receta, y los calmantes fuertes como la morfina o algunos tratamientos para el TDAH necesitan un permiso especial. Si tomas algo de este tipo, consúltalo con el Ministerio de Sanidad japonés antes de comprar el vuelo.
        </p>
        <p className={paragraph}>Lleva los medicamentos en su caja, con la receta y, si puedes, con el nombre del principio activo en inglés.</p>
      </section>

      <section id="terremoto" className="mb-12 scroll-mt-24">
        <h2 className={sectionTitle}>Qué hacer en un terremoto</h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
          <li>Dentro de un edificio: métete bajo una mesa resistente, protégete la cabeza y aléjate de las ventanas. No salgas corriendo.</li>
          <li>En la calle: apártate de fachadas, carteles y máquinas expendedoras.</li>
          <li>Cerca del mar: si el temblor es fuerte o largo, sube a un lugar alto enseguida. No esperes al aviso de tsunami.</li>
          <li>Después: apaga cualquier llama, no uses el ascensor y sigue las indicaciones del personal.</li>
        </ul>
        <p className={paragraph}>
          Instala antes de viajar la aplicación gratuita Safety tips, pensada para turistas. Avisa de terremotos, tsunamis, erupciones y temporales. En inglés también puedes seguir la cadena NHK World.
        </p>
      </section>

      <section id="embajadas" className="mb-12 scroll-mt-24">
        <h2 className={sectionTitle}>Embajadas en Tokio</h2>
        <p className={paragraph}>
          Si pierdes el pasaporte, denúncialo primero en una comisaría o en un <em>kōban</em>, el puesto de policía de barrio, y pide el justificante. Después llama a tu embajada en horario de oficina. El teléfono de emergencia consular es solo para casos graves, como accidentes, detenciones o fallecimientos.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {embassies.map((embassy) => (
            <div key={embassy.country} className="bg-white rounded-xl border border-gray-100 p-5 text-sm space-y-2">
              <h3 className="font-bold text-lg text-gray-900">{embassy.flag} {embassy.country}</h3>
              <p>
                Oficina: <a href={telHref(embassy.phone)} className="text-blue-600 hover:underline">{embassy.phone}</a>
              </p>
              <p className="font-medium text-red-700">
                Emergencia: <a href={telHref(embassy.emergency)} className="hover:underline">{embassy.emergency}</a>
              </p>
              <p className="text-gray-600">{embassy.address}</p>
              <a href={embassy.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Web de la embajada</a>
            </div>
          ))}
        </div>
      </section>

      <section className="text-sm text-gray-600 mb-4">
        <h2 className="font-bold text-gray-900 mb-2">Fuentes</h2>
        <p className="mb-2">Revisado el 1 de enero de 2027. El teléfono de emergencia de Colombia no se pudo confirmar ese día en la web de su embajada. Guarda los teléfonos antes de viajar y compruébalos con la tuya.</p>
        <ul className="list-disc pl-5 space-y-1">
          {sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{source.label}</a>
            </li>
          ))}
        </ul>
      </section>

      <RelatedTools currentTool="emergency" />
    </div>
  );
}
