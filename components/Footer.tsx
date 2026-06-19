"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Heart, Home } from 'lucide-react';
import { navLinks, APP_NAME, APP_TAGLINE } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const footerLinks = {
  explore: [
    { label: "Northern Areas", href: "#destinations" },
    { label: "Karachi", href: "#destinations" },
    { label: "Lahore", href: "#destinations" },
    { label: "Islamabad", href: "#destinations" },
    { label: "Peshawar", href: "#destinations" },
  ],
  propertyTypes: [
    { label: "Rooms for Rent", href: "#explore" },
    { label: "Hostels", href: "#explore" },
    { label: "Full Houses", href: "#explore" },
    { label: "Apartments", href: "#explore" },
    { label: "Guest Houses", href: "#explore" },
  ],
  company: [
    { label: "About Us", href: "#about" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "List Your Property", href: "#contact" },
    { label: "Contact Us", href: "#contact" },
  ],
};

export default function Footer() {
  const pathname = usePathname();

  function getLinkHref(href: string): string {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : `/${href}`;
    }
    return href;
  }

  function handleAnchorClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (href.startsWith("#") && pathname === "/") {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <footer className="bg-[#006400] text-white">
      {/* Main Footer */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <motion.div variants={fadeInUp} className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-10 h-10 rounded-xl bg-[#FFD700] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-200">
                <Home className="w-5 h-5 text-[#006400]" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Pak<span className="text-[#FFD700]">Stay</span>
              </span>
            </Link>
            <p className="text-green-100 text-sm leading-relaxed mb-6 max-w-xs">
              {APP_TAGLINE} — Find verified rooms, hostels, and houses across
              Pakistan's most beautiful destinations and vibrant cities.
            </p>
            <div className="flex flex-col gap-3 text-sm text-green-100">
              <a
                href="mailto:hello@pakstay.pk"
                className="flex items-center gap-2 hover:text-[#FFD700] transition-colors duration-150"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                hello@pakstay.pk
              </a>
              <a
                href="tel:+923001234567"
                className="flex items-center gap-2 hover:text-[#FFD700] transition-colors duration-150"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                +92 300 123 4567
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                Islamabad, Pakistan
              </span>
            </div>
          </motion.div>

          {/* Explore */}
          <motion.div variants={fadeInUp}>
            <h3 className="font-bold text-[#FFD700] mb-4 text-sm uppercase tracking-wider">
              Destinations
            </h3>
            <ul className="flex flex-col gap-2">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={getLinkHref(link.href)}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-green-100 text-sm hover:text-[#FFD700] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Property Types */}
          <motion.div variants={fadeInUp}>
            <h3 className="font-bold text-[#FFD700] mb-4 text-sm uppercase tracking-wider">
              Property Types
            </h3>
            <ul className="flex flex-col gap-2">
              {footerLinks.propertyTypes.map((link) => (
                <li key={link.label}>
                  <Link
                    href={getLinkHref(link.href)}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-green-100 text-sm hover:text-[#FFD700] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div variants={fadeInUp}>
            <h3 className="font-bold text-[#FFD700] mb-4 text-sm uppercase tracking-wider">
              Company
            </h3>
            <ul className="flex flex-col gap-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={getLinkHref(link.href)}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-green-100 text-sm hover:text-[#FFD700] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Bar */}
      <div className="border-t border-green-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-green-200 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} {APP_NAME}. All rights reserved. Made
            with{" "}
            <Heart className="inline w-3 h-3 text-[#FFD700] mx-0.5" /> in
            Pakistan.
          </p>
          <div className="flex items-center gap-4 text-xs text-green-200">
            <span>Privacy Policy</span>
            <span>·</span>
            <span>Terms of Service</span>
            <span>·</span>
            <span>Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
}