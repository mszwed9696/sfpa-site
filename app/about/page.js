import CtaSection from "@/components/CtaSection";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "About Us: Licensed PA Foreclosure Home Buyers",
  description:
    "Helping Pennsylvania families avoid foreclosure since 2010. Licensed, A+ BBB rated, 275+ families helped. Meet the team and see how we're different from other cash buyers.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About Us" }]} />
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom text-center max-w-4xl mx-auto">
          <h1 className="heading-xl mb-6">Helping Pennsylvania Families Avoid Foreclosure Since 2010</h1>
          <p className="text-xl text-gray-700">
            We&apos;re not just cash buyers - we&apos;re your partners in finding solutions. Our
            mission is to help homeowners facing financial hardship sell quickly, fairly, and with
            dignity.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl mx-auto prose-custom">
          <h2 className="heading-lg mb-6">Our Story</h2>
          <p>
            Stop Foreclosures PA was founded in 2010 in response to the foreclosure crisis that
            devastated countless Pennsylvania families. Our founder witnessed firsthand how
            traditional real estate processes failed homeowners in financial distress - lengthy
            listing periods, expensive repairs, realtor commissions, and deals falling through at
            the last minute.
          </p>
          <p>
            We knew there had to be a better way. That&apos;s why we created a company dedicated
            exclusively to helping homeowners facing foreclosure. Unlike traditional buyers or
            investors focused solely on profit, we built our business on three core principles:{" "}
            <strong>speed, fairness, and compassion</strong>.
          </p>
          <p>
            Over the past 15 years, we&apos;ve helped more than 275 Pennsylvania families avoid
            foreclosure, protect their credit, and start fresh. From Philadelphia to Pittsburgh,
            we&apos;ve worked with homeowners in every imaginable situation - job loss, medical
            bills, divorce, inherited properties, and more.
          </p>
          <p>
            We&apos;re proud of our A+ rating with the Better Business Bureau and the countless
            testimonials from families we&apos;ve helped. But what we&apos;re most proud of is being
            there when people need us most - offering honest advice, fair offers, and quick
            closings that stop foreclosure and give families hope.
          </p>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Integrity", text: "We provide honest assessments and fair offers. No lowball tactics, no hidden fees, no surprises. Our reputation is built on transparency and trust." },
              { title: "Speed", text: "Time matters when facing foreclosure. We provide cash offers within 24 hours and can close in as little as 7 days to stop the sheriff sale." },
              { title: "Compassion", text: "We understand you're going through a difficult time. We treat every homeowner with respect, dignity, and understanding. You're not just a transaction to us." },
            ].map((v) => (
              <div key={v.title} className="card text-center">
                <h3 className="heading-md mb-3">{v.title}</h3>
                <p className="text-gray-700">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">Why Homeowners Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Licensed & Insured", text: "We're licensed real estate professionals in Pennsylvania, not unlicensed wholesalers. All transactions are handled through licensed title companies and attorneys, ensuring your protection." },
              { title: "Local Expertise", text: "We've worked throughout Pennsylvania's 67 counties. We understand local foreclosure procedures, court timelines, and market values. This expertise ensures you get the best possible outcome." },
              { title: "A+ BBB Rating", text: "Our A+ rating with the Better Business Bureau reflects our commitment to ethical business practices and customer satisfaction. Check our reviews and see what others say." },
              { title: "Proven Track Record", text: "Since 2010, we've successfully closed on over 275 properties, helping families avoid foreclosure and move forward with their lives. Our experience means smooth, stress-free transactions." },
              { title: "No Obligation", text: "Getting a cash offer from us doesn't obligate you to sell. We provide free consultations to help you understand all your options - even if selling to us isn't the right choice." },
              { title: "Real People, Real Help", text: "You'll work directly with our team, not a call center. We answer our phones, return calls promptly, and are available to answer questions throughout the process." },
            ].map((f) => (
              <div key={f.title} className="card">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-gray-700">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12" style={{ color: "white" }}>
            Stop Foreclosures PA By the Numbers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { n: "15+", label: "Years in Business", sub: "Helping PA families since 2010" },
              { n: "275+", label: "Families Helped", sub: "Foreclosures stopped and lives changed" },
              { n: "67", label: "Counties Served", sub: "Throughout all of Pennsylvania" },
              { n: "A+", label: "BBB Rating", sub: "Trusted and verified" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-5xl font-bold text-primary mb-2">{s.n}</p>
                <p className="text-xl font-bold">{s.label}</p>
                <p className="text-gray-300">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">How We&apos;re Different from Other Cash Buyers</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { title: "We Actually Close", text: "Many \"we buy houses\" companies are wholesalers who never intend to buy. They tie up your property and try to flip the contract. We close on every deal we commit to." },
              { title: "Licensed Professionals", text: "We're licensed real estate professionals, not amateur flippers. Our team includes real estate agents, attorneys, and title professionals." },
              { title: "Fair Market Offers", text: "We make competitive offers based on real market data. While we need to account for repair costs and profit, we don't lowball or take advantage of your situation." },
              { title: "Transparent Process", text: "We explain every step, every number, and every document. You'll never wonder what's happening or feel pressured into a decision you don't understand." },
              { title: "Foreclosure Experts", text: "We specialize exclusively in foreclosure situations. We understand PA foreclosure law, timelines, and how to work with lenders to stop the process." },
              { title: "Local Team", text: "We're based in Pennsylvania and serve only Pennsylvania. We're not a national franchise or out-of-state investors. We live and work in the communities we serve." },
            ].map((d) => (
              <div key={d.title} className="card">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{d.title}</h3>
                <p className="text-gray-700">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">What Homeowners Say About Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { quote: "They saved our home from foreclosure with just 3 weeks to spare before the sheriff sale. Professional, honest, and genuinely caring. We got a fair price and closed in 10 days.", who: "Maria R., Philadelphia County" },
              { quote: "After my husband passed, I couldn't afford the mortgage. These folks treated me with such kindness and respect during a horrible time. They explained everything and made it easy.", who: "Dorothy M., Delaware County" },
              { quote: "My house needed $40K in repairs and was about to go to auction. They bought it AS-IS, gave me a fair price considering the condition, and I walked away with enough to start fresh. Highly recommend.", who: "James T., Bucks County" },
            ].map((t) => (
              <div key={t.who} className="card">
                <p className="text-yellow-500 text-xl mb-3" aria-hidden="true">★★★★★</p>
                <p className="text-gray-700 italic mb-4">&quot;{t.quote}&quot;</p>
                <p className="font-bold text-gray-800">- {t.who}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Let's Talk About Your Situation"
        text="No pressure, no obligation. Just honest answers about your options and a fair cash offer if selling is right for you."
        bullets={["15+ years of experience", "A+ BBB rating", "275+ families helped"]}
        source="about"
      />
    </>
  );
}
