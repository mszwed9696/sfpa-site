import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="section-padding bg-gray-50 text-center">
      <div className="container-custom max-w-2xl mx-auto">
        <h1 className="heading-xl mb-4">Page Not Found</h1>
        <p className="text-xl text-gray-700 mb-8">
          The page you&apos;re looking for doesn&apos;t exist — but help does. If you&apos;re
          facing foreclosure in Pennsylvania, we can lay out your options within 24 hours.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-secondary">Back to Home</Link>
          <a href={PHONE_HREF} className="btn-primary">Call {PHONE_DISPLAY}</a>
        </div>
      </div>
    </section>
  );
}
