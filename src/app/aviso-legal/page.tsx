import type { Metadata } from "next";
import { TITULAR } from "@/lib/legal-info";

export const metadata: Metadata = {
  title: "Aviso legal",
  description:
    "Aviso legal de ViajApp: titularidad del sitio, condiciones de uso, propiedad intelectual y enlaces de afiliado.",
  alternates: { canonical: "/aviso-legal" },
};

export default function AvisoLegalPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Aviso legal</h1>
      <p className="text-sm text-gray-500 mb-8">Última actualización: 15 de noviembre de 2026</p>

      <div className="prose prose-gray max-w-none space-y-6 text-gray-700 text-sm leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">1. Titular del sitio</h2>
          <p>
            En cumplimiento del artículo 10 de la Ley 34/2002 de Servicios de la Sociedad de la
            Información y de Comercio Electrónico, se informa de que este sitio web es titularidad de:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>Titular:</strong> {TITULAR.nombre}</li>
            <li><strong>NIF:</strong> {TITULAR.nif}</li>
            <li><strong>Domicilio:</strong> {TITULAR.domicilio}, España</li>
            <li><strong>Correo electrónico:</strong> {TITULAR.email}</li>
            <li><strong>Sitio web:</strong> https://www.viajapp.app</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">2. Objeto</h2>
          <p>
            ViajApp es una guía de viaje a Japón que ofrece información, artículos y herramientas
            gratuitas para planificar un viaje: itinerarios, presupuesto, transporte, clima, frases
            útiles y recomendaciones de lugares. El acceso al sitio es gratuito y no requiere registro,
            salvo para las funciones que lo indiquen expresamente.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">3. Condiciones de uso</h2>
          <p>
            El usuario se compromete a utilizar el sitio de forma lícita y a no realizar acciones que
            puedan dañar su funcionamiento, afectar a otros usuarios o vulnerar derechos de terceros.
            La información publicada tiene carácter orientativo y no sustituye el asesoramiento
            profesional en materia de visados, sanidad o seguridad.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">4. Propiedad intelectual</h2>
          <p>
            Los textos, guías, diseño, logotipos y elementos gráficos de ViajApp son propiedad de su
            titular o se utilizan con autorización. No está permitida su reproducción total o parcial
            sin consentimiento previo, salvo para uso personal o citas con enlace a la fuente.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">5. Enlaces de afiliado</h2>
          <p>
            Algunos enlaces a reservas, entradas, transporte o productos son enlaces de afiliado. Si
            compras a través de ellos, ViajApp puede recibir una comisión sin que el precio que pagas
            aumente. Esto ayuda a mantener el sitio y sus herramientas gratuitas. Los enlaces se
            identifican en las páginas correspondientes y no condicionan nuestras recomendaciones. En calidad
            de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos
            aplicables.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">6. Limitación de responsabilidad</h2>
          <p>
            ViajApp no se hace responsable de los cambios de horarios, precios, normativas o
            condiciones de los servicios de terceros, ni de los daños derivados del uso de la
            información publicada. Antes de viajar, conviene confirmar los datos en las fuentes
            oficiales.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">7. Legislación aplicable</h2>
          <p>
            La relación entre el titular y el usuario se rige por la legislación española. Para
            cualquier controversia serán competentes los juzgados y tribunales del domicilio del
            titular, salvo que la ley establezca otro fuero.
          </p>
        </section>
      </div>
    </div>
  );
}
