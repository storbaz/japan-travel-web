"use client";

import { useState } from "react";

type Unit = "cm" | "inches";

const STANDARD_SIZES = [
  { name: "Cabina (carry-on 55x40x25)", h: 55, w: 40, d: 25 },
  { name: "Mediana 24\" (65x45x28)", h: 65, w: 45, d: 28 },
  { name: "Grande 28\" (75x50x30)", h: 75, w: 50, d: 30 },
  { name: "XL 32\" (80x55x35)", h: 80, w: 55, d: 35 },
];

function sum3(h: number, w: number, d: number) {
  return h + w + d;
}

function result(h: number, w: number, d: number) {
  const total = sum3(h, w, d);
  if (total <= 160) return { msg: "✅ Puedes subirla sin reserva especial", color: "text-green-600" };
  if (total <= 250) return { msg: "⚠️ Reserva un asiento con espacio para equipaje grande", color: "text-amber-600" };
  return { msg: "❌ No se admite en el tren. Envíala por mensajería", color: "text-red-600" };
}

export default function EquipajePage() {
  const [h, setH] = useState(55);
  const [w, setW] = useState(40);
  const [d, setD] = useState(25);
  const [unit, setUnit] = useState<Unit>("cm");

  const changeUnit = (next: Unit) => {
    if (next === unit) return;
    const convert = (v: number) => Math.round(next === "inches" ? v / 2.54 : v * 2.54);
    setH(convert(h));
    setW(convert(w));
    setD(convert(d));
    setUnit(next);
  };

  const toCm = (v: number) => unit === "inches" ? Math.round(v * 2.54) : v;
  const r = result(toCm(h), toCm(w), toCm(d));

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">🧳 ¿Cabe tu maleta en el Shinkansen?</h1>
      <p className="text-gray-600 mb-8">Mide tu maleta con ruedas y asas y mira si necesitas reserva.</p>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Medidas de tu maleta</h2>
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
            <button onClick={() => changeUnit("cm")} className={`px-3 py-1 rounded-md text-sm font-medium transition ${unit === "cm" ? "bg-white shadow-sm text-gray-900" : "text-gray-500"}`}>cm</button>
            <button onClick={() => changeUnit("inches")} className={`px-3 py-1 rounded-md text-sm font-medium transition ${unit === "inches" ? "bg-white shadow-sm text-gray-900" : "text-gray-500"}`}>in</button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="maleta-h">Alto</label>
            <input id="maleta-h" type="range" min={unit === "cm" ? 10 : 4} max={unit === "cm" ? 100 : 39} value={h} onChange={e => setH(Number(e.target.value))} className="w-full accent-red-500" />
            <span className="text-sm text-gray-600">{h} {unit}</span>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="maleta-w">Ancho</label>
            <input id="maleta-w" type="range" min={unit === "cm" ? 10 : 4} max={unit === "cm" ? 80 : 31} value={w} onChange={e => setW(Number(e.target.value))} className="w-full accent-red-500" />
            <span className="text-sm text-gray-600">{w} {unit}</span>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="maleta-d">Fondo</label>
            <input id="maleta-d" type="range" min={unit === "cm" ? 5 : 2} max={unit === "cm" ? 50 : 20} value={d} onChange={e => setD(Number(e.target.value))} className="w-full accent-red-500" />
            <span className="text-sm text-gray-600">{d} {unit}</span>
          </div>
        </div>

        <div className={`text-center p-4 rounded-xl font-bold text-lg ${r.color} bg-gray-50`}>
          {r.msg}
          <div className="text-sm font-normal text-gray-500 mt-1">
            Suma total: {sum3(toCm(h), toCm(w), toCm(d))} cm
          </div>
        </div>
      </div>

      <div className="bg-amber-50 rounded-xl p-5 border border-amber-200 mb-6">
        <h2 className="font-bold text-amber-900 mb-2">📏 Referencia rápida</h2>
        <p className="text-sm text-amber-700 mb-3">Toca una maleta predefinida para probar:</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {STANDARD_SIZES.map(s => (
            <button key={s.name} onClick={() => { setH(s.h); setW(s.w); setD(s.d); setUnit("cm"); }}
              className="text-sm bg-white border border-amber-300 rounded-lg px-3 py-2 text-left hover:bg-amber-100 transition">
              <div className="font-medium text-amber-900 truncate">{s.name}</div>
              <div className="text-amber-600 text-xs">{sum3(s.h, s.w, s.d)} cm total</div>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
        <h2 className="font-bold text-blue-900 mb-2">📦 ¿Prefieres viajar sin maleta?</h2>
        <p className="text-sm text-blue-800">Puedes enviarla de un hotel a otro o al aeropuerto y recogerla allí.</p>
        <a href="https://www.klook.com/es/activity/27664-hotel-luggage-delivery-service-tokyo-hotels-airport/?aid=128948" target="_blank" rel="noopener noreferrer sponsored" className="mt-3 inline-block bg-white rounded-lg px-4 py-2 text-xs font-bold text-blue-700 hover:shadow transition">
          📦 Reservar envío de maletas entre hoteles de Tokio y el aeropuerto en Klook →
        </a>
      </div>
    </div>
  );
}
