"use client";

import { useState } from "react";
import { PHONE_DISPLAY } from "@/lib/site";

export default function LeadForm({ className = "", source = "" }) {
  const [form, setForm] = useState({
    address: "",
    phone: "",
    email: "",
    situation: "foreclosure",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/submit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source }),
      });
      if (res.ok) setDone(true);
      else alert(`There was an error submitting your form. Please call us at ${PHONE_DISPLAY}.`);
    } catch {
      alert(`There was an error submitting your form. Please call us at ${PHONE_DISPLAY}.`);
    } finally {
      setSubmitting(false);
    }
  };

  if (done)
    return (
      <div className={`bg-green-50 border-2 border-green-500 rounded-lg p-8 text-center ${className}`}>
        <svg className="w-16 h-16 text-green-500 mx-auto mb-4" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-2xl font-bold text-gray-800 mb-2">Thank You!</p>
        <p className="text-gray-700">
          We received your information and will contact you within 24 hours with your relief options.
          Need help sooner? Call us now at <span className="font-bold">{PHONE_DISPLAY}</span>.
        </p>
      </div>
    );

  return (
    <div className={`bg-white shadow-2xl rounded-lg p-8 ${className}`}>
      <h2 className="heading-md mb-2">Get Your Relief Options</h2>
      <p className="text-gray-600 mb-6">
        Fill out the form below for up to 3 no-obligation solutions within 24 hours.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-1" htmlFor="address">
            Property Address *
          </label>
          <input
            id="address"
            name="address"
            required
            value={form.address}
            onChange={handleChange}
            className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
            placeholder="123 Main St, Philadelphia, PA"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-semibold mb-1" htmlFor="phone">
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
            placeholder="(215) 555-0123"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-semibold mb-1" htmlFor="email">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-semibold mb-1" htmlFor="situation">
            Your Situation
          </label>
          <select
            id="situation"
            name="situation"
            value={form.situation}
            onChange={handleChange}
            className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-primary focus:outline-none bg-white"
          >
            <option value="foreclosure">Facing Foreclosure</option>
            <option value="behind">Behind on Payments</option>
            <option value="job-loss">Recent Job Loss</option>
            <option value="divorce">Divorce/Separation</option>
            <option value="inherited">Inherited Property</option>
            <option value="relocate">Need to Relocate</option>
            <option value="other">Other</option>
          </select>
        </div>
        <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
          {submitting ? "Submitting..." : "Get Relief Now!"}
        </button>
      </form>
      <p className="text-sm text-gray-500 mt-4 text-center">
        Your information is 100% confidential. No fees, no commissions, no obligations.
      </p>
    </div>
  );
}
