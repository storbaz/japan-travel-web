export const metadata = {
  title: "Política de Privacidad",
  description: "Política de privacidad de ViajApp, tu guía de viaje a Japón.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Política de Privacidad</h1>
      <p className="text-sm text-gray-500 mb-8">Última actualización: 2 de enero de 2027</p>

      <div className="prose prose-gray max-w-none space-y-6 text-gray-700 text-sm leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">1. Información que recopilamos</h2>
          <p>ViajApp recopila la siguiente información:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>Cuenta:</strong> Nombre, email y contraseña (encriptada) cuando te registras, y lo que guardas en ella: itinerarios, favoritos, gastos compartidos, listas de la compra, consejos y reseñas.</li>
            <li><strong>Ubicación:</strong> Solo si das permiso en tu navegador. Sirve para mostrar lo que tienes cerca, calcular distancias y saber en qué ciudad estás. No la guardamos en nuestros servidores. Para hacer esos cálculos se envía a los servicios de mapas indicados en el apartado 3.</li>
            <li><strong>Datos de uso:</strong> Estadísticas anónimas de uso de la app (páginas visitadas, funciones utilizadas) para mejorar el servicio. Las medimos con Vercel Analytics y Cloudflare Web Analytics, que no usan cookies, y con Google Analytics solo si aceptas sus cookies.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">2. Cómo usamos tu información</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Para proporcionar y mejorar las funcionalidades de la app.</li>
            <li>Para personalizar tu experiencia (itinerarios, preferencias).</li>
            <li>Para enviar notificaciones relacionadas con tu viaje (solo si las autorizas).</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">3. Compartición de datos</h2>
          <p>No vendemos ni compartimos tu información personal con terceros, excepto:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Cuando lo exija la ley.</li>
            <li>Con proveedores de servicios necesarios para el funcionamiento de la app (hosting, base de datos, medición de visitas).</li>
            <li>Con Google: la web carga su botón de acceso, así que recibe tu dirección IP. Si eliges entrar con tu cuenta de Google, también interviene en la identificación. Además, podemos mostrar anuncios de Google AdSense, que puede usar cookies.</li>
            <li>Con servicios de mapas: OpenStreetMap (mapas y búsqueda de direcciones) y OSRM (cálculo de rutas) reciben las direcciones que buscas o tu ubicación, si la compartes, y tu dirección IP. Si abres una ruta en Google Maps, el enlace incluye tu ubicación.</li>
            <li>Con servicios de traducción y voz: el texto que escribes en el traductor puede enviarse a MyMemory, y el que escuchas, a Google. Si usas el micrófono, tu navegador puede enviar el audio a su proveedor (por ejemplo, Google) para reconocerlo. No incluyas ahí datos personales.</li>
            <li>Con Tiqets, solo si aceptas las cookies: en las páginas de reservas y del kit de supervivencia mostramos un recuadro suyo de entradas, así que recibe tu dirección IP.</li>
            <li>Con ipapi.co o ip-api.com: al abrir la página de vuelos reciben tu dirección IP para deducir desde qué país sales.</li>
            <li>Con ExchangeRate-API: recibe tu dirección IP al consultar el cambio de moneda.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">4. Almacenamiento y seguridad</h2>
          <p>Tus datos se almacenan en servidores seguros con encriptación. Implementamos medidas de seguridad técnicas y organizativas para proteger tu información contra acceso no autorizado.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">5. Tus derechos</h2>
          <p>Tienes derecho a:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Acceder a tus datos personales.</li>
            <li>Solicitar la eliminación de tus datos.</li>
            <li>Exportar tus datos en un formato estándar.</li>
            <li>Revocar el consentimiento en cualquier momento.</li>
          </ul>
          <p className="mt-2">Para ejercer estos derechos, contacta a: <strong>antpercor@gmail.com</strong></p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">6. Cookies y tecnologías similares</h2>
          <p>Las cookies de medición, de GetYourGuide y de Tiqets solo se activan si las aceptas. El detalle y el botón para cambiar tu elección están en la <a href="/cookies" className="text-blue-700 underline">política de cookies</a>.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">7. Enlaces de afiliado</h2>
          <p>Algunos enlaces de ViajApp son de afiliado (Booking, GetYourGuide, Klook, Viator, Tiqets, Amazon, Japan Wireless, Ninja WiFi, Japan Bullet Train, Japan Bus Tickets y Airport Taxi Tokyo): si compras o reservas a través de ellos, podemos recibir una comisión sin coste adicional para ti.</p>
          <p className="mt-2">Al pulsarlos sales de ViajApp. El comercio recibe el identificador de ViajApp y los datos técnicos habituales de una visita, como tu dirección IP, y puede usar cookies para atribuir la compra. Los enlaces de Booking pasan antes por la red de afiliados CJ, que también puede hacerlo. No les enviamos tu nombre, tu email ni los datos de tu cuenta. Cada uno aplica su propia política de privacidad.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">8. Menores de edad</h2>
          <p>ViajApp no está dirigida a menores de 13 años. No recopilamos intencionadamente información de menores de edad.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">9. Cambios en esta política</h2>
          <p>Nos reservamos el derecho de actualizar esta política de privacidad. Cualquier cambio significativo será notificado a los usuarios a través de la app o por email.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">10. Contacto</h2>
          <p>Si tienes preguntas sobre esta política de privacidad, contacta con:</p>
          <p className="mt-2">
            <strong>Email:</strong> antpercor@gmail.com<br />
            <strong>Web:</strong> https://viajapp.app
          </p>
        </section>
      </div>
    </div>
  );
}
