import type { Metadata } from "next";
import CookieSettingsButton from "@/components/CookieSettingsButton";

export const metadata: Metadata = {
  title: "Política de cookies",
  description:
    "Qué cookies y tecnologías similares usa ViajApp, para qué sirven y cómo puedes aceptarlas, rechazarlas o eliminarlas.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Política de cookies</h1>
      <p className="text-sm text-gray-500 mb-8">Última actualización: 2 de enero de 2027</p>

      <div className="prose prose-gray max-w-none space-y-6 text-gray-700 text-sm leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">1. Qué son las cookies</h2>
          <p>
            Las cookies son pequeños archivos que se guardan en tu dispositivo al visitar una web.
            También usamos almacenamiento local del navegador para recordar preferencias, como el
            idioma o los favoritos. No todas las cookies identifican a una persona.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">2. Cookies necesarias</h2>
          <p>
            Permiten que el sitio funcione y recuerdan tus preferencias (idioma, favoritos, estado de
            la sesión si has iniciado sesión). Sin ellas, algunas funciones no estarían disponibles.
            No requieren consentimiento porque son imprescindibles para el servicio.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">3. Cookies de medición</h2>
          <p>
            Usamos Google Analytics para saber qué páginas se visitan y mejorar el contenido. Solo se
            activa si aceptas las cookies, y puedes rechazarlas sin que afecte al uso de la web. Los
            datos se tratan de forma agregada: páginas vistas, dispositivo, país y origen de la visita.
            También usamos Vercel Analytics y Cloudflare Web Analytics, que cuentan las visitas sin
            cookies ni almacenamiento en tu dispositivo.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">4. Cookies publicitarias</h2>
          <p>
            ViajApp puede mostrar anuncios de Google AdSense. Google y sus socios pueden usar cookies para
            mostrar anuncios personalizados según tus visitas a este y otros sitios. Puedes gestionar
            la personalización en{" "}
            <a
              href="https://myadcenter.google.com/"
              className="text-blue-700 underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              Mi Centro de anuncios de Google
            </a>
            . Si no aceptas cookies publicitarias, se mostrarán anuncios no personalizados.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">5. Cookies de afiliados</h2>
          <p>
            Cuando pulsas un enlace de afiliado (Booking, GetYourGuide, Klook, Viator, Tiqets,
            Amazon, Japan Wireless, Ninja WiFi, Japan Bullet Train, Japan Bus Tickets o Airport Taxi Tokyo), el comercio puede instalar una cookie para atribuir la compra. En el caso de Booking, el enlace pasa antes por la red de afiliados CJ,
            que también puede instalar la suya. Esa cookie la
            gestiona el comercio y se rige por su propia política de cookies. Si aceptas las cookies,
            GetYourGuide guarda además un identificador al entrar en ViajApp para atribuir las reservas,
            y Tiqets guarda el idioma y la moneda al mostrar su recuadro de entradas.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">6. Cómo aceptar, rechazar o eliminar</h2>
          <p>
            Al entrar por primera vez verás un aviso para aceptar o rechazar las cookies no
            necesarias. Puedes cambiar tu elección cuando quieras en esta página, que está enlazada
            como «Cookies» al pie de la web:
          </p>
          <CookieSettingsButton />
          <p className="mt-4">
            Además, puedes bloquear o eliminar cookies desde la configuración de tu navegador:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Chrome: Configuración → Privacidad y seguridad → Cookies.</li>
            <li>Firefox: Ajustes → Privacidad y seguridad.</li>
            <li>Safari: Preferencias → Privacidad.</li>
            <li>Edge: Configuración → Cookies y permisos del sitio.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">7. Más información</h2>
          <p>
            Para cualquier duda sobre esta política puedes escribir a{" "}
            <strong>antpercor@gmail.com</strong>. También puedes consultar la{" "}
            <a href="/privacy" className="text-blue-700 underline">
              política de privacidad
            </a>{" "}
            y el{" "}
            <a href="/aviso-legal" className="text-blue-700 underline">
              aviso legal
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
