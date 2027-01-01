import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { places, PLACES_CHECKED } from "@/lib/places";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(places).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const place = places[slug];
  if (!place) return {};
  return {
    title: place.metaTitle,
    description: place.metaDescription,
    alternates: { canonical: `/place/${slug}` },
    openGraph: { title: place.metaTitle, description: place.metaDescription },
  };
}

export default async function PlacePage({ params }: Props) {
  const { slug } = await params;
  const place = places[slug];
  if (!place) notFound();

  const others = Object.entries(places).filter(([key]) => key !== slug);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href={place.cityHref} className="text-red-600 hover:text-red-700 text-sm font-medium mb-6 inline-block">
        ← Guía de {place.city}
      </Link>

      <article>
        <div className="mb-4 text-xs">
          <span className="font-medium px-3 py-1 rounded-full bg-red-100 text-red-700">{place.type}</span>
          <span className="text-gray-500 ml-3">{place.city}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">{place.name}</h1>
        <p lang="ja" className="text-gray-500 mt-1 mb-4">{place.japanese}</p>
        <p className="text-gray-700 text-lg leading-relaxed mb-8">{place.intro}</p>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {place.facts.map((fact) => (
            <div key={fact.label} className="bg-white rounded-xl border border-gray-100 p-5">
              <dt className="font-bold text-gray-900 mb-1">{fact.label}</dt>
              <dd className="text-sm text-gray-600">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-blue-600 hover:underline inline-block mb-10"
        >
          📍 Ver en Google Maps ↗
        </a>

        {place.sections.map((section) => (
          <section key={section.title} className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-gray-700 leading-relaxed mb-4">{paragraph}</p>
            ))}
          </section>
        ))}

        <section className="bg-white rounded-xl border border-gray-100 p-6 mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Consejos</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            {place.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {place.faqs.map((faq) => (
              <div key={faq.q} className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 mb-1">{faq.q}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="text-sm text-gray-600 mb-10">
          <h2 className="font-bold text-gray-900 mb-2">Fuentes</h2>
          <p className="mb-2">Horarios y precios consultados el {PLACES_CHECKED}. Pueden cambiar: confírmalos antes de ir.</p>
          <ul className="list-disc pl-5 space-y-1">
            {place.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <nav aria-label="Otros lugares">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Otros lugares</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {others.map(([key, other]) => (
            <Link key={key} href={`/place/${key}`} className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md transition">
              <span className="font-bold text-gray-900 block">{other.name}</span>
              <span className="text-sm text-gray-600">{other.city}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
