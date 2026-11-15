import type { Metadata } from "next";
import ToolExplainer from "@/components/ToolExplainer";

export const metadata: Metadata = {
  title: "Wallet del viajero",
  description: "Guarda tickets, reservas y pases en un solo lugar y llévalos siempre a mano durante tu viaje.",
  alternates: { canonical: "/wallet" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolExplainer
        title="Qué guardar en tu wallet de viaje"
        paragraphs={[
          "La wallet sirve para tener a mano lo que no conviene buscar en el correo con prisa: billetes de tren, pases de transporte, entradas a museos, reservas de restaurante, códigos QR de facturación o recordatorios de check-in. Añade cada elemento con un título claro y la fecha, y podrás abrirlo desde el móvil en segundos.",
          "Los códigos QR se generan en tu navegador y se guardan en el almacenamiento local del dispositivo. Eso significa que funcionan sin conexión, pero también que no se sincronizan entre dispositivos: si cambias de teléfono o borras los datos del navegador, tendrás que volver a introducirlos.",
          "No guardes contraseñas, números de tarjeta ni datos de pasaporte. Para documentación sensible, usa la app oficial de tu aerolínea o una cartera cifrada. La wallet está pensada para información de viaje que no te importaría perder, no como caja fuerte.",
        ]}
      />
    </>
  );
}

