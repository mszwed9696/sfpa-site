import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import LeadForm from "@/components/LeadForm";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Contact Us: Free 24/7 Foreclosure Help in PA",
  description:
    "Reach Stop Foreclosures PA 24/7. Call (215) 392-8767 or send the form for a free, confidential consultation about stopping your Pennsylvania foreclosure.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact" }]} />
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h1 className="heading-xl mb-6">Contact Stop Foreclosures PA</h1>
              <p className="text-xl text-gray-700 mb-8">
                Whether you&apos;re exploring options or your sheriff sale is weeks away, we answer
                our phones and respond fast. Every conversation is free, confidential, and
                pressure-free.
              </p>
              <div className="space-y-6">
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-800 mb-1">Call or Text — 24/7</h2>
                  <a href={PHONE_HREF} className="text-primary font-bold text-2xl">
                    {PHONE_DISPLAY}
                  </a>
                  <p className="text-gray-600 mt-1">
                    Foreclosure deadlines don&apos;t keep business hours. Neither do we.
                  </p>
                </div>
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-800 mb-1">Service Area</h2>
                  <p className="text-gray-700">
                    All 67 Pennsylvania counties — Philadelphia, Pittsburgh, the Lehigh Valley,
                    Central PA, and everywhere in between.
                  </p>
                </div>
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-800 mb-1">What Happens When You Reach Out</h2>
                  <ul className="text-gray-700 space-y-1 mt-2">
                    <li>1. A 5-minute conversation about your property and timeline</li>
                    <li>2. Up to 3 written relief options within 24 hours</li>
                    <li>3. You decide — sell, wait, or pursue another path. No pressure.</li>
                  </ul>
                </div>
              </div>
            </div>
            <LeadForm source="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
