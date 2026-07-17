import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import { counties } from "@/lib/counties";
import { cities } from "@/lib/cities";
import { neighborhoods } from "@/lib/neighborhoods";

export const metadata = {
  title: "Service Areas: We Buy Houses Across Pennsylvania",
  description:
    "Licensed cash home buyers serving all 67 Pennsylvania counties. Find your county, city, or Philadelphia neighborhood for local foreclosure help and a cash offer in 24 hours.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Service Areas" }]} />
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom text-center max-w-4xl mx-auto">
          <h1 className="heading-xl mb-6">We Buy Houses Throughout Pennsylvania</h1>
          <p className="text-xl text-gray-700">
            Licensed cash home buyers serving all 67 PA counties. Whether you&apos;re facing
            foreclosure in Philadelphia, Pittsburgh, or anywhere in between, we can help with a
            fair cash offer in 24 hours.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-4">Pennsylvania Counties</h2>
          <p className="text-xl text-gray-600 text-center mb-10">
            Click on your county to learn about local foreclosure procedures and get a cash offer.
          </p>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {counties.map((c) => (
              <Link key={c.slug} href={`/county/${c.slug}`} className="card hover:shadow-xl transition-shadow">
                <h3 className="text-lg font-bold text-gray-800 mb-1">{c.name}</h3>
                <p className="text-gray-600 text-sm">Population: {c.population}</p>
                <p className="text-gray-600 text-sm mb-2">Median Price: {c.medianPrice}</p>
                <span className="text-primary font-semibold text-sm">View {c.name} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-10">Cities &amp; Townships We Serve</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {cities.map((c) => (
              <Link key={c.slug} href={`/city/${c.slug}`} className="card text-center hover:shadow-xl transition-shadow">
                <p className="font-bold text-gray-800">{c.name}</p>
                <p className="text-gray-500 text-sm">{c.county}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-4">Philadelphia Neighborhoods</h2>
          <p className="text-xl text-gray-600 text-center mb-10 max-w-3xl mx-auto">
            Facing foreclosure in Philadelphia? We buy rowhomes, twins, and multi-family properties
            in every neighborhood. Find yours for local foreclosure information.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {neighborhoods.map((n) => (
              <Link
                key={n.slug}
                href={`/philadelphia/${n.slug}`}
                className="bg-gray-50 rounded-lg px-4 py-3 text-center font-semibold text-gray-800 hover:text-primary hover:bg-gray-100 transition-colors"
              >
                {n.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">Regional Expertise</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { region: "Southeastern PA", text: "Serving Philadelphia, Montgomery, Bucks, Delaware, Chester, and Berks counties. Deep expertise in rowhome, suburban, and township markets.", areas: ["Philadelphia", "Norristown", "Upper Darby", "Levittown"] },
              { region: "Western PA", text: "Covering Allegheny, Westmoreland, and surrounding counties. Experience with Pittsburgh city neighborhoods and mill-town markets.", areas: ["Pittsburgh", "McKeesport", "Penn Hills", "Greensburg"] },
              { region: "Central & Northeastern PA", text: "Serving Lancaster, York, Dauphin, Lehigh, Northampton, Luzerne, and Lackawanna counties. Local knowledge from the Lehigh Valley to the Wyoming Valley.", areas: ["Allentown", "Harrisburg", "Lancaster", "Scranton"] },
            ].map((r) => (
              <div key={r.region} className="card">
                <h3 className="heading-md mb-3">{r.region}</h3>
                <p className="text-gray-700 mb-4">{r.text}</p>
                <ul className="space-y-1 text-gray-600">
                  {r.areas.map((a) => (
                    <li key={a}>• {a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary text-center">
        <div className="container-custom max-w-3xl mx-auto">
          <h2 className="heading-lg mb-4" style={{ color: "white" }}>
            Find Your County or City Above
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Click on your location to get local foreclosure information and a cash offer for your
            home. Or call us now for immediate assistance.
          </p>
          <a href={PHONE_HREF} className="btn-primary text-xl">
            Call Now: {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </>
  );
}
