import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import LeadForm from "@/components/LeadForm";
import FaqSection from "@/components/FaqSection";
import { counties } from "@/lib/counties";

export const metadata = {
  title: "Stop Foreclosure in PA | Cash Offer in 24 Hours",
  description:
    "Facing foreclosure in Pennsylvania? Licensed PA home buyers with 3 flexible solutions — cash offer, creative finance, or as-is listing. Close in as little as 7 days. Free consultation.",
  alternates: { canonical: "/" },
};

const homeFaqs = [
  {
    q: "How fast can you stop my foreclosure in Pennsylvania?",
    a: "We can present up to 3 relief options within 24 hours of your call and close a cash sale in as little as 7 days. Because Pennsylvania foreclosures end the moment your mortgage is paid off at closing, a fast sale stops the process completely — even with a sheriff sale date scheduled.",
  },
  {
    q: "Do I have to pay any fees to sell my house to you?",
    a: "No. There are no realtor commissions, no closing costs, and no hidden charges in a direct sale to us. The offer we make is what you walk away with at closing.",
  },
  {
    q: "What condition does my house need to be in?",
    a: "Any condition. We buy Pennsylvania houses as-is — including homes needing major repairs, fire or water damage, code violations, or full cleanouts. You don't need to fix, clean, or stage anything.",
  },
  {
    q: "What are my options besides a cash offer?",
    a: "We offer three solutions: a fast cash offer (7-14 days, simplest), creative finance such as subject-to or seller financing (14-30 days, typically a higher price), and an as-is listing on the open market (30-90 days, maximum value). We recommend the best fit for your timeline — with no obligation.",
  },
  {
    q: "Can you help if my sheriff sale is only weeks away?",
    a: "Yes. We specialize in pre-sheriff-sale closings. A cash purchase can close in 7-14 days, and sales are often postponed while a closing is pending. Call us immediately at " + PHONE_DISPLAY + " — even one week is often enough time.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="heading-xl mb-6">
                Stop Foreclosure in Pennsylvania
                <span className="block text-primary mt-2">Get Relief with 3 Flexible Solutions</span>
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Licensed PA real estate professionals helping families avoid foreclosure. We offer
                Cash Offers, Creative Finance, or As-Is Listings - choose the solution that fits
                your timeline and goals.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Close in as little as 7 days",
                  "We buy houses in ANY condition",
                  "Licensed & insured in Pennsylvania",
                  "No fees, no commissions, no obligation",
                ].map((item) => (
                  <li key={item} className="flex items-center space-x-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-lg text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={PHONE_HREF} className="btn-primary text-xl">
                  Call Now: {PHONE_DISPLAY}
                </a>
                <Link href="/get-offer" className="btn-secondary text-xl">
                  Get Relief!
                </Link>
              </div>
            </div>
            <LeadForm source="homepage-hero" />
          </div>
          <p className="text-center text-lg font-semibold text-primary mt-12">
            Received a Foreclosure Notice? Time is Critical. We Can Help Stop the Process Today.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">How We Help You Avoid Foreclosure</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                n: "1",
                title: "Contact Us",
                text: "Call us or fill out the form. Tell us about your property and situation. No pressure, no obligation.",
              },
              {
                n: "2",
                title: "Get Your Solutions",
                text: "We'll evaluate your property and timeline, then present you with up to 3 different solutions within 24 hours.",
              },
              {
                n: "3",
                title: "Close on Your Timeline",
                text: "Choose your closing date - as fast as 7 days or up to 60 days. Walk away with cash, foreclosure stopped.",
              },
            ].map((s) => (
              <div key={s.n} className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {s.n}
                </div>
                <h3 className="heading-md mb-3">{s.title}</h3>
                <p className="text-gray-700">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/how-it-works" className="btn-secondary">
              Learn More About Our Process
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-4">Three Solutions to Fit Your Needs</h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            We understand every situation is unique. That&apos;s why we offer three different
            solutions based on your timeline and financial goals.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Cash Offer",
                tag: "Fastest Timeline • Lower Net",
                items: ["Close in 7-14 days", "Get cash immediately", "No fees or commissions", "Sell AS-IS, no repairs", "Stop foreclosure fast"],
                best: "Homeowners who need to sell immediately and want the fastest, simplest solution.",
              },
              {
                title: "Creative Finance",
                tag: "Moderate Timeline • Higher Net",
                items: ["Subject-To or Seller Finance", "Higher offer than cash", "Close in 14-30 days", "No fees or commissions", "Flexible terms available"],
                best: "Homeowners who want maximum value and have a bit more time to close.",
              },
              {
                title: "As Is Listing",
                tag: "Longest Timeline • Highest Net",
                items: ["List on open market", "Maximum potential value", "30-90 days to close", "Sell AS-IS, no repairs", "We handle all showings"],
                best: "Homeowners who have time and want to maximize their sale price on the retail market.",
              },
            ].map((c) => (
              <div key={c.title} className="card border-t-4 border-primary">
                <h3 className="heading-md mb-1">{c.title}</h3>
                <p className="text-primary font-semibold mb-4">{c.tag}</p>
                <ul className="space-y-2 mb-4">
                  {c.items.map((i) => (
                    <li key={i} className="text-gray-700">✓ {i}</li>
                  ))}
                </ul>
                <p className="text-gray-600">
                  <span className="font-bold">Best for:</span> {c.best}
                </p>
              </div>
            ))}
          </div>
          <p className="text-center text-lg text-gray-700 mt-10">
            Not sure which solution is right for you? We&apos;ll analyze your situation and
            recommend the best option.{" "}
            <a href={PHONE_HREF} className="text-primary font-bold">
              Call for Free Consultation: {PHONE_DISPLAY}
            </a>
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">Why Choose Stop Foreclosures PA?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Foreclosure Specialists", text: "We exclusively work with homeowners facing foreclosure. We understand PA foreclosure law and timelines, ensuring you get the help you need fast." },
              { title: "Licensed & Trusted", text: "Licensed real estate professionals with A+ BBB rating. We've helped over 275 PA families avoid foreclosure since 2010." },
              { title: "Fast Closings", text: "Need to close before the sheriff sale? We can close in as little as 7 days and work around your foreclosure timeline." },
              { title: "Buy AS-IS", text: "No need to make repairs, clean, or stage your home. We buy houses in ANY condition - from perfect to distressed." },
              { title: "No Fees or Commissions", text: "No realtor fees, no closing costs, no hidden charges. The offer we make is what you walk away with." },
              { title: "All 67 PA Counties", text: "We buy houses throughout Pennsylvania, from Philadelphia to Erie. Local expertise in every market." },
            ].map((f) => (
              <div key={f.title} className="card">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-gray-700">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-4">We Buy Houses Throughout Pennsylvania</h2>
          <p className="text-xl text-gray-600 text-center mb-10 max-w-3xl mx-auto">
            Serving homeowners facing foreclosure in all 67 counties. Click your county to learn
            about local foreclosure procedures and get a cash offer.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {counties.slice(0, 10).map((c) => (
              <Link
                key={c.slug}
                href={`/county/${c.slug}`}
                className="card text-center font-semibold text-gray-800 hover:text-primary transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/locations" className="text-primary font-bold text-lg hover:underline">
              View All Service Areas &amp; Townships →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-secondary section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg mb-4" style={{ color: "white" }}>
                Ready to Stop Your Foreclosure?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Don&apos;t wait until it&apos;s too late. Get your custom solution today and stop
                the foreclosure process. Multiple options available - no fees, no obligations, no
                pressure.
              </p>
              <ul className="space-y-3 mb-8 text-lg text-gray-200">
                {["Up to 3 solutions within 24 hours", "Close before sheriff sale", "275+ families helped since 2010"].map((b) => (
                  <li key={b} className="flex items-center space-x-3">
                    <svg className="w-6 h-6 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <a href={PHONE_HREF} className="btn-primary text-xl">
                Call Now: {PHONE_DISPLAY}
              </a>
            </div>
            <LeadForm source="homepage-bottom" />
          </div>
        </div>
      </section>

      <FaqSection faqs={homeFaqs} title="Common Questions About Stopping Foreclosure in PA" />

      <section className="section-padding bg-white">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h2 className="heading-lg mb-4">Not Ready to Sell? That&apos;s Okay.</h2>
          <p className="text-xl text-gray-700 mb-8">
            We provide free educational resources about Pennsylvania foreclosure laws, government
            assistance programs, and all your options. Knowledge is power.
          </p>
          <Link href="/resources" className="btn-secondary text-lg">
            Explore Free Foreclosure Resources
          </Link>
        </div>
      </section>
    </>
  );
}
