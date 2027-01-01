export interface GuideSection {
  title: string;
  paragraphs?: string[];
  table?: { head: string[]; rows: string[][] };
  list?: string[];
}

interface ToolGuideProps {
  sections: GuideSection[];
  faqs?: { q: string; a: string }[];
  sources?: { label: string; url: string }[];
  note?: string;
}

export default function ToolGuide({ sections, faqs = [], sources = [], note }: ToolGuideProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 pb-14">
      {sections.map((section) => (
        <section key={section.title} className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">{section.title}</h2>
          {section.paragraphs?.map((text) => (
            <p key={text} className="text-gray-700 leading-relaxed mb-4">{text}</p>
          ))}
          {section.table && (
            <div className="bg-white rounded-xl border border-gray-100 overflow-x-auto mb-4">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-gray-100">
                    {section.table.head.map((cell) => (
                      <th key={cell} scope="col" className="px-4 py-3 font-bold text-gray-900">{cell}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr key={row[0]} className="border-b border-gray-100 last:border-0">
                      {row.map((cell, i) => (
                        <td key={i} className={`px-4 py-3 align-top ${i === 0 ? "font-medium text-gray-900" : "text-gray-700"}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {section.list && (
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {faqs.length > 0 && (
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 mb-1">{faq.q}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {sources.length > 0 && (
        <section className="text-sm text-gray-600">
          <h2 className="font-bold text-gray-900 mb-2">Fuentes</h2>
          <p className="mb-2">{note || "Revisado el 1 de enero de 2027. Los precios son orientativos."}</p>
          <ul className="list-disc pl-5 space-y-1">
            {sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{source.label}</a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
