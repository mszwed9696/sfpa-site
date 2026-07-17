import Link from "next/link";
import { notFound } from "next/navigation";
import { counties, getCounty } from "@/lib/counties";
import { cities } from "@/lib/cities";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import LeadForm from "@/components/LeadForm";
import FaqSection from "@/components/FaqSection";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaSection from "@/components/CtaSection";

export function generateStaticParams() {
  return counties.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const county = getCounty(slug);
  if (!county) return {};
  return {
    title: { absolute: `Stop Foreclosure in ${county.name} PA | We Buy Houses Fast` },
    description: `Facing foreclosure in ${county.name}? Licensed PA cash home buyers. Fair offer in 24 hours, close in 7-14 days — before the sheriff sale. No fees, no repairs. Call ${PHONE_DISPLAY}.`,
    alternates: { canonical: `/county/${county.slug}` },
  };
}

function countyFaqs(county) {
  return [
    { q: `How do I stop a foreclosure in ${county.name}, PA?`, a: `You can stop a ${county.name} foreclosure by reinstating the loan (Pennsylvania's Act 6 allows curing the default up to one hour before the sheriff sale), applying for HEMAP within 33 days of your Act 91 notice, completing a loan modification, filing Chapter 13 bankruptcy, or selling the home before the sale date. A cash sale can close in 7-14 days and stops the foreclosure completely when the mortgage is paid off at closing.` },
    { q: `How long does foreclosure take in ${county.name}?`, a: `Like all Pennsylvania counties, ${county.name} foreclosures are judicial — the lender must sue in the ${county.name} Court of Common Pleas and win a judgment before a sheriff sale. The process typically takes 9 to 18 months from the first missed payment, including required Act 6/91 notices, a 20-day window to answer the complaint, judgment, and advertised sheriff sale scheduling.` },
    { q: `Can I sell my house before a sheriff sale in ${county.name}?`, a: `Yes. You remain the legal owner until the sheriff's deed is delivered, so you can sell at any point before the ${county.name} sheriff sale. A closing that pays off the mortgage ends the foreclosure entirely. We can close in as little as 7 days and coordinate the payoff with the lender's attorney.` },
    { q: `What companies buy houses in ${county.name}, PA?`, a: `Several investors operate in ${county.name}, but vet any buyer carefully: verify their Pennsylvania real estate license (pals.pa.gov), insist on closing through a licensed title company, and never pay upfront fees. Stop Foreclosures PA is a licensed operation with an A+ BBB rating that has helped 275+ Pennsylvania families since 2010, buying houses as-is with no fees or commissions.` },
    { q: `Do you buy houses in ${county.name} in poor condition?`, a: `Yes — we buy ${county.name} houses in any condition: major repairs needed, fire or water damage, code violations, inherited homes full of belongings, or tenant-occupied properties. You don't need to repair, clean, or stage anything before closing.` },
  ];
}

export default async function CountyPage({ params }) {
  const { slug } = await params;
  const county = getCounty(slug);
  if (!county) notFound();

  const countyCities = cities.filter((c) => c.countySlug === county.slug);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Service Areas", href: "/locations" },
          { name: county.name },
        ]}
      />
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="heading-xl mb-6">
                Stop Foreclosure in {county.name}
                <span className="block text-primary mt-2">Licensed Cash Home Buyers</span>
              </h1>
              <p className="text-xl text-gray-700 mb-6">
                Facing foreclosure in {county.name}? We help homeowners avoid foreclosure by buying
                houses fast for cash. No fees, no commissions, no repairs needed. Get a fair offer
                within 24 hours.
              </p>
              <div className="card bg-white mb-6">
                <h2 className="font-bold text-gray-800 mb-2">Fast Facts About {county.name}:</h2>
                <ul className="text-gray-700 space-y-1">
                  <li>• County Seat: {county.seat}</li>
                  <li>• Population: {county.population}</li>
                  <li>• Median Home Price: {county.medianPrice}</li>
                  <li>• Average time to close: 7-14 days</li>
                </ul>
              </div>
              <a href={PHONE_HREF} className="btn-primary text-xl">
                Call Now: {PHONE_DISPLAY}
              </a>
            </div>
            <LeadForm source={`county-${county.slug}`} />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">Why {county.name} Homeowners Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Local Expertise</h3>
              <p className="text-gray-700">
                We know {county.name} inside and out. From local market conditions to
                county-specific foreclosure procedures, our expertise ensures you get the best
                outcome.
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Beat the Sheriff Sale</h3>
              <p className="text-gray-700">
                Familiar with {county.name} court timelines, we can close before your sheriff sale
                date. Don&apos;t let foreclosure complete - act now.
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Fair Market Offers</h3>
              <p className="text-gray-700">
                Our offers are based on current {county.name} market data. We provide fair,
                competitive cash offers that reflect your home&apos;s true value.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-4xl mx-auto prose-custom">
          <h2 className="heading-lg mb-6">Foreclosure in {county.name}: What to Know</h2>
          <p>{county.localNote}</p>
          <p>
            Pennsylvania is a judicial foreclosure state, so every {county.name} foreclosure runs
            through the courts: the lender must send Act 6 and Act 91 notices, file a complaint,
            win a judgment, and schedule an advertised sheriff sale — a process that typically
            takes 9-18 months. That timeline is your opportunity. Up to one hour before the sale
            you can reinstate the loan, and up to the moment of the sale you can sell the home and
            end the foreclosure at the closing table.
          </p>
          <p>
            {county.name} is home to well-known landmarks like {county.landmarks.join(", ")} — and
            to thousands of families who have weathered financial hardship. If you&apos;re facing
            foreclosure, we&apos;re here to help you protect your equity, your credit, and your
            future. Learn more in our{" "}
            <Link href="/resources/pa-foreclosure-timeline">PA foreclosure timeline guide</Link>{" "}
            or our guide to{" "}
            <Link href="/resources/stop-sheriff-sale-pennsylvania">stopping a sheriff sale</Link>.
          </p>
        </div>
      </section>

      {countyCities.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-custom text-center">
            <h2 className="heading-lg mb-6">Cities &amp; Townships We Serve in {county.name}</h2>
            <p className="text-xl text-gray-600 mb-8">
              We buy houses throughout {county.name}. Click your city for local foreclosure
              information:
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {countyCities.map((c) => (
                <Link key={c.slug} href={`/city/${c.slug}`} className="card font-bold text-gray-800 hover:text-primary transition-colors">
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">Our Process in {county.name}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: "1", title: "Call or Submit Form", text: `Contact us by phone or form. Tell us about your ${county.name} property and foreclosure situation.` },
              { n: "2", title: "Get Cash Offer", text: `We analyze ${county.name} market data and present a fair cash offer within 24 hours.` },
              { n: "3", title: "Close Fast", text: `Choose your closing date. We handle all paperwork and close at a local ${county.name} title company.` },
            ].map((s) => (
              <div key={s.n} className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">{s.n}</div>
                <h3 className="heading-md mb-3">{s.title}</h3>
                <p className="text-gray-700">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={countyFaqs(county)} title={`${county.name} Foreclosure FAQs`} />

      <CtaSection
        title={`Don't Let Foreclosure Take Your ${county.name} Home`}
        text="Every day counts when facing foreclosure. Get a fair cash offer today and stop the process before it's too late."
        bullets={["Cash offer in 24 hours", "Close before sheriff sale", "No fees or commissions"]}
        source={`county-${county.slug}-bottom`}
      />
    </>
  );
}
