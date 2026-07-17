import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaSection from "@/components/CtaSection";
import { guides } from "@/lib/guides";

export const metadata = {
  title: "PA Foreclosure Resources: Free Guides & Help",
  description:
    "Free Pennsylvania foreclosure guides: the PA timeline, Act 91 notices, HEMAP, sheriff sales, deed in lieu, your rights, and every assistance program. Knowledge is power.",
  alternates: { canonical: "/resources" },
};

const assistance = [
  { name: "Homeowners' Emergency Mortgage Assistance Program (HEMAP)", text: "Pennsylvania's permanent state program — a repayable loan that brings your mortgage current if your hardship is temporary. Triggered by the Act 91 notice.", contact: "phfa.org • 1-800-342-2397" },
  { name: "HUD-Approved Housing Counseling in PA", text: "Free foreclosure prevention counseling from HUD-certified counselors. They can help you understand your options and negotiate with your lender.", contact: "1-800-569-4287 • hud.gov/findacounselor" },
  { name: "Philadelphia Foreclosure Diversion Program", text: "Court-supervised conciliation required before most owner-occupied Philadelphia foreclosures can proceed. Free counselors via the Save Your Home Philly Hotline.", contact: "215-334-4663" },
  { name: "Pennsylvania Housing Finance Agency (PHFA)", text: "Counseling and assistance programs for homeowners struggling with mortgage payments, including HEMAP and loan modification resources.", contact: "phfa.org • 1-855-827-3466" },
  { name: "Legal Aid Organizations in PA", text: "Free legal help for qualifying homeowners facing foreclosure. Attorneys can represent you in court and negotiate with lenders.", contact: "palegalaid.net" },
  { name: "PA Homeowner Assistance Fund (PAHAF)", text: "Pandemic-era grant program; verify current application status before ruling it out.", contact: "pahaf.org • 888-987-2423" },
];

export default function ResourcesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Resources" }]} />
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom text-center max-w-4xl mx-auto">
          <h1 className="heading-xl mb-6">Pennsylvania Foreclosure Resources</h1>
          <p className="text-xl text-gray-700">
            Free educational guides to help you understand the foreclosure process, know your
            rights, and explore all your options. Knowledge is power.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-4">Free Foreclosure Guides</h2>
          <p className="text-xl text-gray-600 text-center mb-10 max-w-3xl mx-auto">
            In-depth answers to the questions Pennsylvania homeowners ask most.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((g) => (
              <Link key={g.slug} href={`/resources/${g.slug}`} className="card hover:shadow-xl transition-shadow flex flex-col">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{g.title}</h3>
                <p className="text-gray-600 text-sm flex-grow">{g.metaDescription}</p>
                <span className="text-primary font-semibold text-sm mt-3">Read the guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-10">Government &amp; Free Assistance Programs</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {assistance.map((a) => (
              <div key={a.name} className="card">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{a.name}</h3>
                <p className="text-gray-700 mb-2">{a.text}</p>
                <p className="text-primary font-semibold text-sm">{a.contact}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-lg text-gray-700 mt-10 max-w-3xl mx-auto">
            The earlier you act, the more options you have. We can help at ANY stage of the
            foreclosure process, even days before the sheriff sale.{" "}
            <a href={PHONE_HREF} className="text-primary font-bold">Call Now: {PHONE_DISPLAY}</a>
          </p>
        </div>
      </section>

      <CtaSection
        title="Still Have Questions? We're Here to Help."
        text="Whether you're exploring your options or ready to sell, we provide honest answers and fair solutions. No pressure, no obligation."
        bullets={["Free consultation about your situation", "Fair cash offer in 24 hours", "Close before your sheriff sale date"]}
        source="resources"
      />
    </>
  );
}
