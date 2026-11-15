import type { Metadata } from "next";
import ToolExplainer from "@/components/ToolExplainer";

export const metadata: Metadata = {
  title: "Gastos compartidos",
  description: "Calcula y reparte los gastos de tu viaje a Japón con quien viaja contigo, sin discusiones.",
  alternates: { canonical: "/shared-expenses" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolExplainer
        title="Cómo repartir los gastos del viaje"
        paragraphs={[
          "Crea un grupo por viaje e invita a quienes van contigo. Cada vez que alguien pague algo —el hotel, una cena, el JR Pass o un taxi— añade el gasto, indica quién lo pagó y entre quiénes se reparte. La herramienta calcula el saldo de cada persona y propone quién debe pagar a quién para quedar en paz.",
          "No hace falta dividir todo a partes iguales: puedes asignar un gasto solo a las personas que participaron en esa actividad. Para los gastos en yenes, introducid el importe en yenes y usad el mismo tipo de cambio para todos, así los saldos no se descuadran por redondeos.",
          "Los grupos se guardan en la nube para que los vean todos los miembros con su cuenta. No se conecta a bancos ni mueve dinero: los pagos se hacen aparte, por Bizum, transferencia o en efectivo. Al terminar el viaje, exportad el resumen y archivad el grupo.",
        ]}
      />
    </>
  );
}

