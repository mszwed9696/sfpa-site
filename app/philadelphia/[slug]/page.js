import Link from "next/link";
import { notFound } from "next/navigation";
import { neighborhoods, getNeighborhood } from "@/lib/neighborhoods";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import LeadForm from "@/components/LeadForm";
import FaqSection from "@/components/FaqSection";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaSection from "@/components/CtaSection";

export function generateStaticParams() {
  return neighborhoods.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const hood = getNeighborhood(slug);
  if (!hood) return {};
  return {
    title: { absolute: `Stop Foreclosure in ${hood.name}, Philadelphia | We Buy Houses` },
    description: `Facing foreclosure in ${hood.name}? We buy ${hood.name} houses for cash — offer in 24 hours, close in 7-14 days, before the sheriff sale. Philadelphia Diversion Program guidance included. Call ${PHONE_DISPLAY}.`,
    alternates: { canonical: `/philadelphia/${hood.slug}` },
  };
}

function hoodFaqs(hood) {
  return [
    { q: `How do you stop a foreclosure in ${hood.name}, Philadelphia, PA?`, a: `${hood.name} homeowners have several ways to stop a foreclosure: attend your Philadelphia Foreclosure Diversion Program conciliation conference (free counselor: 215-334-4663), apply for HEMAP within 33 days of your Act 91 notice, submit a complete loan modification application, reinstate the loan (allowed up to one hour before the sale under Act 6), file Chapter 13 bankruptcy, or sell the home before the sheriff sale. A cash sale can close in 7-14 days and ends the foreclosure at the closing table.` },
    { q: `How do I sell my house before a sheriff's sale in ${hood.name}?`, a: `Call a cash buyer immediately when you have a sale date. We evaluate your ${hood.name} property as-is, deliver a written offer within 24 hours, open title with a licensed Philadelphia title company the same day, and coordinate the payoff with the lender's attorney. Philadelphia sheriff sales are scheduled monthly and postponements are often possible while a closing is pending — even a few weeks is usually enough time.` },
    { q: `What is the foreclosure timeline in ${hood.name}, Philadelphia?`, a: `Foreclosures in ${hood.name} follow Pennsylvania's judicial process through the Philadelphia Court of Common Pleas: Act 6/91 notices (30-33 days), the complaint (20 days to answer), a mandatory Diversion Program conciliation conference for owner-occupied homes, judgment, and a monthly-scheduled sheriff sale with at least 30 days' notice. The full timeline typically runs 12-18+ months — longer than most PA counties because of the Diversion Program.` },
    { q: `What companies buy houses in ${hood.name}, Philadelphia?`, a: `Many investors target ${hood.name}, so vet anyone who contacts you: verify their Pennsylvania license at pals.pa.gov, insist on closing through a licensed title company, and never pay upfront fees or deed your home into a 'rescue' arrangement. Stop Foreclosures PA is a licensed, A+ BBB rated buyer that has helped 275+ Pennsylvania families avoid foreclosure since 2010 — and we'll show you three options, not just a cash offer.` },
    { q: `Do you buy ${hood.name} houses in any condition?`, a: `Yes — we buy ${hood.name} rowhomes, twins, and multi-family properties in any condition: major repairs, fire or water damage, code violations, inherited homes, or tenant-occupied. No repairs, no cleanouts, no fees, no commissions.` },
    { q: `Does the Philadelphia Diversion Program apply in ${hood.name}?`, a: `Yes. The Residential Mortgage Foreclosure Diversion Program covers all owner-occupied homes in Philadelphia, including ${hood.name}. Your case must go through a conciliation conference before judgment, and free housing counseling is available through the Save Your Home Philly Hotline at 215-334-4663. The program pauses the case — time you can use to modify, apply for assistance, or sell.` },
  ];
}

