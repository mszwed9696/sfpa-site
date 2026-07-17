import Breadcrumbs from "@/components/Breadcrumbs";
import { PHONE_DISPLAY } from "@/lib/site";

export const metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Stop Foreclosures PA — the terms governing use of our website and services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Terms of Service" }]} />
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl mx-auto prose-custom">
          <h1 className="heading-xl mb-2">Terms of Service</h1>
          <p className="text-gray-500">Last Updated: July 17, 2026</p>

          <h2>1. Acceptance of Terms</h2>
          <p>By accessing or using the Stop Foreclosures PA website and services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our website or services.</p>

          <h2>2. Description of Services</h2>
          <p>Stop Foreclosures PA provides real estate services to Pennsylvania homeowners, including cash purchase offers, creative financing options, and as-is listing services. Submitting information through our website or contacting us does not create any obligation to sell your property, and no agreement exists until a written contract is signed by all parties.</p>

          <h2>3. Not Legal, Financial, or Tax Advice</h2>
          <p>Content on this website — including educational guides about Pennsylvania foreclosure law, timelines, and assistance programs — is provided for general informational purposes only and does not constitute legal, financial, or tax advice. Laws and programs change. You should consult a licensed attorney, HUD-approved housing counselor, or tax professional about your specific situation before making decisions.</p>

          <h2>4. Offers and Transactions</h2>
          <p>Any offer we present is subject to property evaluation, title review, and execution of a written purchase agreement. Estimated timelines (such as closing in 7 days) are typical but not guaranteed, as they depend on title status, lien payoffs, and third parties. All transactions are completed through licensed title companies or attorneys.</p>

          <h2>5. User Responsibilities</h2>
          <p>You agree to provide accurate information about yourself and your property, to use the website only for lawful purposes, and not to interfere with the operation or security of the site.</p>

          <h2>6. SMS and Communications Consent</h2>
          <p>By providing your phone number, you consent to receive calls and text messages from us regarding your inquiry. Reply STOP to opt out of texts at any time or HELP for assistance. Message and data rates may apply. See our Privacy Policy for details.</p>

          <h2>7. Intellectual Property</h2>
          <p>All content on this website — text, graphics, logos, and design — is the property of Stop Foreclosures PA or its licensors and is protected by applicable intellectual property laws. You may not reproduce or distribute site content without our written permission.</p>

          <h2>8. Disclaimers</h2>
          <p>The website and services are provided &quot;as is&quot; without warranties of any kind, express or implied. We do not warrant that the website will be uninterrupted or error-free, or that information on the site is complete or current at all times.</p>

          <h2>9. Limitation of Liability</h2>
          <p>To the fullest extent permitted by law, Stop Foreclosures PA shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the website or services.</p>

          <h2>10. Indemnification</h2>
          <p>You agree to indemnify and hold harmless Stop Foreclosures PA from claims arising out of your misuse of the website or violation of these terms.</p>

          <h2>11. Governing Law</h2>
          <p>These Terms are governed by the laws of the Commonwealth of Pennsylvania, without regard to conflict of law principles. Any disputes shall be resolved in the state or federal courts located in Pennsylvania.</p>

          <h2>12. Changes to These Terms</h2>
          <p>We may update these Terms from time to time. Continued use of the website after changes are posted constitutes acceptance of the revised Terms.</p>

          <h2>13. Contact</h2>
          <p>Questions about these Terms? Contact us:<br />Stop Foreclosures PA<br />Phone: {PHONE_DISPLAY}<br />Email: info@stopforeclosurepa.com</p>
        </div>
      </section>
    </>
  );
}
