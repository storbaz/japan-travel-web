import Link from "next/link";
import SeoContent from "@/components/SeoContent";
import RelatedTools from "@/components/RelatedTools";
import { getYenRates } from "@/lib/rates";
import CurrencyConverter from "./CurrencyConverter";

export const revalidate = 43200;

const amounts = [
  100, 150, 290, 500, 800, 900, 1000, 1500, 2000, 3000, 5000, 8000, 10000, 12000, 15000, 18000, 20000, 30000, 50000,
  72000, 100000, 120000, 130000, 150000, 180000, 500000, 1000000,
];

const yen = (n: number) => n.toLocaleString("es-ES", { useGrouping: "always" } as Intl.NumberFormatOptions);
const money = (n: number) =>
  n.toLocaleString("es-ES", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: "always",
  } as Intl.NumberFormatOptions);

export default async function CurrencyPage() {
  const { rates, date } = await getYenRates();
  const day = new Date(`${date}T12:00:00Z`).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const eur = (n: number) => money(n * rates.EUR);
  const yenPerEuro = Math.round(1 / rates.EUR);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">💱 Conversor de yenes a euros</h1>
      <p className="text-gray-600 mb-8">
        1.000 yenes son {eur(1000)} € y 1 euro son unos {yenPerEuro} yenes, con el cambio del {day}.
      </p>

      <CurrencyConverter rates={rates} />

      <h2 className="text-2xl font-bold mt-12 mb-2">Tabla de yenes a euros</h2>
      <p className="text-gray-600 mb-4">Cambio del {day}. Tu banco puede aplicar uno algo peor.</p>
      <div className="overflow-x-auto bg-white rounded-xl border border-gray-100">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 text-gray-700">
              <th scope="col" className="px-4 py-3">Yenes</th>
              <th scope="col" className="px-4 py-3">Euros</th>
              <th scope="col" className="px-4 py-3">Dólares</th>
            </tr>
          </thead>
          <tbody>
            {amounts.map((n) => (
              <tr key={n} className="border-b border-gray-100 text-gray-700">
                <th scope="row" className="px-4 py-2 font-medium">{yen(n)} yenes</th>
                <td className="px-4 py-2">{eur(n)} €</td>
                <td className="px-4 py-2">{money(n * rates.USD)} $</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-6 text-gray-700">
        ¿Quieres saber si es mucho o poco? Mira{" "}
        <Link href="/blog/yenes-a-euros-que-comprar-japon" className="text-red-600 hover:text-red-700 underline">
          qué se compra en Japón con 800, 1.500 u 8.000 yenes
        </Link>
        .
      </p>

      <SeoContent
        title="El yen japonés y el dinero en el viaje"
        paragraphs={[
          `La moneda de Japón es el yen (円, símbolo ¥). Hay billetes de 1.000, 2.000, 5.000 y 10.000 yenes, aunque el de 2.000 casi no se ve, y monedas de 1, 5, 10, 50, 100 y 500. El billete de 10.000 equivale ahora a unos ${Math.round(10000 * rates.EUR)} euros.`,
          "Para calcular de cabeza, quita tres ceros y multiplica por seis: 1.500 yenes son 1,5 por 6, unos 9 euros. Con el cambio de finales de 2026 el resultado sale un poco por encima del real, así que no te llevarás sorpresas.",
          "En las grandes ciudades podrás pagar con tarjeta en cadenas, hoteles y centros comerciales, pero lleva algo de efectivo para templos, mercados y restaurantes pequeños. Los cajeros de 7-Eleven y Japan Post aceptan tarjetas extranjeras; tu banco puede cobrarte comisión.",
        ]}
        faqs={[
          { q: "¿Cuánto son 1.500 yenes en euros?", a: `Con el cambio del ${day}, 1.500 yenes son ${eur(1500)} euros.` },
          { q: "¿Cuánto son 8.000 yenes en euros?", a: `Con el cambio del ${day}, 8.000 yenes son ${eur(8000)} euros.` },
          { q: "¿Cada cuánto se actualiza el cambio?", a: "Se consulta hasta dos veces al día una fuente que publica el tipo de cambio diario. Es orientativo: el que cuenta es el que aplique tu banco al pagar." },
          { q: "¿Dónde saco yenes en Japón?", a: "En los cajeros de 7-Eleven y Japan Post. Algunos cajeros de bancos japoneses no aceptan tarjetas extranjeras. Si te preguntan en qué moneda cobrar, elige yenes." },
        ]}
      />

      <RelatedTools currentTool="currency" />
    </div>
  );
}
