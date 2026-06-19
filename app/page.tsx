"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, MapPin, Star, Shield, Phone, Mail, CheckCircle, ArrowRight, Home, Users, Building, Heart, ChevronDown, Sparkles, Clock, Wifi, Car, Coffee } from 'lucide-react';
import { APP_NAME, APP_TAGLINE, APP_DESCRIPTION, BRAND_COLORS } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";

// ─── Inline Mock Data ────────────────────────────────────────────────────────

const destinations = [
  { id: "1", name: "Hunza Valley", region: "Gilgit-Baltistan", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/d5/1c/94/passu-valley-hunza-valley.jpg?w=800&h=-1&s=1", count: 48, tagline: "Heaven on Earth" },
  { id: "2", name: "Swat Valley", region: "KPK", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/d5/1c/94/passu-valley-hunza-valley.jpg?w=800&h=-1&s=1", count: 35, tagline: "Switzerland of Pakistan" },
  { id: "3", name: "Skardu", region: "Gilgit-Baltistan", image: "https://peacetourism.org/wp-content/uploads/2019/05/Peace-Tourism.jpg", count: 29, tagline: "Gateway to K2" },
  { id: "4", name: "Naran Kaghan", region: "KPK", image: "https://img.smartertravel.com/production/Articles/Things%20To%20Do%20in%20Skardu%20Pakistan/Feature/medium_Things_To_Do_in_Skardu_Pakistan_feature_image_1d22428268.webp", count: 41, tagline: "Alpine Escape" },
  { id: "5", name: "Lahore", region: "Punjab", image: "https://villageinnnaran.com/wp-content/uploads/2025/07/Batakundi-1.jpg", count: 120, tagline: "Heart of Punjab" },
  { id: "6", name: "Karachi", region: "Sindh", image: "https://villageinnnaran.com/wp-content/uploads/2025/07/Batakundi-1.jpg", count: 95, tagline: "City of Lights" },
  { id: "7", name: "Islamabad", region: "Capital", image: "https://www.pelago.com/img/products/PK-Pakistan/walled-city-tour-lahore/6250cf8b-348d-41ed-894a-53dae1ec3da8_walled-city-tour-lahore-xlarge.jpg", count: 78, tagline: "The Green Capital" },
  { id: "8", name: "Peshawar", region: "KPK", image: "https://static.wixstatic.com/media/ee0244_67283cc5f859472690e80db40ad99ab9~mv2.jpg/v1/fill/w_568,h_568,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/ee0244_67283cc5f859472690e80db40ad99ab9~mv2.jpg", count: 52, tagline: "City of Flowers" },
];

const featuredProperties = [
  {
    id: "p1",
    title: "Cozy Mountain Room",
    location: "Karimabad, Hunza",
    type: "room",
    pricePerNight: 1800,
    pricePerMonth: 28000,
    rating: 4.9,
    reviewCount: 87,
    image: "https://i.pinimg.com/736x/50/cb/9f/50cb9fbafc5e416d01457bfcf7e19747.jpg",
    amenities: ["WiFi", "Breakfast", "Mountain View"],
    badge: "Top Rated",
    badgeColor: "bg-yellow-400 text-green-900",
  },
  {
    id: "p2",
    title: "Budget Hostel Lahore",
    location: "Gulberg, Lahore",
    type: "hostel",
    pricePerNight: 900,
    pricePerMonth: 14000,
    rating: 4.7,
    reviewCount: 134,
    image: "https://images.trvl-media.com/lodging/118000000/117670000/117664700/117664659/64aca6a5.jpg?impolicy=resizecrop&rw=600&ra=fit",
    amenities: ["WiFi", "AC", "Parking"],
    badge: "Best Value",
    badgeColor: "bg-green-600 text-white",
  },
  {
    id: "p3",
    title: "Luxury Guest House",
    location: "F-7, Islamabad",
    type: "house",
    pricePerNight: 4500,
    pricePerMonth: 75000,
    rating: 4.8,
    reviewCount: 62,
    image: "https://images.ctfassets.net/n2ifzifcqscw/1N2ghubAn35ACFO8g2wZZs/32d4d6dbcb51fdb32b7e0388090c2183/3380CA-128Outside-9.jpg",
    amenities: ["WiFi", "Pool", "Garden"],
    badge: "Featured",
    badgeColor: "bg-blue-600 text-white",
  },
  {
    id: "p4",
    title: "Riverside Cottage",
    location: "Kalam, Swat",
    type: "house",
    pricePerNight: 3200,
    pricePerMonth: 52000,
    rating: 4.9,
    reviewCount: 45,
    image: "https://assets.guesty.com/image/upload/v1709038836/hi1lwzybox3uuvoqmsim.jpg",
    amenities: ["River View", "BBQ", "Parking"],
    badge: "New",
    badgeColor: "bg-purple-600 text-white",
  },
  {
    id: "p5",
    title: "Modern Studio Apartment",
    location: "DHA, Karachi",
    type: "apartment",
    pricePerNight: 2800,
    pricePerMonth: 45000,
    rating: 4.6,
    reviewCount: 98,
    image: "https://www.decorilla.com/online-decorating/wp-content/uploads/2023/08/Contemporary-small-studio-design-scaled.jpeg",
    amenities: ["WiFi", "AC", "Security"],
    badge: "Popular",
    badgeColor: "bg-orange-500 text-white",
  },
  {
    id: "p6",
    title: "Skardu Lake View Room",
    location: "Satpara, Skardu",
    type: "room",
    pricePerNight: 2200,
    pricePerMonth: 35000,
    rating: 5.0,
    reviewCount: 31,
    image: "https://thetibethotel.com/wp-content/uploads/2025/08/IMG-20250730-WA0021.webp",
    amenities: ["Lake View", "Breakfast", "Hiking"],
    badge: "Top Rated",
    badgeColor: "bg-yellow-400 text-green-900",
  },
];

const howItWorks = [
  {
    step: "01",
    icon: Search,
    title: "Search Your Destination",
    desc: "Browse listings across Northern Areas, Karachi, Lahore, Islamabad, and every corner of Pakistan. Filter by type, price, and amenities.",
  },
  {
    step: "02",
    icon: Shield,
    title: "Verified Listings Only",
    desc: "Every property is manually verified by our team. Real photos, honest descriptions, and trusted hosts — no surprises on arrival.",
  },
  {
    step: "03",
    icon: Phone,
    title: "Connect via WhatsApp",
    desc: "Contact the host directly on WhatsApp for instant confirmation. No hidden fees, no middlemen — just a simple, direct booking.",
  },
  {
    step: "04",
    icon: Heart,
    title: "Enjoy Your Stay",
    desc: "Check in, settle in, and experience Pakistan like a local. Leave a review to help future travelers find their perfect stay.",
  },
];

const stats = [
  { value: "2,400+", label: "Verified Listings" },
  { value: "38", label: "Cities Covered" },
  { value: "15,000+", label: "Happy Guests" },
  { value: "4.8★", label: "Average Rating" },
];

const testimonials = [
  {
    id: "t1",
    name: "Ayesha Malik",
    city: "Lahore",
    avatar: "https://a.mktgcdn.com/p/wP6J78gEXeq5f2LoqulCdFA9yTCA96ySUvA0teZTsmU/1560x878.jpg",
    rating: 5,
    text: "Found the most beautiful room in Hunza through PakStay. The host was incredibly welcoming and the mountain views were breathtaking. Will definitely use again!",
  },
  {
    id: "t2",
    name: "Bilal Ahmed",
    city: "Karachi",
    avatar: "https://www.ncronline.org/files/styles/author_page_bio_photo_220x220_/public/2025-09/Headshot%20-%20Bilal%20Ahmed%20CROP.jpg?h=18dd8767&itok=0AfcHMYV",
    rating: 5,
    text: "Booked a hostel in Islamabad for a work trip. Super affordable, clean, and the WiFi was great. PakStay made the whole process so easy via WhatsApp.",
  },
  {
    id: "t3",
    name: "Sana Qureshi",
    city: "Islamabad",
    avatar: "https://sanaqureshimd.com/hero-photo.JPG",
    rating: 5,
    text: "Traveled solo to Skardu and was nervous about finding safe accommodation. PakStay's verified listings gave me total peace of mind. Highly recommended!",
  },
];

const propertyTypeIcons: Record<string, React.ReactNode> = {
  room: <Home className="w-4 h-4" />,
  hostel: <Users className="w-4 h-4" />,
  house: <Building className="w-4 h-4" />,
  apartment: <Building className="w-4 h-4" />,
};

const amenityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="w-3.5 h-3.5" />,
  Parking: <Car className="w-3.5 h-3.5" />,
  Breakfast: <Coffee className="w-3.5 h-3.5" />,
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [propertyFilter, setPropertyFilter] = useState("all");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSent, setContactSent] = useState(false);

  const filteredProperties =
    propertyFilter === "all"
      ? featuredProperties
      : featuredProperties.filter((p) => p.type === propertyFilter);

  function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    setContactSent(true);
    setContactName("");
    setContactEmail("");
    setContactMessage("");
  }

  return (
    <main className="overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://i.natgeofe.com/n/95e0a142-5cda-40e4-b89c-040f286da03f/kaghan-valley-swat-pakistan.jpg"
            alt="Beautiful Northern Pakistan landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-6"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFD700]/20 border border-[#FFD700]/40 text-[#FFD700] text-sm font-semibold backdrop-blur-sm">
                <Sparkles className="w-4 h-4" />
                Pakistan's #1 Rental Platform
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight"
            >
              Find Your Perfect{" "}
              <span className="text-[#FFD700]">Stay</span>
              <br />
              Across Pakistan
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-white/85 max-w-2xl leading-relaxed"
            >
              {APP_DESCRIPTION}
            </motion.p>

            {/* Search Bar */}
            <motion.div
              variants={scaleIn}
              className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-2 flex flex-col sm:flex-row gap-2"
            >
              <div className="flex items-center gap-3 flex-1 px-4 py-2">
                <MapPin className="w-5 h-5 text-[#006400] flex-shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search city, area, or destination…"
                  className="flex-1 text-gray-800 placeholder-gray-400 text-sm outline-none bg-transparent"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-[#006400] text-white font-bold rounded-xl text-sm shadow-lg hover:bg-green-800 transition-colors duration-200"
              >
                <Search className="w-4 h-4" />
                Search
              </motion.button>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={fadeIn} className="flex flex-wrap justify-center gap-3">
              {["Hunza", "Lahore", "Islamabad", "Swat", "Karachi", "Skardu"].map((city) => (
                <motion.button
                  key={city}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-1.5 rounded-full bg-white/15 border border-white/30 text-white text-sm font-medium backdrop-blur-sm hover:bg-white/25 transition-all duration-200"
                >
                  {city}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60"
        >
          <ChevronDown className="w-7 h-7" />
        </motion.div>
      </section>

      {/* ── STATS STRIP ──────────────────────────────────────────────────── */}
      <section className="bg-[#006400] py-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={scaleIn}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-[#FFD700]">
                {stat.value}
              </div>
              <div className="text-green-100 text-sm mt-1 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── EXPLORE / FEATURED LISTINGS ──────────────────────────────────── */}
      <section id="explore" className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-[#006400] text-sm font-semibold mb-4">
              Featured Properties
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Handpicked Stays Across Pakistan
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-500 max-w-xl mx-auto text-base">
              From mountain retreats in the North to city apartments in Karachi — every listing is verified and ready to book.
            </motion.p>
          </motion.div>

          {/* Filter Tabs */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            {[
              { key: "all", label: "All Types" },
              { key: "room", label: "Rooms" },
              { key: "hostel", label: "Hostels" },
              { key: "house", label: "Houses" },
              { key: "apartment", label: "Apartments" },
            ].map((tab) => (
              <motion.button
                key={tab.key}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setPropertyFilter(tab.key)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  propertyFilter === tab.key
                    ? "bg-[#006400] text-white shadow-md"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-[#006400] hover:text-[#006400]"
                }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Property Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filteredProperties.map((property) => (
              <motion.div
                key={property.id}
                variants={scaleIn}
                whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(0,0,0,0.12)" }}
                className="bg-white rounded-2xl overflow-hidden shadow-md cursor-pointer group transition-shadow duration-300"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${property.badgeColor}`}>
                      {property.badge}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1 text-xs font-semibold text-gray-800">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    {property.rating}
                    <span className="text-gray-400">({property.reviewCount})</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-gray-900 text-base leading-snug">
                      {property.title}
                    </h3>
                    <span className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full capitalize flex-shrink-0">
                      {propertyTypeIcons[property.type] ?? <Home className="w-4 h-4" />}
                      {property.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-4">
                    <MapPin className="w-3.5 h-3.5 text-[#006400]" />
                    {property.location}
                  </div>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {property.amenities.map((a) => (
                      <span
                        key={a}
                        className="flex items-center gap-1 text-xs text-gray-600 bg-green-50 border border-green-100 px-2.5 py-1 rounded-full"
                      >
                        {amenityIcons[a] ?? <CheckCircle className="w-3.5 h-3.5 text-[#006400]" />}
                        {a}
                      </span>
                    ))}
                  </div>

                  {/* Price + CTA */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xl font-extrabold text-[#006400]">
                        Rs {(property.pricePerNight ?? 0).toLocaleString()}
                      </span>
                      <span className="text-xs text-gray-400">/night</span>
                      {property.pricePerMonth != null && (
                        <div className="text-xs text-gray-400">
                          Rs {property.pricePerMonth.toLocaleString()}/month
                        </div>
                      )}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-1.5 px-4 py-2 bg-[#006400] text-white text-xs font-bold rounded-xl hover:bg-green-800 transition-colors duration-200"
                    >
                      Book Now
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-[#006400] text-[#006400] font-bold rounded-xl hover:bg-[#006400] hover:text-white transition-all duration-200"
            >
              View All Listings
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ── DESTINATIONS ─────────────────────────────────────────────────── */}
      <section id="destinations" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-yellow-100 text-yellow-700 text-sm font-semibold mb-4">
              Top Destinations
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Explore Pakistan's Most Beautiful Places
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-500 max-w-xl mx-auto">
              From the snow-capped peaks of Gilgit-Baltistan to the vibrant streets of Lahore — your next adventure starts here.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            {destinations.map((dest) => (
              <motion.div
                key={dest.id}
                variants={scaleIn}
                whileHover={{ y: -5 }}
                className="relative rounded-2xl overflow-hidden cursor-pointer group shadow-md aspect-[3/4]"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="text-white font-bold text-base leading-tight">{dest.name}</div>
                  <div className="text-white/70 text-xs mt-0.5">{dest.region}</div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[#FFD700] text-xs font-semibold">{dest.tagline}</span>
                    <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full">
                      {dest.count} stays
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-14"
          >
            <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-[#006400] text-sm font-semibold mb-4">
              Simple Process
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Book Your Stay in 4 Easy Steps
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-500 max-w-xl mx-auto">
              No complicated forms, no hidden fees. Just find, connect, and enjoy your stay anywhere in Pakistan.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {howItWorks.map((step, i) => (
              <motion.div
                key={step.step}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="relative bg-white rounded-2xl p-7 shadow-md text-center group"
              >
                {/* Connector line */}
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-green-100 z-0" style={{ width: "calc(100% - 3.5rem)", left: "calc(50% + 2rem)" }} />
                )}
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-[#006400] flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <step.icon className="w-7 h-7 text-[#FFD700]" />
                  </div>
                  <div className="text-xs font-bold text-[#FFD700] bg-[#006400] rounded-full w-7 h-7 flex items-center justify-center mx-auto mb-3 -mt-2">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mb-3">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── WHY PAKSTAY / VALUE PROPS ────────────────────────────────────── */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Left: Image collage */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://peakvisor.com/photo/SD/Pakistan-K2-glacier.jpg"
                  alt="Pakistan mountains"
                  className="rounded-2xl w-full h-52 object-cover shadow-lg"
                />
                <img
                  src="https://peakvisor.com/photo/SD/Pakistan-K2-glacier.jpg"
                  alt="Hostel interior"
                  className="rounded-2xl w-full h-52 object-cover shadow-lg mt-8"
                />
                <img
                  src="https://mir-s3-cdn-cf.behance.net/project_modules/fs/8ce7e8104027293.5f59e9b62939e.jpg"
                  alt="Guest house room"
                  className="rounded-2xl w-full h-44 object-cover shadow-lg -mt-4"
                />
                <img
                  src="https://www.thespruce.com/thmb/_xQMAqSNbX2bjnfXDKOdtaZRFaI=/2048x0/filters:no_upscale():max_bytes(150000):strip_icc()/put-together-a-perfect-guest-room-1976987-hero-223e3e8f697e4b13b62ad4fe898d492d.jpg"
                  alt="Family house rental"
                  className="rounded-2xl w-full h-44 object-cover shadow-lg mt-4"
                />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 bg-[#FFD700] rounded-2xl px-5 py-4 shadow-xl"
              >
                <div className="text-2xl font-extrabold text-[#006400]">4.8★</div>
                <div className="text-xs font-semibold text-green-900">Avg. Guest Rating</div>
              </motion.div>
            </motion.div>

            {/* Right: Copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-[#006400] text-sm font-semibold mb-5">
                Why PakStay?
              </motion.span>
              <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5 leading-tight">
                Pakistan's Most Trusted Rental Platform
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-gray-500 text-base leading-relaxed mb-8">
                Whether you're a student moving to Lahore, a trekker heading to Hunza, or a family vacationing in Swat — PakStay connects you with safe, affordable, and verified accommodation across all of Pakistan.
              </motion.p>

              <motion.ul variants={staggerContainer} className="flex flex-col gap-5">
                {[
                  { icon: Shield, title: "100% Verified Listings", desc: "Our team physically verifies every property before it goes live." },
                  { icon: Clock, title: "Instant WhatsApp Booking", desc: "Connect directly with hosts in seconds — no waiting, no forms." },
                  { icon: MapPin, title: "All of Pakistan Covered", desc: "From Gilgit to Gwadar, Chitral to Karachi — we've got you covered." },
                  { icon: Star, title: "Honest Reviews", desc: "Real ratings from real guests help you choose with confidence." },
                ].map((item) => (
                  <motion.li
                    key={item.title}
                    variants={fadeInUp}
                    className="flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-[#006400]" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm mb-0.5">{item.title}</div>
                      <div className="text-gray-500 text-sm">{item.desc}</div>
                    </div>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-yellow-100 text-yellow-700 text-sm font-semibold mb-4">
              Guest Reviews
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Loved by Travelers Across Pakistan
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-7"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.id}
                variants={scaleIn}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-7 shadow-md"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-green-100"
                  />
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {t.city}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── LIST YOUR PROPERTY CTA ───────────────────────────────────────── */}
      <section className="py-20 bg-[#006400] relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-white/5" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-[#FFD700]/20 border border-[#FFD700]/40 text-[#FFD700] text-sm font-semibold mb-6">
              For Property Owners
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
              Have a Room, Hostel, or House?
              <br />
              <span className="text-[#FFD700]">Start Earning Today.</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-green-100 text-lg max-w-2xl mx-auto mb-10">
              List your property on PakStay for free and reach thousands of travelers looking for accommodation across Pakistan. From Gilgit to Karachi — your guests are waiting.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FFD700] text-[#006400] font-extrabold rounded-xl text-base shadow-xl hover:bg-yellow-300 transition-colors duration-200"
              >
                List Your Property Free
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 border border-white/30 text-white font-bold rounded-xl text-base hover:bg-white/20 transition-colors duration-200"
              >
                <Phone className="w-5 h-5" />
                WhatsApp Us
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────── */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            {/* Left */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-[#006400] text-sm font-semibold mb-5">
                Get In Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5 leading-tight">
                We're Here to Help You Find Your Perfect Stay
              </h2>
              <p className="text-gray-500 text-base leading-relaxed mb-8">
                Have a question about a listing? Want to list your property? Or just need travel advice for Northern Pakistan? Our team is available 7 days a week.
              </p>

              <div className="flex flex-col gap-5">
                {[
                  { icon: Phone, label: "Call / WhatsApp", value: "+92 300 123 4567", href: "tel:+923001234567" },
                  { icon: Mail, label: "Email Us", value: "hello@pakstay.pk", href: "mailto:hello@pakstay.pk" },
                  { icon: MapPin, label: "Head Office", value: "Blue Area, Islamabad, Pakistan", href: "#" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0 group-hover:bg-[#006400] transition-colors duration-200">
                      <item.icon className="w-5 h-5 text-[#006400] group-hover:text-[#FFD700] transition-colors duration-200" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-medium">{item.label}</div>
                      <div className="text-gray-900 font-semibold text-sm">{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Right: Contact Form */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="bg-[#F5F5F5] rounded-2xl p-8 shadow-sm"
            >
              {contactSent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <CheckCircle className="w-16 h-16 text-[#006400] mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-500 text-sm">
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setContactSent(false)}
                    className="mt-6 px-6 py-2.5 bg-[#006400] text-white font-semibold rounded-xl text-sm hover:bg-green-800 transition-colors duration-200"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-5">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Send Us a Message</h3>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      required
                      placeholder="e.g. Ahmed Khan"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm outline-none focus:border-[#006400] focus:ring-2 focus:ring-green-100 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      required
                      placeholder="ahmed@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm outline-none focus:border-[#006400] focus:ring-2 focus:ring-green-100 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Message
                    </label>
                    <textarea
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      required
                      rows={4}
                      placeholder="Tell us about your accommodation needs or property listing…"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm outline-none focus:border-[#006400] focus:ring-2 focus:ring-green-100 transition-all duration-200 resize-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-3.5 bg-[#006400] text-white font-bold rounded-xl text-sm shadow-lg hover:bg-green-800 transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    Send Message
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}