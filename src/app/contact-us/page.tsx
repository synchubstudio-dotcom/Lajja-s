"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageSquare, ExternalLink } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/constants";
import { SocialLinks } from "@/components/ui/SocialLinks";

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "Vadodara",
    subject: "General Inquiry",
    message: "",
  });
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const phoneNumber = SITE_CONFIG.contact.whatsapp.replace(/\D/g, "");
    const message = [
      "Hi Lajja's Foods, I have an inquiry.",
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email || "Not provided"}`,
      `City: ${formData.city}`,
      `Subject: ${formData.subject}`,
      "",
      "Message:",
      formData.message,
    ].join("\n");

    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="py-8 sm:py-12 bg-warm-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs items={[{ name: "Contact Us", url: "/contact-us/" }]} />

        {/* Header */}
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta-700 bg-terracotta-100 px-3 py-1 rounded-full">
            Vadodara Kitchen & Customer Care
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-terracotta-600">
            Get in Touch with Lajja’s Foods
          </h1>
          <p className="text-terracotta-800 text-sm sm:text-base leading-relaxed">
            Have questions about customized thepla travel packs, corporate hampers, wedding favors, or local Gujarat delivery schedules? We are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Information Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <h2 className="text-xl font-bold font-serif text-terracotta-600">
                Central Kitchen & Office
              </h2>

              <div className="space-y-4 text-xs sm:text-sm text-stone-700">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-kesari-100 text-kesari-800 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-bold text-stone-800">Google Address Link:</span>
                    <a
                      href={SITE_CONFIG.contact.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-terracotta-700 font-semibold hover:underline block mt-0.5 break-all"
                    >
                      {SITE_CONFIG.contact.googleMapsUrl}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-kesari-100 text-kesari-800 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-bold text-stone-800">Phone & WhatsApp:</span>
                    <a
                      href={`tel:${SITE_CONFIG.contact.phone}`}
                      className="text-terracotta-700 font-semibold hover:underline block mt-0.5"
                    >
                      {SITE_CONFIG.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-kesari-100 text-kesari-800 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-bold text-stone-800">Email Support:</span>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="text-terracotta-700 font-semibold hover:underline block mt-0.5"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-kesari-100 text-kesari-800 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-bold text-stone-800">Operating Hours:</span>
                    <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 border border-emerald-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {SITE_CONFIG.contact.openingHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Follow &amp; Connect
                </span>
                <SocialLinks variant="footer" />
              </div>
            </div>

            {/* Embedded Map Card */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold font-serif text-[#1f5a3d]">
                  Give Us a Visit!
                </h3>
                <a
                  href={SITE_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1f5a3d] hover:underline"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="relative w-full h-52 rounded-2xl overflow-hidden border border-stone-200 bg-stone-100">
                <iframe
                  title="Lajja's Foods Manjalpur Vadodara Map"
                  src={SITE_CONFIG.contact.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Travel Flight Hamper Quick Note */}
            <div className="bg-warm-50 rounded-3xl p-6 border border-terracotta-200/70 space-y-2">
              <h3 className="text-sm font-bold font-serif text-terracotta-900">
                Planning an Overseas Trip or Flight Departure?
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                We prepare fresh travel packs 3-4 hours prior to flight departure. Mention your flight date in your order notes or WhatsApp us directly.
              </p>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xs space-y-6">
              <div>
                <h2 className="text-2xl font-bold font-serif text-terracotta-600">
                  Send Us a Message
                </h2>
                <p className="text-xs sm:text-sm text-kesari-700 mt-1">
                  Fill in the details below to continue to WhatsApp and send your inquiry directly to our team.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Anand Patel"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. anand@example.com"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        City / Location
                      </label>
                      <select
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 font-medium"
                      >
                        <option value="Vadodara">Vadodara</option>
                        <option value="Ahmedabad">Ahmedabad</option>
                        <option value="Surat">Surat</option>
                        <option value="Rajkot">Rajkot</option>
                        <option value="Anand">Anand & Vidyanagar</option>
                        <option value="Bharuch">Bharuch & Ankleshwar</option>
                        <option value="Other India / Abroad">Other India / International Travel</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Inquiry Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 font-medium"
                    >
                      <option value="General Inquiry">General Order Inquiry</option>
                      <option value="International Travel Pack Order">International Travel Pack Order</option>
                      <option value="Bulk Wedding / Corporate Gifting">Bulk Wedding / Corporate Gifting</option>
                      <option value="Custom Jain Friendly Requirement">Custom Jain Friendly Requirement</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Your Message / Order Details *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about the quantity, delivery date, or any specific dietary requirements..."
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-terracotta-700 hover:bg-terracotta-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Continue to WhatsApp</span>
                  </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
