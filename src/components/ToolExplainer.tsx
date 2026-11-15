interface ToolExplainerProps {
  title: string;
  paragraphs: string[];
}

export default function ToolExplainer({ title, paragraphs }: ToolExplainerProps) {
  return (
    <section className="max-w-5xl mx-auto px-4 pb-14">
      <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{title}</h2>
        {paragraphs.map((p) => (
          <p key={p} className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4 last:mb-0">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
