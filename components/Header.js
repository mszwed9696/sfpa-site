"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const navLinks = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/locations", label: "Service Areas" },
  { href: "/resources", label: "Resources" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About Us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container-custom mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link className="flex items-center space-x-2" href="/">
            <Image
              alt="Stop Foreclosures PA Logo"
              width={450}
              height={130}
              className="h-20 w-auto md:h-24"
              src="/images/logo.png"
              priority
            />
          </Link>
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                className="text-secondary hover:text-primary font-semibold transition-colors"
                href={l.href}
              >
                {l.label}
              </Link>
            ))}
            <a href={PHONE_HREF} className="text-primary hover:text-primary-dark font-bold text-lg">
              {PHONE_DISPLAY}
            </a>
            <Link className="btn-primary" href="/get-offer">
              Get Relief!
            </Link>
          </div>
          <button
            className="lg:hidden text-secondary p-2"
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
          >
            <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
        {open && (
          <div className="lg:hidden mt-4 pb-4 space-y-3">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                className="block text-secondary hover:text-primary font-semibold"
                href={l.href}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <a href={PHONE_HREF} className="block text-primary font-bold text-lg">
              Call: {PHONE_DISPLAY}
            </a>
            <Link className="btn-primary block text-center" href="/get-offer" onClick={() => setOpen(false)}>
              Get Relief!
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
