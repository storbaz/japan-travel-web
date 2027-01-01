import type { Metadata } from "next";
import ToolGuide from "@/components/ToolGuide";

export const metadata: Metadata = {
  title: "Compras en Japón: qué comprar y tax-free",
  description: "Qué comprar en Japón y dónde, cómo funciona el tax-free desde noviembre de 2026, horarios de las tiendas y qué no puedes meter en la maleta. Con lista de compras.",
  alternates: { canonical: "/shopping" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolGuide
        sections={[
          {
            title: "El tax-free ha cambiado",
            paragraphs: ["Desde el 1 de noviembre de 2026 ya no te descuentan el impuesto en la caja. Pagas el precio completo, enseñas el pasaporte y te devuelven el impuesto al salir de Japón, después de pasar el control de aduanas del aeropuerto."],
            list: [
              "Compra mínima: 5.000 yenes sin impuestos, en la misma tienda y el mismo día.",
              "Lleva el pasaporte encima. Sin él no registran la compra.",
              "Pasa por las máquinas de aduanas antes de facturar la maleta, por si te piden ver lo que has comprado.",
              "Tienes 90 días desde la compra para salir del país con los productos.",
            ]
          },
          {
            title: "Dónde comprar cada cosa",
            table: {
              head: ["Tienda", "Para qué"],
              rows: [
                ["Don Quijote", "De todo y hasta tarde: snacks, cosmética, disfraces y regalos"],
                ["Daiso, Seria y Can Do", "Papelería, cocina y detalles. Casi todo a 110 ¥ con impuesto, 108 ¥ la comida"],
                ["Matsumoto Kiyoshi y otras droguerías", "Cosmética, protector solar y productos de farmacia"],
                ["Bic Camera y Yodobashi", "Electrónica, cámaras y juguetes"],
                ["Uniqlo, GU y Muji", "Ropa básica y cosas para la casa"],
                ["Loft y Hands", "Papelería, regalos y objetos de diseño"],
                ["Book Off y Hard Off", "Manga, videojuegos y aparatos de segunda mano"],
                ["Sótanos de los grandes almacenes", "Dulces y comida para regalar, muy bien presentados"],
              ]
            },
          },
          {
            title: "Horarios y mejores momentos",
            paragraphs: [
              "Los grandes almacenes suelen abrir de 10:00 a 20:00. Las tiendas pequeñas abren a las 10:00 o las 11:00, así que la primera hora de la mañana es mejor para un templo. A partir del 2 de enero se venden las fukubukuro, bolsas sorpresa con productos por más valor de lo que cuestan.",
              "Deja las compras grandes para la última ciudad: no cargas con ellas en los trenes y te queda claro cuánto puedes gastar.",
            ]
          },
          {
            title: "Antes de comprar electrónica",
            paragraphs: [
              "En Japón la corriente es de 100 voltios y los enchufes son de dos clavijas planas. Mira que el cargador diga «100-240 V»: los de móvil, cámara y portátil suelen servir, pero los secadores, planchas y arroceras japoneses normalmente no funcionan en España. Comprueba también el idioma del menú y si la garantía es internacional.",
            ]
          },
          {
            title: "Qué no puedes traer a casa",
            paragraphs: [
              "Si vuelves a la Unión Europea, no puedes entrar con carne ni con lácteos de Japón, tampoco envasados. Eso incluye la cecina y algunos fideos o curris con trozos de carne. En avión puedes traer compras por un valor de hasta 430 euros por persona adulta sin pagar aduana; por encima hay que declararlas.",
              "Para otros países, mira la web de su aduana antes de comprar. En el equipaje de mano, los líquidos, cremas y salsas siguen el límite del control del aeropuerto, y los cuchillos de cocina van siempre en la maleta facturada.",
            ]
          },
        ]}
        faqs={[
          {
            q: "¿Se puede pagar con tarjeta?",
            a: "En cadenas y grandes almacenes, sí. En tiendas pequeñas, mercados y puestos, lleva efectivo.",
          },
          {
            q: "¿Los precios de la etiqueta incluyen el impuesto?",
            a: "Suelen aparecer dos precios. El que pagas es el que lleva 税込, «impuesto incluido». El impuesto es del 10 %, y del 8 % en la comida para llevar.",
          },
          {
            q: "¿Se regatea?",
            a: "No es costumbre. Como mucho, en mercadillos de segunda mano si compras varias cosas.",
          },
          {
            q: "¿Qué tallas de ropa compro?",
            a: "Las japonesas suelen ser más pequeñas que las europeas. Pruébatelo o sube una talla.",
          }
        ]}
        sources={[
          {
            label: "Agencia de Turismo de Japón, compras tax-free",
            url: "https://www.mlit.go.jp/kankocho/tax-free/",
          },
          {
            label: "Japan Guide, grandes almacenes",
            url: "https://www.japan-guide.com/e/e2072.html",
          },
          {
            label: "Japan Guide, tiendas de 100 yenes",
            url: "https://www.japan-guide.com/e/e2077.html",
          },
          {
            label: "Unión Europea, comida y animales en el equipaje",
            url: "https://europa.eu/youreurope/citizens/travel/carry/animal-plant/index_es.htm",
          }
        ]}
      />
    </>
  );
}
