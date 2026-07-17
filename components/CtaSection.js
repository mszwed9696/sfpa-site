import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import LeadForm from "@/components/LeadForm";

export default function CtaSection({
  title = "Ready to Stop Your Foreclosure?",
  text = "Don't wait until it's too late. Get your custom solution today and stop the foreclosure process. Multiple options available - no fees, no obligations, no pressure.",
  bullets = ["Up to 3 solutions within 24 hours", "Close before sheriff sale", "275+ families helped since 2010"],
  source = "",
}) {
  return (
    <section className="bg-secondary section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="heading-lg text-white mb-4" style={{ color: "white" }}>
              {title}
            </h2>
            <p className="text-xl text-gray-300 mb-8">{text}</p>
            <ul className="space-y-3 mb-8">
              {bullets.map((b) => (
                <li key={b} className="flex items-center space-x-3 text-lg text-gray-200">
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
          <LeadForm source={source} />
        </div>
      </div>
    </section>
  );
}
