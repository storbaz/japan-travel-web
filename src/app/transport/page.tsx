"use client";

import { useState, useEffect } from "react";
import { CONTENT_URL } from "@/lib/api";
import { SkeletonCards } from "@/components/Skeleton";
import { useExchangeRate, yenToEur } from "@/hooks/useExchangeRate";

const jrPassTips = [
  "Tokio-Kioto-Osaka con vuelta a Tokio cuesta unos 28.400 yenes en billetes sueltos: el pase de 7 días no compensa",
  "Empieza a compensar cuando sumas más de 50.000 yenes de trenes en 7 días seguidos",
  "Nozomi y Mizuho llevan suplemento; Hikari, Sakura y Kodama están incluidos",
  "Recógelo con tu pasaporte y reserva los asientos gratis",
];

export default function TransportPage() {
  const [tab, setTab] = useState("jrpass");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { rate } = useExchangeRate();

  useEffect(() => {
    setLoading(true);
    let url = "";
    if (tab === "jrpass") url = `${CONTENT_URL}/transport/jrpass`;
    else if (tab === "connections") url = `${CONTENT_URL}/transport/connections`;
    else if (tab === "airports") url = `${CONTENT_URL}/transport/airports`;
    else if (tab === "car-rental") url = `${CONTENT_URL}/transport/car-rental`;
    else if (tab === "tips") url = `${CONTENT_URL}/transport/tips`;

    fetch(url)
      .then((res) => res.json())
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, [tab]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">🚄 Transporte</h1>
      <p className="text-gray-600 mb-8">Trenes, aeropuertos, alquiler de coches y mas</p>

      <div className="flex flex-wrap gap-2 mb-8">
        {[{ id: "jrpass", label: "JR Pass" }, { id: "connections", label: "Conexiones" }, { id: "airports", label: "✈️ Aeropuertos" }, { id: "car-rental", label: "🚗 Alquiler Coche" }, { id: "tips", label: "Consejos" }].map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`px-4 py-2 rounded-full font-medium transition-all ${tab === t.id ? "bg-red-600 text-white" : "bg-white text-gray-700 border border-gray-200 hover:border-red-300"}`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "jrpass" && (
        <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-5">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🚄</div>
            <div>
              <h3 className="font-bold text-gray-900">Comprar JR Pass</h3>
              <p className="text-sm text-gray-600">La web oficial es más barata que las agencias. Lo recoges en Japón con tu pasaporte.</p>
              <a href="https://japanrailpass.net/en/" target="_blank" rel="noopener noreferrer" className="inline-block mt-2 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                Comprar JR Pass ↗
              </a>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <SkeletonCards count={5} />
      ) : tab === "jrpass" && data ? (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-100">
            <h2 className="text-2xl font-bold mb-2">{data.name}</h2>
            <p className="text-gray-700 mb-4">{data.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.types?.map((type: any, i: number) => (
                <div key={i} className="bg-white rounded-lg p-4 border border-gray-100">
                  <h3 className="font-bold text-lg mb-2">{type.name}</h3>
                  <div className="space-y-1 text-sm">
                    {Object.entries(type.prices).map(([key, val]: [string, any]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-gray-600">{key.replace("_", " ")}:</span>
                        <span className="font-medium">¥{val.toLocaleString()} <span className="text-xs text-gray-400">({yenToEur(val, rate)})</span></span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 text-sm text-gray-600">Incluye: {type.includes.join(", ")}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-lg mb-3">Consejos</h3>
            <ul className="space-y-2">{jrPassTips.map((tip, i) => <li key={i} className="text-gray-700">• {tip}</li>)}</ul>
          </div>
        </div>
      ) : tab === "connections" && data ? (
        <div className="space-y-4">
          {data.connections?.map((conn: any, i: number) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-2">
                <div className="font-bold text-lg">{conn.from} → {conn.to}</div>
                <span className="text-sm bg-green-100 text-green-700 rounded-full px-3 py-1">¥{conn.price_jpy.toLocaleString()} <span className="text-xs opacity-70">({yenToEur(conn.price_jpy, rate)})</span></span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-gray-600 mb-2">
                <div>🚄 {conn.train}</div>
                <div>⏱️ {conn.duration}</div>
                <div>🔄 {conn.frequency}</div>
                <div className="text-blue-600">💡 {conn.tips}</div>
              </div>
            </div>
          ))}
        </div>
      ) : tab === "airports" && data ? (
        <div className="space-y-6">
          {data.airports?.map((airport: any, i: number) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-lg">{airport.name}</h3>
                <span className="text-sm bg-gray-100 rounded-full px-3 py-1">{airport.code}</span>
              </div>
              <div className="text-sm text-gray-600 mb-3">📍 {airport.city} • {airport.distance_to_city} del centro</div>
              <div className="space-y-2">
                {airport.transport_to_city?.map((t: any, j: number) => (
                  <div key={j} className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-2 text-sm">
                    <span className="font-medium">{t.name}</span>
                    <span>{t.duration} • ¥{t.price} <span className="text-xs text-gray-400">({yenToEur(t.price, rate)})</span></span>
                    <span className={t.covered_by_jrpass ? "text-green-600 font-medium" : "text-gray-500"}>
                      {t.covered_by_jrpass ? "✅ JR Pass" : "❌ No cubierto"}
                    </span>
                  </div>
                ))}
              </div>
              <div className="text-sm text-blue-600 mt-3">💡 {airport.tips}</div>
            </div>
          ))}
        </div>
      ) : tab === "car-rental" && data ? (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold mb-3">Alquiler de Coches</h2>
            <p className="text-gray-600 mb-4">{data.description}</p>
            <h3 className="font-bold mb-2">Requisitos:</h3>
            <ul className="text-sm text-gray-700 space-y-1 mb-4">{data.requirements?.map((r: string, i: number) => <li key={i}>• {r}</li>)}</ul>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.best_regions_for_driving?.map((region: any, i: number) => (
              <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <h3 className="font-bold">🚗 {region.region}</h3>
                <p className="text-sm text-gray-600">{region.reason}</p>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold mb-3">Empresas</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {data.companies?.map((c: any, i: number) => (
                <div key={i} className="bg-gray-50 rounded-lg p-3">
                  <div className="font-medium text-sm">{c.name}</div>
                  <div className="text-xs text-gray-500">{c.tip}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : tab === "tips" && data ? (
        <div className="space-y-4">
          {data.tips?.map((tip: any, i: number) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-lg mb-2">{tip.title}</h3>
              <p className="text-gray-600 mb-2">{tip.description}</p>
              <div className="text-sm text-blue-600">💡 {tip.tip}</div>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-12 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 border border-green-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">🎫 Reservas de transporte</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="https://www.japan-bullettrain.com/?via=antonio-perez-cortes" target="_blank" rel="noopener noreferrer"
            className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-lg transition group">
            <div className="text-2xl mb-2">🚄</div>
            <div className="font-bold text-gray-900 group-hover:text-green-600 transition">JR Pass / Bullet Train</div>
            <div className="text-sm text-gray-600 mt-1">Billetes de Shinkansen y JR Pass al mejor precio.</div>
            <div className="text-xs text-green-600 font-medium mt-2">Reservar →</div>
          </a>
          <a href="https://www.japan-bus-tickets.com/?via=antonio" target="_blank" rel="noopener noreferrer"
            className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-lg transition group">
            <div className="text-2xl mb-2">🚌</div>
            <div className="font-bold text-gray-900 group-hover:text-green-600 transition">Autobuses Japan</div>
            <div className="text-sm text-gray-600 mt-1">Willer Express y otros autobuses nocturnos. Barato y comodo.</div>
            <div className="text-xs text-green-600 font-medium mt-2">Reservar →</div>
          </a>
          <a href="https://www.japan-wireless.com/esim?via=antonio" target="_blank" rel="noopener noreferrer"
            className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-lg transition group">
            <div className="text-2xl mb-2">📱</div>
            <div className="font-bold text-gray-900 group-hover:text-green-600 transition">eSIM Japan Wireless</div>
            <div className="text-sm text-gray-600 mt-1">Datos ilimitados en Japon. Sin cambiar de SIM.</div>
            <div className="text-xs text-green-600 font-medium mt-2">Comprar →</div>
          </a>
          <a href="https://www.airport-taxi.tokyo/en?via=antonio" target="_blank" rel="noopener noreferrer"
            className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-lg transition group">
            <div className="text-2xl mb-2">🚕</div>
            <div className="font-bold text-gray-900 group-hover:text-green-600 transition">Airport Taxi Tokyo</div>
            <div className="text-sm text-gray-600 mt-1">Taxi privado del aeropuerto. Sin complicaciones con el tren.</div>
            <div className="text-xs text-green-600 font-medium mt-2">Reservar →</div>
          </a>
        </div>
      </div>

      <div className="mt-8 border-t border-gray-200 pt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Preguntas frecuentes sobre transporte en Japon</h2>
        <div className="space-y-4">
          {[
            { q: "Necesito JR Pass?", a: "Depende de tu ruta. Tokio-Kioto-Osaka con vuelta a Tokio cuesta unos 28,400 yen en billetes sueltos, asi que el JR Pass de 7 dias (~50,000 yen) no compensa. Si que puede compensar si llegas hasta Fukuoka y vuelves en 7 dias." },
            { q: "Como funcionan las tarjetas IC (Suica/Pasmo)?", a: "Son tarjetas recargables que sirven para metro, trenes, autobuses y hasta konbini. Recarga en maquinas de estacion. No necesitas comprar billetes." },
            { q: "Ultimo tren a que hora?", a: "Normalmente ~midnight. Los trenes nocturnos (shibuya, etc.) son raros. Planifica tu noche o toma un taxi." },
            { q: "Se puede viajar sin saber japones?", a: "Si! Los carteles del metro estan en ingles, los trenes tienen anuncios en ingles y Google Maps funciona perfecto." },
            { q: "Taxi: cuando usarlo?", a: "Solo cuando el tren ya no funciona (despues de midnight) o si tienes mucho equipaje. Son caros pero seguros." },
          ].map((faq, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
              <p className="text-sm text-gray-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
