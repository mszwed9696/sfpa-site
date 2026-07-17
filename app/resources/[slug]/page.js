import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, getGuide } from "@/lib/guides";
import { SITE_URL, SITE_NAME, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import JsonLd from "@/components/JsonLd";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: { absolute: guide.metaTitle },
    description: guide.metaDescription,
    alternates: { canonical: `/resources/${guide.slug}` },
    openGraph: { title: guide.metaTitle, description: guide.metaDescription, type: "article" },
  };
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    dateModified: guide.updated,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/resources/${guide.slug}`,
  };

  const related = guides.filter((g) => g.slug !== guide.slug).slice(0, 4);

  return (
    <>
      <JsonLd data={articleSchema} />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Resources", href: "/resources" },
          { name: guide.title },
        ]}
      />
      <article className="section-padding bg-white">
        <div className="container-custom max-w-4xl mx-auto">
          <h1 className="heading-xl mb-6">{guide.title}</h1>
          <p className="text-sm text-gray-500 mb-8">
            By {SITE_NAME} • Updated{" "}
            {new Date(guide.updated + "T12:00:00Z").toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <div className="prose-custom">
            {guide.intro.map((p, i) => (
              <p key={i} className="text-xl">{p}</p>
            ))}
            {guide.sections.map((s) => (
              <section key={s.h2}>
                <h2>{s.h2}</h2>
                {s.paras.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="bg-gray-50 border-l-4 border-primary rounded-lg p-6 mt-10">
            <p className="text-lg text-gray-800 font-semibold mb-2">
              Facing foreclosure right now?
            </p>
            <p className="text-gray-700 mb-4">
              We&apos;ll lay out your options — cash offer, creative finance, or as-is listing —
              within 24 hours, free and with no obligation.
            </p>
            <a href={PHONE_HREF} className="btn-primary">
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </article>

      <FaqSection faqs={guide.faqs} title="Frequently Asked Questions" />

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="heading-md mb-6">Related Guides</h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {related.map((g) => (
              <li key={g.slug}>
                <Link href={`/resources/${g.slug}`} className="card block hover:shadow-xl transition-shadow font-semibold text-gray-800 hover:text-primary">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection source={`guide-${guide.slug}`} />
    </>
  );
}
