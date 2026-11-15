import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos de uso",
  description:
    "Condiciones de uso de ViajApp: cuenta, contenido, herramientas gratuitas, enlaces de afiliado y responsabilidad.",
  alternates: { canonical: "/terminos" },
};

export default function TerminosPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Términos de uso</h1>
      <p className="text-sm text-gray-500 mb-8">Última actualización: 15 de noviembre de 2026</p>

      <div className="prose prose-gray max-w-none space-y-6 text-gray-700 text-sm leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">1. Aceptación</h2>
          <p>
            Al usar ViajApp aceptas estos términos y el{" "}
            <a href="/aviso-legal" className="text-blue-700 underline">
              aviso legal
            </a>
            . Si no estás de acuerdo, puedes dejar de usar el sitio.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">2. Cuenta de usuario</h2>
          <p>
            Algunas funciones permiten crear una cuenta. Eres responsable de mantener la contraseña
            segura y de la actividad realizada desde tu cuenta. Puedes eliminar tu cuenta y tus datos
            en cualquier momento desde la página de eliminación de cuenta.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">3. Uso permitido</h2>
          <p>
            Puedes usar ViajApp para planificar tus viajes. No está permitido intentar acceder a
            datos de otros usuarios, automatizar peticiones de forma abusiva, copiar el contenido para
            republicarlo o usar el sitio para fines ilegales.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">4. Contenido e información</h2>
          <p>
            Las guías, precios, horarios y recomendaciones se revisan de forma periódica, pero pueden
            cambiar sin previo aviso. La información es orientativa y no constituye asesoramiento
            profesional. Confirma siempre los datos críticos (visados, sanidad, transporte) en fuentes
            oficiales.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">5. Herramientas y disponibilidad</h2>
          <p>
            Las herramientas (presupuesto, traductor, planificador, calculadoras) se ofrecen
            gratuitamente y «tal cual». Podemos modificarlas, suspenderlas o retirarlas para mejorar
            el servicio. No garantizamos disponibilidad ininterrumpida ni ausencia de errores.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">6. Enlaces y servicios de terceros</h2>
          <p>
            El sitio incluye enlaces de afiliado y enlaces a servicios de terceros. No controlamos sus
            contenidos, precios ni políticas. La compra o reserva se formaliza con el tercero y se
            rige por sus condiciones.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">7. Propiedad intelectual</h2>
          <p>
            El contenido de ViajApp pertenece a su titular. Puedes compartir enlaces y citar fragmentos
            indicando la fuente. Para cualquier otro uso, escríbenos.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">8. Responsabilidad</h2>
          <p>
            En la medida permitida por la ley, ViajApp no responde de daños derivados del uso de la
            información del sitio ni de la indisponibilidad del servicio. Nada en estos términos limita
            los derechos que la ley reconoce a los consumidores.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">9. Cambios y contacto</h2>
          <p>
            Podemos actualizar estos términos para reflejar cambios legales o del servicio. La fecha
            de la última revisión aparece al inicio. Para dudas, escribe a{" "}
            <strong>antpercor@gmail.com</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
