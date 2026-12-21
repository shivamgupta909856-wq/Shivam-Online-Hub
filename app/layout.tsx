import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import ScrollAnimations from "./components/ScrollAnimations";
export const metadata: Metadata = {
  metadataBase: new URL("https://shivam-online-hub-gdxf.vercel.app"),

  title: {
    default: "Shivam Online Hub | Digital Service Center",
    template: "%s | Shivam Online Hub",
  },

  description:
    "Shivam Online Hub is a digital service center providing online form assistance, government services, Aadhaar and PAN support, bill payments, railway services, and digital solutions.",

  verification: {
    google: "2Gdut-7inDJRBA0g52ITW37yVUltkvj7E8LQzGha-U8",
  },

  keywords: [
    "Shivam Online Hub",
    "Shivam Online Hub Jan Suvidha Kendra",
    "Digital Service Center",
    "CSC Center",
    "Online Services",
    "Government Services",
    "Aadhaar Services",
    "PAN Card",
    "E-Shram Card",
    "Online Forms",
    "Digital Services",
    "Bill Payment",
    "Railway Ticket",
  ],

  authors: [
    {
      name: "Shivam Online Hub",
    },
  ],

  creator: "Shivam Online Hub",
  publisher: "Shivam Online Hub",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://shivam-online-hub-gdxf.vercel.app",
  },

  openGraph: {
    title: "Shivam Online Hub | Digital Service Center",
    description:
      "Shivam Online Hub - Online forms, government services, Aadhaar, PAN Card, E-Shram Card, bill payment and digital services.",
    url: "https://shivam-online-hub-gdxf.vercel.app",
    siteName: "Shivam Online Hub",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LoadingScreen />
        <ScrollAnimations />
        <Navbar />

        <main className="site-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}