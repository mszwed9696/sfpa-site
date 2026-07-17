import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE_NAME, ORG_SCHEMA } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Stop Foreclosure in PA | Cash Offer in 24 Hours",
    template: "%s | Stop Foreclosures PA",
  },
  description:
    "Facing foreclosure in Pennsylvania? We buy houses fast for cash and help you avoid foreclosure. Licensed, trusted, serving all 67 PA counties. Free consultation.",
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/android-chrome-512x512.png`,
        width: 512,
        height: 512,
        alt: "Stop Foreclosures PA Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased text-gray-900">
        <JsonLd data={ORG_SCHEMA} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
