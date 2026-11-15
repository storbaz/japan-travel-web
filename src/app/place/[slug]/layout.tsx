import type { Metadata } from "next";

const places: Record<string, { title: string; description: string }> = {
  "senso-ji": {
    title: "Senso-ji (Asakusa, Tokio): guía, horarios y consejos",
    description:
      "Visita el templo Senso-ji de Asakusa: historia, horarios, cómo llegar, qué ver en Nakamise y consejos para evitar multitudes.",
  },
  "fushimi-inari": {
    title: "Fushimi Inari Taisha (Kioto): ruta de los torii",
    description:
      "Guía de Fushimi Inari: los 10.000 torii, duración del sendero, horarios, cómo llegar y consejos para subir a la cima.",
  },
  "shibuya-crossing": {
    title: "Shibuya Crossing: el cruce más famoso de Tokio",
    description:
      "Cómo ver Shibuya Crossing: mejores miradores, cuándo ir, historia del cruce y qué hacer cerca de Hachiko y Shibuya Sky.",
  },
  "arashiyama-bamboo": {
    title: "Bosque de bambú de Arashiyama (Kioto)",
    description:
      "Guía del bosque de bambú de Arashiyama: mejor hora, ruta, cómo llegar y qué combinar en el distrito de Kioto.",
  },
  dotonbori: {
    title: "Dotonbori (Osaka): qué comer y qué ver de noche",
    description:
      "Guía de Dotonbori: street food imprescindible, el Glico Man, mejores horas, cómo llegar y dónde comer takoyaki.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const place = places[slug];
  if (!place) return {};
  return {
    title: place.title,
    description: place.description,
    alternates: { canonical: `/place/${slug}` },
    openGraph: { title: place.title, description: place.description },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
