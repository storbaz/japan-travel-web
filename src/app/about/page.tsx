import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre ViajApp",
  description:
    "ViajApp es una guía independiente de Japón para hispanohablantes: quién la escribe, cómo se elabora el contenido y cómo se financian las herramientas.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-3">Sobre ViajApp</h1>
      <p className="text-sm text-gray-500 mb-10">Última actualización: 15 de noviembre de 2026</p>

      <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
        <section>
          <p>
            <strong>ViajApp</strong> es una guía independiente de Japón escrita en español. Nace de un viaje
            al país y de una frustración muy concreta: preparar el itinerario obliga a saltar entre veinte
            pestañas, comparar precios en yenes, entender qué cubre el JR Pass y averiguar si el templo que
            quieres ver cierra los lunes.
          </p>
          <p>
            Aquí reúno esa información en un solo sitio y añado herramientas para resolver las dudas del
            día a día: planificador de rutas, presupuesto, clima, frases útiles, transporte, equipaje y
            números de emergencia.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Quién lo escribe</h2>
          <p>
            Escribo y mantengo el sitio yo mismo: <strong>Antonio Pérez Cortés</strong>. Viajé a Japón y
            traslado aquí lo que aprendí, contrastado con fuentes oficiales cuando hay datos que cambian
            (horarios, precios, normativa de transporte).
          </p>
          <p>
            No soy una agencia de viajes, no vendo paquetes y no tengo relación con el gobierno japonés ni
            con ninguna oficina de turismo. Si algo no lo he comprobado personalmente, lo digo o lo enlazo a
            la fuente.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Cómo se elabora el contenido</h2>
          <ul className="space-y-3">
            <li>
              <strong>Fuentes oficiales primero.</strong> Para transporte, visados, clima y emergencias se
              usan la Japan National Tourism Organization (JNTO), la Agencia Meteorológica de Japón (JMA),
              Japan Railways y las webs de cada aeropuerto o monumento.
            </li>
            <li>
              <strong>Fechas visibles.</strong> Cada artículo indica cuándo se publicó. Cuando cambia un
              precio o un horario relevante, se actualiza el texto y la fecha.
            </li>
            <li>
              <strong>Sin relleno.</strong> Prefiero una página corta y útil a tres párrafos que repiten lo
              mismo. Si una sección no aporta, se elimina.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Cómo se financia</h2>
          <p>
            El sitio es gratuito. Se mantiene con enlaces de afiliado: si reservas un hotel, una entrada o
            un alquiler de coche desde aquí, la plataforma me paga una comisión sin que tú pagues más. Esos
            enlaces están marcados y nunca condicionan una recomendación: si algo no me parece útil, no
            aparece.
          </p>
          <p>
            También hay espacios publicitarios. Los anuncios no los elige el autor del texto y no influyen
            en el contenido.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Correcciones y contacto</h2>
          <p>
            Si ves un dato desactualizado, un error o algo que no funciona, escríbeme. Los avisos de
            correcciones se revisan y, si procede, se corrigen con la fecha de actualización.
          </p>
          <div className="bg-gray-50 rounded-xl p-6 not-prose space-y-2 text-sm">
            <div>
              <strong>Email:</strong>{" "}
              <a href="mailto:antpercor@gmail.com" className="text-blue-600 hover:underline">
                antpercor@gmail.com
              </a>
            </div>
            <div>
              <strong>Web:</strong>{" "}
              <a href="https://www.viajapp.app" className="text-blue-600 hover:underline">
                www.viajapp.app
              </a>
            </div>
            <div>
              <strong>Blog:</strong>{" "}
              <Link href="/blog" className="text-blue-600 hover:underline">
                viajapp.app/blog
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-gray-200 pt-6">
          <p className="text-sm text-gray-500">
            ViajApp es un proyecto independiente. Las marcas y nombres comerciales que aparecen en el sitio
            pertenecen a sus titulares. Consulta también el{" "}
            <Link href="/aviso-legal" className="text-blue-600 hover:underline">
              aviso legal
            </Link>{" "}
            y la{" "}
            <Link href="/privacy" className="text-blue-600 hover:underline">
              política de privacidad
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
