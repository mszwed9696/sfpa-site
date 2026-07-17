import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import LeadForm from "@/components/LeadForm";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Get Your Free Offer: 3 Relief Options in 24 Hours",
  description:
    "Tell us about your Pennsylvania property and get up to 3 no-obligation relief options within 24 hours — cash offer, creative finance, or as-is listing. No fees, ever.",
  alternates: { canonical: "/get-offer" },
};

export default function GetOfferPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Get Your Offer" }]} />
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h1 className="heading-xl mb-6">Get Your Free, No-Obligation Relief Options</h1>
              <p className="text-xl text-gray-700 mb-6">
                Fill out the form and we&apos;ll present up to 3 solutions within 24 hours — a fast
                cash offer, a creative finance option, and an as-is listing estimate. You choose
                what fits, or walk away. No fees, no pressure, ever.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Up to 3 written options within 24 hours",
                  "Close in as little as 7 days — before your sheriff sale",
                  "Sell AS-IS: no repairs, cleaning, or showings",
                  "No fees, no commissions, no obligation",
                  "100% confidential",
                ].map((item) => (
                  <li key={item} className="flex items-center space-x-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-lg text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-lg text-gray-700 mb-4">Prefer to talk to a real person right now?</p>
              <a href={PHONE_HREF} className="btn-primary text-xl">
                Call Now: {PHONE_DISPLAY}
              </a>
              <p className="text-gray-500 mt-3">Available 24/7 — foreclosure timelines don&apos;t wait, and neither do we.</p>
            </div>
            <LeadForm source="get-offer" />
          </div>
        </div>
      </section>
    </>
  );
}
