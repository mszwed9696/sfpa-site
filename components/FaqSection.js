import JsonLd from "@/components/JsonLd";

// Renders a FAQ block and emits matching FAQPage structured data (AEO).
export default function FaqSection({ faqs, title = "Frequently Asked Questions", withSchema = true }) {
  if (!faqs || faqs.length === 0) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom max-w-4xl mx-auto">
        {withSchema && <JsonLd data={schema} />}
        <h2 className="heading-lg mb-8 text-center">{title}</h2>
        <div className="space-y-6">
          {faqs.map((f) => (
            <div key={f.q} className="card">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{f.q}</h3>
              <p className="text-gray-700 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
