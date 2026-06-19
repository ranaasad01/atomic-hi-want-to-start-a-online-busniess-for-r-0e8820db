import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PakStay — Rent Rooms, Hostels & Houses Across Pakistan",
  description:
    "Discover and book rooms, hostels, and houses in Northern Areas, Karachi, Lahore, Islamabad, and all across Pakistan. Affordable stays, verified hosts.",
  keywords:
    "rent room Pakistan, hostel Hunza, house rental Lahore, Gilgit accommodation, Skardu stay, Islamabad room rent, PakStay",
  openGraph: {
    title: "PakStay — Rent Rooms, Hostels & Houses Across Pakistan",
    description:
      "Find your perfect stay in Pakistan's most beautiful destinations — from the mountains of the North to the heart of every major city.",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-gray-900 antialiased font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}