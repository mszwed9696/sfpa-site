import Link from "next/link";
import { notFound } from "next/navigation";
import { cities, getCity } from "@/lib/cities";
import { getCounty } from "@/lib/counties";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import LeadForm from "@/components/LeadForm";
import FaqSection from "@/components/FaqSection";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaSection from "@/components/CtaSection";

export function generateStaticParams() {
  return cities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return {
    title: { absolute: `Stop Foreclosure in ${city.name} PA | Sell Your House Fast` },
    description: `Behind on payments in ${city.name}? We buy houses for cash in ${city.name}, ${city.county} — offer in 24 hours, close in 7-14 days, before the sheriff sale. Call ${PHONE_DISPLAY}.`,
    alternates: { canonical: `/city/${city.slug}` },
  };
}

function cityFaqs(city) {
  return [
    { q: `How do I stop a foreclosure in ${city.name}, PA?`, a: `To stop a foreclosure in ${city.name}, you can reinstate your loan (Pennsylvania allows curing the default up to one hour before the sheriff sale), apply for HEMAP assistance within 33 days of your Act 91 notice, complete a loan modification, file Chapter 13 bankruptcy, or sell the home before the sale date. Selling is often fastest — a cash sale can close in 7-14 days and ends the foreclosure when the mortgage is paid off at closing.` },
    { q: `How to sell a house before a sheriff sale in ${city.name}?`, a: `Call a cash buyer as soon as you have a sale date. In ${city.name}, we evaluate the property (as-is — no repairs or cleaning), present a written offer within 24 hours, open title immediately with a licensed ${city.county} title company, and coordinate the mortgage payoff with the lender's attorney. Closings in 7-14 days routinely beat sheriff sale dates, and sales are often postponed while a closing is pending.` },
    { q: `What is the foreclosure timeline in ${city.name}, Pennsylvania?`, a: `${city.name} foreclosures follow Pennsylvania's judicial process through the ${city.county} Court of Common Pleas: Act 6/91 notices (30-33 days), the complaint (20 days to answer), judgment, then an advertised sheriff sale with at least 30 days' notice to you. The full timeline typically runs 9-18 months from the first missed payment — and it can be stopped at every stage.` },
    { q: `What companies buy houses in ${city.name}, PA?`, a: `Multiple investors buy in ${city.name}, but choose carefully: verify a Pennsylvania real estate license at pals.pa.gov, require closing through a licensed title company, and walk away from anyone charging upfront fees. Stop Foreclosures PA is licensed, A+ BBB rated, and has helped over 275 Pennsylvania families avoid foreclosure since 2010.` },
    { q: `Do you buy ${city.name} houses in bad condition?`, a: `Yes. We buy houses in ${city.name} in any condition — homes needing major repairs, fire or water damage, code violations, inherited properties, and tenant-occupied homes. There are no fees, no commissions, and nothing to fix before closing.` },
  ];
}

export default async function CityPage({ params }) {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();
  const county = getCounty(city.countySlug);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Service Areas", href: "/locations" },
          { name: city.county, href: `/county/${city.countySlug}` },
          { name: city.name },
        ]}
      />
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="heading-xl mb-6">
                Stop Foreclosure in {city.name}, PA
                <span className="block text-primary mt-2">Sell Your House Fast for Cash</span>
              </h1>
              <p className="text-xl text-gray-700 mb-6">
                Facing foreclosure in {city.name}? We buy houses throughout {city.county} for cash
                — as-is, with no fees or commissions. Get a fair offer within 24 hours and close
                before your sheriff sale.
              </p>
              <ul className="space-y-3 mb-8">
                {["Cash offer within 24 hours", "Close in as little as 7 days", "Sell AS-IS - no repairs or cleaning", "No fees, commissions, or obligation"].map((b) => (
                  <li key={b} className="flex items-center space-x-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-lg text-gray-700">{b}</span>
                  </li>
                ))}
              </ul>
              <a href={PHONE_HREF} className="btn-primary text-xl">
                Call Now: {PHONE_DISPLAY}
              </a>
            </div>
            <LeadForm source={`city-${city.slug}`} />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl mx-auto prose-custom">
          <h2 className="heading-lg mb-6">Selling a House in Foreclosure in {city.name}</h2>
          <p>{city.note}</p>
          <p>
            Every {city.name} foreclosure runs through the {city.county} Court of Common Pleas
            {county ? ` in ${county.seat}` : ""} — a judicial process that typically takes 9-18
            months and can be stopped at any stage. You remain the owner until the sheriff&apos;s
            deed is delivered, which means selling before the sale date is always an option: the
            mortgage is paid off at closing, the case ends, and remaining equity comes to you.
          </p>
          <p>
            Not sure whether to sell, modify, or apply for assistance? Start with our{" "}
            <Link href="/resources/pa-foreclosure-timeline">PA foreclosure timeline</Link>,{" "}
            <Link href="/resources/loan-modification-vs-selling-your-house">
              loan modification vs. selling comparison
            </Link>
            , and <Link href="/resources/act-91-notice-pennsylvania">Act 91 / HEMAP guide</Link> —
            or call us and we&apos;ll walk through your options honestly, free of charge.
          </p>
        </div>
      </section>

      <FaqSection faqs={cityFaqs(city)} title={`${city.name} Foreclosure FAQs`} />

      <CtaSection
        title={`Get Your ${city.name} Cash Offer Today`}
        text={`Every day counts when facing foreclosure in ${city.name}. Get a fair cash offer today and stop the process before it's too late.`}
        bullets={["Cash offer in 24 hours", "Close before sheriff sale", "No fees or commissions"]}
        source={`city-${city.slug}-bottom`}
      />
    </>
  );
}
