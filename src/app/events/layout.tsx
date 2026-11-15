import type { Metadata } from "next";
import ToolExplainer from "@/components/ToolExplainer";

export const metadata: Metadata = {
  title: "Eventos y festivales en Japón",
  description: "Calendario de festivales, eventos y temporadas en Japón para elegir la mejor fecha para tu viaje.",
  alternates: { canonical: "/events" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolExplainer
        title="Cómo elegir fechas según los festivales"
        paragraphs={[
          "Japón tiene algún matsuri casi cada semana, pero no todos merecen cambiar tu itinerario. Los grandes festivales (Gion Matsuri en Kioto, Nebuta en Aomori, Awa Odori en Tokushima o los fuegos artificiales de verano) llenan hoteles y trenes con meses de antelación. Si quieres verlos, reserva alojamiento en cuanto tengas las fechas y comprueba el calendario oficial de cada ciudad.",
          "La primavera (sakura) y el otoño (koyo) son las temporadas más demandadas: precios altos, multitudes y mejores paisajes. El verano es caluroso y húmedo, pero concentra los festivales más espectaculares; el invierno es más barato y tranquilo, salvo en los destinos de nieve y en Año Nuevo, cuando muchos templos celebran la primera visita del año.",
          "Antes de reservar, revisa también las obras, cierres por mantenimiento y días festivos locales: un templo puede estar cerrado el día que planeabas visitarlo. Combina este calendario con el planificador de rutas para dejar margen alrededor de los días de festival y no cruzar el país con la maleta el mismo día del desfile.",
        ]}
      />
    </>
  );
}

