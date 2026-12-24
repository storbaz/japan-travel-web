"use client";

const saved = [
  { href: "/phrases", label: "Frases en japonés" },
  { href: "/emergency", label: "Teléfonos y frases de emergencia" },
  { href: "/allergy-card", label: "Tarjeta de alergias" },
  { href: "/itineraries", label: "Tus itinerarios, si los abriste antes con conexión" },
];

export default function OfflinePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Sin conexión a internet</h1>
      <p className="text-gray-600 mb-8">Esta página necesita conexión, pero esto está guardado en tu dispositivo:</p>
      <ul className="bg-white rounded-2xl border border-gray-200 divide-y divide-gray-200 mb-8">
        {saved.map((page) => (
          <li key={page.href}>
            <a href={page.href} className="block px-6 py-4 font-medium text-gray-900 hover:text-red-600">{page.label}</a>
          </li>
        ))}
      </ul>
      <button
        onClick={() => window.location.reload()}
        className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-700 transition"
      >
        Reintentar
      </button>
    </div>
  );
}
