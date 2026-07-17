import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const quickLinks = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/locations", label: "Service Areas" },
  { href: "/resources", label: "Foreclosure Resources" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const footerCounties = [
  { href: "/county/philadelphia-county", label: "Philadelphia County" },
  { href: "/county/allegheny-county", label: "Allegheny County" },
  { href: "/county/montgomery-county", label: "Montgomery County" },
  { href: "/county/bucks-county", label: "Bucks County" },
  { href: "/county/delaware-county", label: "Delaware County" },
  { href: "/county/chester-county", label: "Chester County" },
  { href: "/county/lancaster-county", label: "Lancaster County" },
  { href: "/county/york-county", label: "York County" },
];

const footerCities = [
  { href: "/city/philadelphia", label: "Philadelphia" },
  { href: "/city/pittsburgh", label: "Pittsburgh" },
  { href: "/city/norristown", label: "Norristown" },
  { href: "/city/king-of-prussia", label: "King of Prussia" },
  { href: "/city/allentown", label: "Allentown" },
  { href: "/city/bensalem", label: "Bensalem" },
  { href: "/city/upper-darby", label: "Upper Darby" },
  { href: "/city/levittown", label: "Levittown" },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="container-custom mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <p className="font-bold text-xl mb-3">Stop Foreclosures PA</p>
            <p className="text-gray-300 mb-4">
              Licensed PA cash home buyers helping families avoid foreclosure since 2010.
            </p>
            <a href={PHONE_HREF} className="text-white font-bold text-lg hover:text-red-300">
              Call 24/7: {PHONE_DISPLAY}
            </a>
            <p className="text-gray-400 mt-2 text-sm">Licensed &amp; Insured in PA</p>
          </div>
          <div>
            <p className="font-bold mb-3">Quick Links</p>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-300 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold mb-3">Counties We Serve</p>
            <ul className="space-y-2">
              {footerCounties.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-300 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold mb-3">Popular Areas</p>
            <ul className="space-y-2">
              {footerCities.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-300 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between text-gray-400 text-sm gap-2">
          <p>© {new Date().getFullYear()} Stop Foreclosures PA. All rights reserved.</p>
          <p className="space-x-4">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            <a href="/sitemap.xml" className="hover:text-white">Sitemap</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
