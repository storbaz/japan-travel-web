import type { Metadata } from "next";
import ToolGuide from "@/components/ToolGuide";

export const metadata: Metadata = {
  title: "Repartir gastos de un viaje en grupo",
  description: "Apunta quién paga cada cosa durante el viaje a Japón y mira el saldo de cada persona. Con consejos para llevar las cuentas en yenes sin discusiones.",
  alternates: { canonical: "/shared-expenses" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolGuide
        sections={[
          {
            title: "Cómo funciona",
            list: [
              "Crea un grupo para el viaje y añade a cada persona por su nombre. No hace falta que tengan cuenta.",
              "Cuando alguien pague algo, apunta el importe en yenes, quién lo pagó y entre quiénes se reparte.",
              "Verás el saldo de cada persona: en positivo si le deben dinero y en negativo si debe.",
            ]
          },
          {
            title: "Un ejemplo con tres personas",
            paragraphs: ["Ana paga 30.000 yenes de hotel, Luis paga 9.000 de la cena y Marta, 3.000 de taxi. En total son 42.000 yenes, 14.000 por persona."],
            table: {
              head: ["Persona", "Ha pagado", "Le toca", "Saldo"],
              rows: [
                ["Ana", "30.000 ¥", "14.000 ¥", "+16.000 ¥"],
                ["Luis", "9.000 ¥", "14.000 ¥", "-5.000 ¥"],
                ["Marta", "3.000 ¥", "14.000 ¥", "-11.000 ¥"],
              ]
            },
          },
          {
            title: "Cómo se arregla el ejemplo",
            paragraphs: ["Luis da 5.000 yenes a Ana y Marta le da 11.000. Con dos pagos queda todo saldado, en vez de ir devolviendo cada gasto por separado."],
          },
          {
            title: "Lo que conviene hablar antes de salir",
            list: [
              "Qué va a medias y qué no: hotel y taxis suelen compartirse; compras y caprichos, no.",
              "Si alguien no bebe o come mucho menos, apunta ese gasto solo entre quienes corresponda.",
              "Apunta los gastos en yenes y haced el cambio a vuestra moneda una sola vez, al final y con el mismo tipo para todo el grupo.",
              "Los hoteles reservados meses antes también cuentan: apúntalos el primer día.",
            ]
          },
          {
            title: "Dividir la cuenta en Japón",
            paragraphs: ["En muchos restaurantes se paga en la caja de la salida, no en la mesa, y los locales pequeños prefieren una sola cuenta. Para pedir pagar por separado se dice «betsu betsu de onegai shimasu». Si no es posible, que pague una persona y apuntadlo aquí."],
          }
        ]}
        faqs={[
          {
            q: "¿La herramienta mueve dinero?",
            a: "No. Solo lleva las cuentas. Los pagos los hacéis aparte, como queráis.",
          },
          {
            q: "¿Por qué hace falta una cuenta?",
            a: "Para guardar el grupo y que lo encuentres igual si cambias de móvil o de ordenador.",
          },
          {
            q: "¿Puedo borrar un gasto mal apuntado?",
            a: "Sí. Ábrelo en el grupo, bórralo y vuelve a apuntarlo; el saldo se recalcula.",
          }
        ]}
      />
    </>
  );
}
