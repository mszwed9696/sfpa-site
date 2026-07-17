import Breadcrumbs from "@/components/Breadcrumbs";
import { PHONE_DISPLAY } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "How Stop Foreclosures PA collects, uses, and protects your personal information, including SMS/text messaging privacy and your rights.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Privacy Policy" }]} />
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl mx-auto prose-custom">
          <h1 className="heading-xl mb-2">Privacy Policy</h1>
          <p className="text-gray-500">Last Updated: July 17, 2026</p>

          <h2>1. Introduction</h2>
          <p>Stop Foreclosures PA (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or communicate with us via phone, text message (SMS), or other channels.</p>

          <h2>2. Information We Collect</h2>
          <h3>2.1 Information You Provide to Us</h3>
          <ul>
            <li>Contact Information: name, email address, phone number, mailing address</li>
            <li>Property Information: property address, condition, ownership details, mortgage information</li>
            <li>Financial Information: information about your financial situation relevant to a property sale</li>
            <li>Communications: content of messages, emails, calls, and SMS communications with us</li>
          </ul>
          <h3>2.2 Information Automatically Collected</h3>
          <ul>
            <li>Device information (IP address, browser type, operating system)</li>
            <li>Usage data (pages visited, time spent, links clicked)</li>
            <li>Cookies and similar tracking technologies</li>
            <li>General geographic location based on IP address</li>
          </ul>

          <h2>3. SMS/Text Messaging Privacy &amp; A2P Compliance</h2>
          <p>When you provide your phone number and opt in to receive text messages from us, you consent to receive SMS messages including property offer updates, appointment reminders and confirmations, service-related communications, and marketing messages (only with your explicit consent).</p>
          <ul>
            <li>Opt-Out: reply STOP to any message at any time</li>
            <li>Help: reply HELP or contact us at {PHONE_DISPLAY}</li>
            <li>Message frequency varies based on your interaction with us</li>
            <li>Message and data rates may apply; we do not charge for our messages, but your carrier may</li>
          </ul>
          <p>Your phone number and SMS data will not be shared with third parties for their marketing purposes. We use industry-standard security measures to protect your mobile number and message content.</p>

          <h2>4. How We Use Your Information</h2>
          <ul>
            <li>Evaluate your property and provide offers</li>
            <li>Communicate with you about our services via phone, email, or SMS</li>
            <li>Process and complete property transactions</li>
            <li>Send updates, offers, and marketing communications (with your consent)</li>
            <li>Improve our website and services</li>
            <li>Comply with legal obligations and prevent fraud</li>
          </ul>

          <h2>5. How We Share Your Information</h2>
          <p>We may share information with service providers that help us operate our business (SMS providers, CRM systems, analytics), when required by law or to protect our rights, in connection with a merger, sale, or acquisition, or with your consent. We do NOT sell your personal information to third parties.</p>

          <h2>6. Cookies and Tracking Technologies</h2>
          <p>We use cookies and similar technologies to enhance your experience, analyze usage, and deliver personalized content. You can control cookies through your browser settings, though disabling them may limit website functionality.</p>

          <h2>7. Your Privacy Rights</h2>
          <p>Depending on your location, you may have the right to access, correct, or delete your personal information, opt out of marketing communications, request data portability, or restrict processing. To exercise any of these rights, contact us at privacy@stopforeclosurepa.com or {PHONE_DISPLAY}.</p>

          <h2>8. California Privacy Rights (CCPA)</h2>
          <p>California residents have additional rights under the California Consumer Privacy Act, including the right to know what personal information is collected, the right to delete personal information, and the right to opt out of the sale of personal information.</p>

          <h2>9. Data Security</h2>
          <p>We implement appropriate technical and organizational security measures to protect your personal information. However, no internet transmission is completely secure, and we cannot guarantee absolute security.</p>

          <h2>10. Data Retention</h2>
          <p>We retain personal information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law.</p>

          <h2>11. Children&apos;s Privacy</h2>
          <p>Our services are not directed to individuals under 18, and we do not knowingly collect personal information from children under 18.</p>

          <h2>12. Third-Party Links</h2>
          <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of external sites and encourage you to review their policies.</p>

          <h2>13. Changes to This Privacy Policy</h2>
          <p>We may update this Privacy Policy from time to time and will post material changes on this page with an updated &quot;Last Updated&quot; date.</p>

          <h2>14. Contact Us</h2>
          <p>Stop Foreclosures PA<br />Email: privacy@stopforeclosurepa.com<br />Phone: {PHONE_DISPLAY}<br />Address: Pennsylvania, United States</p>

          <h2>15. SMS Compliance Statement</h2>
          <p>By providing your phone number, you agree to receive text messages from Stop Foreclosures PA. These may include property updates, appointment reminders, and promotional messages. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Your information will be handled in accordance with this Privacy Policy.</p>
        </div>
      </section>
    </>
  );
}
