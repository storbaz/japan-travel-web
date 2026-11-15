import type { Metadata } from "next";
import ToolExplainer from "@/components/ToolExplainer";

export const metadata: Metadata = {
  title: "Compras en Japón",
  description: "Compras en Japón: tax-free, tiendas, souvenirs, electrónica y presupuesto para no pasarte.",
  alternates: { canonical: "/shopping" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolExplainer
        title="Cómo organizar tus compras en Japón"
        paragraphs={[
          "La lista de compras te ayuda a separar lo que quieres traer de lo que puedes encontrar allí: electrónica, cosmética, snacks, farmacia o regalos. Marca cada producto con un presupuesto orientativo y ve tachando lo comprado para no repetir visitas a la misma tienda.",
          "Para las compras tax-free necesitas el pasaporte y comprar en establecimientos adheridos. Guarda todos los recibos: el mínimo por compra y el procedimiento pueden cambiar, así que confirma las condiciones en la tienda antes de pagar. Los líquidos, aerosoles y objetos cortantes deben ir en la maleta facturada si superan los límites de seguridad del aeropuerto.",
          "Si compras en Don Quijote, Bic Camera o Uniqlo, compara precios entre plantas y horarios: las tiendas grandes suelen tener descuentos por compra y mostradores de tax-free, pero las colas son más largas por la tarde. Deja las compras grandes para el final del viaje y lleva una bolsa plegable para el día a día.",
        ]}
      />
    </>
  );
}