export default async function NeighborhoodPage({ params }) {
  const { slug } = await params;
  const hood = getNeighborhood(slug);
  if (!hood) notFound();

  const others = neighborhoods.filter((n) => n.slug !== hood.slug).slice(0, 12);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Service Areas", href: "/locations" },
          { name: "Philadelphia", href: "/city/philadelphia" },
          { name: hood.name },
        ]}
      />
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="heading-xl mb-6">
                Stop Foreclosure in {hood.name}
                <span className="block text-primary mt-2">We Buy Houses in {hood.name}, Philadelphia</span>
              </h1>
              <p className="text-xl text-gray-700 mb-6">
                Behind on your mortgage in {hood.name}? We buy houses for cash throughout the
                neighborhood — as-is, no fees, no commissions. Get a fair written offer within 24
                hours and close before your sheriff sale date.
              </p>
              <ul className="space-y-3 mb-8">
                {["Cash offer within 24 hours", "Close in as little as 7 days", "Any condition - rowhomes, twins, multi-family", "Free guidance on the Diversion Program & HEMAP"].map((b) => (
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
            <LeadForm source={`philadelphia-${hood.slug}`} />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl mx-auto prose-custom">
          <h2 className="heading-lg mb-6">How to Stop a Foreclosure in {hood.name}</h2>
          <p>{hood.note}</p>
          <p>
            Because {hood.name} is in Philadelphia, homeowners here get an extra layer of
            protection most of Pennsylvania doesn&apos;t have: the{" "}
            <Link href="/resources/philadelphia-foreclosure-diversion-program">
              Residential Mortgage Foreclosure Diversion Program
            </Link>
            . Before your case can move to judgment, the court schedules a conciliation conference
            where you — with a free housing counselor (215-334-4663) — negotiate directly with the
            lender&apos;s attorney. Use that pause. It&apos;s time to complete a{" "}
            <Link href="/resources/loan-modification-vs-selling-your-house">loan modification</Link>,
            apply for <Link href="/resources/act-91-notice-pennsylvania">HEMAP</Link>, or sell the
            home on your terms.
          </p>

          <h2>Selling Before a Sheriff&apos;s Sale in {hood.name}</h2>
          <p>
            You own your home until the sheriff&apos;s deed is delivered — which means you can sell
            at any point before the auction, and a closing that pays off the mortgage stops the
            foreclosure completely. Philadelphia sheriff sales run monthly on a published schedule,
            so your deadline is knowable. A cash sale of a {hood.name} property can close in 7-14
            days: we open title immediately, the title company obtains the payoff from the
            lender&apos;s counsel, and where needed the sale is postponed while closing completes.
            See our full guide to{" "}
            <Link href="/resources/stop-sheriff-sale-pennsylvania">stopping a sheriff sale in PA</Link>.
          </p>

          <h2>The Foreclosure Timeline in {hood.name}</h2>
          <p>
            Every {hood.name} foreclosure follows Pennsylvania&apos;s judicial process through the
            Philadelphia Court of Common Pleas: Act 6 and Act 91 notices (30-33 days), the
            foreclosure complaint (20 days to answer), the mandatory Diversion Program conference,
            judgment, writ of execution, and an advertised sheriff sale with at least 30 days&apos;
            notice. Start to finish typically takes 12-18+ months in Philadelphia — and it can be
            stopped at every stage. Full details in our{" "}
            <Link href="/resources/pa-foreclosure-timeline">PA foreclosure timeline guide</Link>.
          </p>

          <h2>Companies That Buy Houses in {hood.name} — Choosing Safely</h2>
          <p>
            Foreclosure filings are public record, so expect letters and door-knockers. Protect
            yourself: verify any buyer&apos;s Pennsylvania real estate license at pals.pa.gov,
            require closing through a licensed title company, get every number in writing, and
            never pay upfront fees or sign a deed as part of a &quot;rescue&quot; plan. Our guide
            to <Link href="/resources/companies-that-buy-houses-pa">vetting cash buyers in PA</Link>{" "}
            covers the seven red flags in detail. We&apos;re licensed, A+ BBB rated, and every
            closing we do runs through a licensed Philadelphia title company.
          </p>
        </div>
      </section>

      <FaqSection faqs={hoodFaqs(hood)} title={`${hood.name} Foreclosure FAQs`} />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="heading-md text-center mb-6">Other Philadelphia Neighborhoods We Serve</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {others.map((n) => (
              <Link key={n.slug} href={`/philadelphia/${n.slug}`} className="bg-gray-50 rounded-lg px-4 py-2 font-semibold text-gray-800 hover:text-primary transition-colors">
                {n.name}
              </Link>
            ))}
            <Link href="/locations" className="bg-gray-50 rounded-lg px-4 py-2 font-semibold text-primary">
              View All →
            </Link>
          </div>
        </div>
      </section>

      <CtaSection
        title={`Get Your ${hood.name} Cash Offer Today`}
        text={`Every day counts when facing foreclosure in ${hood.name}. Get a fair cash offer today and stop the process before it's too late.`}
        bullets={["Cash offer in 24 hours", "Close before sheriff sale", "No fees or commissions"]}
        source={`philadelphia-${hood.slug}-bottom`}
      />
    </>
  );
}
