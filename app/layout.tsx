import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import ScrollReveal from "./components/ScrollReveal";

export const metadata: Metadata = {
  metadataBase: new URL("https://shivam-online-hub-gdxf.vercel.app"),
  title: {
    default: "Shivam Online Hub | Digital & Government Services",
    template: "%s | Shivam Online Hub",
  },
  description:
    "Shivam Online Hub is your local digital service centre for online applications, government services, certificates, education forms and everyday digital assistance.",
  verification: {
    google: "2Gdut-7inDJRBA0g52ITW37yVUltkvj7E8LQzGha-U8",
  },
  keywords: [
    "Shivam Online Hub",
    "Jan Suvidha Kendra",
    "CSC Center",
    "Online Forms",
    "Government Services",
    "Aadhaar Services",
    "PAN Card",
    "Digital Services",
    "Sidhi Madhya Pradesh",
  ],
  authors: [{ name: "Shivam Online Hub" }],
  creator: "Shivam Online Hub",
  publisher: "Shivam Online Hub",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://shivam-online-hub-gdxf.vercel.app" },
  openGraph: {
    title: "Shivam Online Hub | Digital & Government Services",
    description:
      "Reliable assistance for online applications, government services and everyday digital needs.",
    url: "https://shivam-online-hub-gdxf.vercel.app",
    siteName: "Shivam Online Hub",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LoadingScreen />
        <ScrollReveal />
        <Navbar />
        <main className="site-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
