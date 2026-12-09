import type { Metadata, Viewport } from "next";
import { Manrope, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import "./globals.css";
import MotionProvider from "./components/MotionProvider";
import PageLoader from "./components/ui/PageLoader";
import Navbar from "./components/ui/Navbar";
import Footer from "./components/ui/Footer";
import BackToTop from "./components/ui/BackToTop";
import ChatBot from "./components/ui/ChatBot";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F4F5F1",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://devdave-portfolio.vercel.app"),
  title: "DevDave Solutions | David Akanang — Software Engineer & Digital Product Builder",
  description:
    "DevDave Solutions — Portfolio of David Akanang. Full-stack software engineer and digital product builder specializing in scalable web applications, intelligent AI systems, and mobile experiences based in Abuja, Nigeria.",
  keywords: [
    "DevDave Solutions",
    "David Akanang",
    "Software Engineer",
    "Digital Product Builder",
    "Backend Developer",
    "Full-Stack Developer",
    "Python",
    "Django",
    "FastAPI",
    "React",
    "Next.js",
    "Flutter",
    "AI Systems",
    "Abuja",
    "Nigeria",
  ],
  authors: [{ name: "David Akanang", url: "https://devdave-portfolio.vercel.app/" }],
  creator: "DevDave Solutions",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://devdave-portfolio.vercel.app/",
    title: "DevDave Solutions | Engineering. Innovation. Digital Experiences.",
    description:
      "Software engineer and digital product builder creating scalable web applications, intelligent systems, and mobile experiences that move businesses forward.",
    siteName: "DevDave Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevDave Solutions | David Akanang",
    description:
      "Building digital products that move businesses forward. Scalable web applications, intelligent systems, and mobile experiences.",
    creator: "@Davekido3",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-dd-black text-dd-light font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-dd-mint focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-dd-black"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <PageLoader />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <BackToTop />
          <ChatBot />
          <Toaster
            position="bottom-left"
            toastOptions={{
              style: {
                background: "#101513",
                color: "#F4F5F1",
                border: "1px solid rgba(84, 230, 176, 0.28)",
              },
            }}
          />
          <Analytics />
        </MotionProvider>
      </body>
    </html>
  );
}
