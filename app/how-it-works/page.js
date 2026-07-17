import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import CtaSection from "@/components/CtaSection";
import FaqSection from "@/components/FaqSection";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "How It Works: Sell Fast & Stop Foreclosure in PA",
  description:
    "Our simple 3-step process: contact us, get up to 3 relief options in 24 hours, close on your timeline. Compare cash sale vs. traditional sale and see which fits.",
  alternates: { canonical: "/how-it-works" },
};

const faqs = [
  { q: "How do you determine your cash offer?", a: "We analyze recent sales in your area, current market conditions, your home's condition, and repair needs. We provide a fair offer based on what we can realistically sell the property for after any necessary improvements." },
  { q: "What if I owe more than my house is worth?", a: "We work with underwater properties all the time. We can negotiate with your lender for a short sale, potentially allowing you to sell even if you owe more than the home's value. This helps you avoid foreclosure and the devastating impact on your credit." },
  { q: "How quickly can you close?", a: "We can close in as little as 7 days if you're in a rush to stop foreclosure. Or we can wait up to 60 days if you need more time. You choose the timeline that works best for your situation." },
  { q: "Do I have to pay any fees?", a: "No. We cover all closing costs. There are no realtor commissions, no repair costs, no cleaning fees. The cash offer we make is exactly what you'll receive at closing." },
  { q: "What condition does my house need to be in?", a: "ANY condition. We buy houses that need major repairs, have fire or water damage, code violations, or are in perfect condition. You don't need to fix, clean, or improve anything before selling to us." },
  { q: "Is this a scam? How do I know you're legitimate?", a: "We're licensed real estate professionals in Pennsylvania with an A+ BBB rating. We've helped over 275 families avoid foreclosure since 2010. All closings happen through a licensed title company or attorney, ensuring a safe, legal transaction." },
];

export default function HowItWorksPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "How It Works" }]} />
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom text-center max-w-4xl mx-auto">
          <h1 className="heading-xl mb-6">How to Get Relief from Foreclosure in PA</h1>
          <p className="text-xl text-gray-700 mb-8">
            Our simple 3-step process helps you avoid foreclosure with a solution tailored to your
            timeline and goals. Choose from Cash Offers, Creative Finance, or As-Is Listings.
          </p>
          <a href={PHONE_HREF} className="btn-primary text-xl">
            Call Now: {PHONE_DISPLAY}
          </a>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom space-y-16">
          <h2 className="heading-lg text-center">Our Simple 3-Step Process</h2>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold">1</div>
                <h3 className="heading-md">Contact Us</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Call us at{" "}
                <a href={PHONE_HREF} className="text-primary font-bold">{PHONE_DISPLAY}</a> or fill
                out our simple form. Tell us about your property and situation.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• No pressure or obligation to sell</li>
                <li>• Free consultation about your options</li>
                <li>• Quick 5-minute phone call or form</li>
                <li>• All information kept 100% confidential</li>
              </ul>
            </div>
            <div className="card bg-gray-50">
              <h4 className="font-bold text-gray-800 mb-3">What We&apos;ll Ask:</h4>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Property address and basic details</li>
                <li>✓ Condition of the property</li>
                <li>✓ Your timeline and situation</li>
                <li>✓ Any liens or mortgage balance</li>
                <li>✓ When you need to close</li>
              </ul>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="card bg-gray-50 order-2 lg:order-1">
              <h4 className="font-bold text-gray-800 mb-3">Your Relief Options Include:</h4>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Cash Offer - fastest timeline</li>
                <li>✓ Creative Finance - higher net proceeds</li>
                <li>✓ As-Is Listing - maximum value</li>
                <li>✓ No obligation to choose any option</li>
                <li>✓ We recommend the best fit for you</li>
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold">2</div>
                <h3 className="heading-md">Get Your Relief Options</h3>
              </div>
              <p className="text-gray-700 mb-4">
                We&apos;ll evaluate your property, timeline, and goals, then present up to 3
                different solutions within 24 hours.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• Multiple solutions in 24 hours or less</li>
                <li>• Based on your timeline and goals</li>
                <li>• No pressure to choose any option</li>
                <li>• We help you pick the best solution</li>
              </ul>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold">3</div>
                <h3 className="heading-md">Close on Your Timeline</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Choose your closing date and walk away with cash. It&apos;s that simple.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• Close in as little as 7 days</li>
                <li>• Or take up to 60 days if you need time</li>
                <li>• We handle all the paperwork</li>
                <li>• Walk away with cash in hand</li>
              </ul>
            </div>
            <div className="card bg-gray-50">
              <h4 className="font-bold text-gray-800 mb-3">At Closing You Get:</h4>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Full cash payment</li>
                <li>✓ Foreclosure stopped</li>
                <li>✓ Fresh start for your future</li>
                <li>✓ No more mortgage payments</li>
                <li>✓ Peace of mind</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">Compare: Traditional Sale vs. Cash Sale</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card border-t-4 border-gray-400">
              <h3 className="heading-md mb-4">Traditional Sale with Realtor</h3>
              <ul className="space-y-4 text-gray-700">
                <li>✗ <span className="font-bold">3-6 months average</span> — time to close</li>
                <li>✗ <span className="font-bold">6% commission</span> — plus closing costs</li>
                <li>✗ <span className="font-bold">Repairs required</span> — thousands in costs</li>
                <li>✗ <span className="font-bold">Showings &amp; open houses</span> — constant disruption</li>
                <li>✗ <span className="font-bold">Deal can fall through</span> — buyer financing issues</li>
              </ul>
            </div>
            <div className="card border-t-4 border-primary">
              <h3 className="heading-md mb-4">Cash Sale with Stop Foreclosures PA</h3>
              <ul className="space-y-4 text-gray-700">
                <li>✓ <span className="font-bold">7-14 days average</span> — fast closing</li>
                <li>✓ <span className="font-bold">Zero fees</span> — no commissions or costs</li>
                <li>✓ <span className="font-bold">No repairs needed</span> — sell AS-IS</li>
                <li>✓ <span className="font-bold">No showings</span> — quick property visit only</li>
                <li>✓ <span className="font-bold">Guaranteed closing</span> — cash in hand</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} title="Common Questions" />

      <CtaSection
        title="Ready to Get Started?"
        text="Contact us today for a free, no-obligation consultation. We'll present up to 3 different relief options tailored to your timeline and goals."
        bullets={["Free consultation in 5 minutes", "Up to 3 relief options within 24 hours", "No obligation to accept"]}
        source="how-it-works"
      />
    </>
  );
}
