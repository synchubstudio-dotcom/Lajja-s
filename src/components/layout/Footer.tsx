import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  ShieldCheck, 
  Truck, 
  Sparkles, 
  HeartHandshake,
  ExternalLink
} from "lucide-react";
import { SITE_CONFIG, FOOTER_SECTIONS } from "@/lib/constants";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  return (
    <footer className="bg-white-950 text-stone-300 pt-16 pb-12 border-t border-stone-800 w-full overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Value Proposition Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12  text-green-800">
          <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl border border-terracotta-800 text-terracotta-800 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold font-serif text-green-800">100% Traditional Recipe</h4>
              <p className="text-xs text-kesari-600 mt-0.5">Zero maida, cold-pressed oils & whole spices</p>
            </div>  
          </div>

          <div className="flex items-start gap-3">
           <div className="p-2.5 rounded-xl border border-terracotta-800 text-terracotta-800 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold font-serif text-green-800">Vacuum Stay-Fresh Seal</h4>
              <p className="text-xs text-kesari-600 mt-0.5">20-90 days shelf-life without preservatives</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
           <div className="p-2.5 rounded-xl border border-terracotta-800 text-terracotta-800 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold font-serif text-green-800">Fast Kitchen Dispatch</h4>
              <p className="text-xs text-kesari-600 mt-0.5">Same-day in Vadodara, express across Gujarat</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl border border-terracotta-800 text-terracotta-800 shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold font-serif text-green-800">Flight & Travel Ready</h4>
              <p className="text-xs text-kesari-600 mt-0.5">International customs & luggage compliant</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          {/* Brand Info & Story */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" aria-label={`${SITE_CONFIG.name} - Home`} className="inline-block">
              <Image
                src="/images/lajjas-logo.png"
                alt="Lajja's — Ghar Se Bana, Dil Tak Pahuche"
                width={408}
                height={320}
                className="h-20 sm:h-24 w-auto object-contain transition-transform duration-200 hover:scale-[1.02]"
              />
            </Link>
            <p className="text-sm text-green-800 leading-relaxed pr-6  hover:text-kesari-600 ">
              Handcrafted Gujarati foods prepared with ancestral reverence in Vadodara. Our Thepla, Khakhra, and Bharuchi roasted snacks bring the heartwarming taste of home to breakfast tables and travelers across the world.
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-green-800">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-kesari-600 shrink-0 mt-0.5" />
                <a
                  href={SITE_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-kesari-600 transition-colors underline break-all"
                >
                  {SITE_CONFIG.contact.googleMapsUrl}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-kesari-600 shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phone}`}
                  className="hover:text-kesari-600 transition-colors"
                >
                  Call / WhatsApp: {SITE_CONFIG.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-kesari-600 shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-kesari-600 transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-kesari-600 shrink-0" />
                <span className="font-semibold">{SITE_CONFIG.contact.openingHours}</span>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-green-800/80 mb-2">
                Connect With Us
              </p>
              <SocialLinks variant="footer" />
            </div>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider  text-green-800 hover:text-kesari-600  mb-4 border-b border-stone-800 pb-2">
              Snack Categories
            </h4>
            <ul className="space-y-2 text-sm">
              {FOOTER_SECTIONS.categories.map((cat) => (
                <li key={cat.href}>
                  <Link
                    href={cat.href}
                    className="text-green-800 hover:text-kesari-600 transition-colors block py-0.5"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Gujarat Locations */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-green-800 mb-4 border-b border-stone-800 pb-2  hover:text-kesari-600 ">
              Serving Gujarat
            </h4>
            <ul className="space-y-2 text-sm">
              {FOOTER_SECTIONS.locations.map((loc) => (
                <li key={loc.href}>
                  <Link
                    href={loc.href}
                    className="text-green-800 hover:text-kesari-600 transition-colors block py-0.5"
                  >
                    {loc.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick & Legal Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-green-800  hover:text-kesari-600  mb-4 border-b border-stone-800 pb-2">
              Explore & Legal
            </h4>
            <ul className="space-y-2 text-sm">
              {FOOTER_SECTIONS.quickLinks.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-green-800 hover:text-kesari-600 transition-colors block py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {FOOTER_SECTIONS.legal.map((legal) => (
                <li key={legal.href}>
                  <Link
                    href={legal.href}
                    className="text-green-800 hover:text-kesari-600 transition-colors block py-0.5"
                  >
                    {legal.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Give Us a Visit! Google Map Section */}
        <div className="py-8 border-t border-stone-200/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-green-800">
                Give Us a Visit!
              </h3>
              <p className="text-xs sm:text-sm text-green-800/80 mt-0.5">
                <a
                  href={SITE_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-kesari-600 underline break-all"
                >
                  {SITE_CONFIG.contact.googleMapsUrl}
                </a>{" "}
                · <span className="font-semibold">{SITE_CONFIG.contact.openingHours}</span>
              </p>
            </div>
            <a
              href={SITE_CONFIG.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1f5a3d] hover:text-kesari-600 transition-colors shrink-0"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden border border-stone-300 shadow-xs bg-stone-100">
            <iframe
              title="Lajja's Foods Kitchen Location Map"
              src={SITE_CONFIG.contact.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-green-800 gap-4">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All Rights Reserved. Crafted with Gujarati tradition.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy/" className="hover:text-kesari-600">Privacy</Link>
            <Link href="/terms-and-conditions/" className="hover:text-kesari-600">Terms</Link>
            <Link href="/shipping-policy/" className="hover:text-kesari-600">Shipping</Link>
            <Link href="/sitemap.xml" className="hover:text-kesari-600">XML Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
