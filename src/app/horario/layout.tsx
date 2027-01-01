import type { Metadata } from "next";
import ToolGuide from "@/components/ToolGuide";

export const metadata: Metadata = {
  title: "Diferencia horaria con Japón",
  description: "Qué hora es en Japón y cuántas horas de diferencia hay con España, México, Argentina, Colombia, Chile y otros países. Cuándo llamar sin despertar a nadie.",
  alternates: { canonical: "/horario" },
  openGraph: {
    title: "Diferencia horaria con Japón | ViajApp",
    description: "La hora de Japón frente a la de tu país y cuándo llamar.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolGuide
        sections={[
          {
            title: "Cuántas horas de diferencia hay con Japón",
            paragraphs: ["Japón tiene una sola hora en todo el país y no la cambia en verano ni en invierno. Por eso la diferencia solo varía si es tu país el que mueve el reloj. En todos los casos de la tabla, Japón va por delante."],
            table: {
              head: ["País", "Japón va por delante", "Si en Japón son las 20:00"],
              rows: [
                ["España (península y Baleares)", "8 horas en invierno, 7 en verano", "12:00 en invierno, 13:00 en verano"],
                ["España (Canarias)", "9 horas en invierno, 8 en verano", "11:00 en invierno, 12:00 en verano"],
                ["Argentina y Uruguay", "12 horas", "8:00"],
                ["Chile (Santiago)", "12 horas en su verano, 13 en su invierno", "8:00 o 7:00"],
                ["Bolivia, Venezuela y República Dominicana", "13 horas", "7:00"],
                ["Colombia, Perú, Ecuador y Panamá", "14 horas", "6:00"],
                ["México (Ciudad de México), Costa Rica y Guatemala", "15 horas", "5:00"],
              ]
            },
          },
          {
            title: "Cuándo cambia la hora en España en 2027",
            paragraphs: ["España adelanta el reloj el domingo 28 de marzo y lo retrasa el domingo 31 de octubre. Entre esas dos fechas la diferencia es de 7 horas; el resto del año, de 8. Si tu viaje coincide con uno de esos domingos, tenlo en cuenta al quedar para una llamada."],
          },
          {
            title: "La mejor hora para llamar a casa",
            paragraphs: [
              "Desde Japón, con España lo más cómodo es la tarde japonesa: a las 20:00 allí es mediodía aquí. Si quieres hablar por la mañana, piensa que a las 8:00 de Japón en España es medianoche o la una.",
              "Con América Latina funciona mejor el desayuno japonés: a las 8:00 en Japón son las 20:00 del día anterior en Argentina, las 18:00 en Colombia y las 17:00 en Ciudad de México.",
            ]
          },
          {
            title: "La fecha también cambia",
            paragraphs: [
              "En un vuelo a Japón llegas casi siempre al día siguiente. Por ejemplo, si sales de Madrid un lunes de invierno a las 12:00 y el vuelo dura 14 horas, aterrizas el martes a las 10:00. Reserva la primera noche de hotel para el martes, no para el lunes.",
              "A la vuelta pasa lo contrario: sales y llegas muchas veces el mismo día, aunque el vuelo sea igual de largo.",
            ]
          },
          {
            title: "Cómo llevar mejor el jet lag",
            list: [
              "Viajando hacia el este cuesta más dormir por la noche y despertarse por la mañana. Cuenta con unos días flojos.",
              "Sal a la luz natural en cuanto puedas y aguanta hasta una hora razonable de la noche.",
              "Si haces siesta, que sea corta y no muy tarde.",
              "Deja el primer día sin entradas con hora fija.",
            ]
          },
        ]}
        faqs={[
          {
            q: "¿Japón tiene horario de verano?",
            a: "No. El reloj no cambia en todo el año, y en verano amanece muy pronto: en junio, en Tokio, antes de las 4:30.",
          },
          {
            q: "¿Hay la misma hora en Tokio que en Okinawa?",
            a: "Sí. Todo el país usa la hora estándar de Japón, nueve horas por delante de la hora universal (UTC+9).",
          },
          {
            q: "¿La alarma funciona con la página cerrada?",
            a: "No. Solo suena mientras tengas esta página abierta. Para algo importante, usa el despertador del móvil.",
          }
        ]}
      />
    </>
  );
}
