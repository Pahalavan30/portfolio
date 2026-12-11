import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import MotionGuard from "@/components/MotionGuard";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pahalavankandeepan.vercel.app"),
  title: "Pahalavan Kandeepan | Data Analytics & Data Science",
  description:
    "Pahalavan Kandeepan is a final-year Computer Science (Data Science) student at Deakin University, Melbourne. Projects in audit analytics, machine learning and Power BI. Open to data analytics, data science and audit analytics internships.",
  keywords: [
    "Lavan Kandeepan",
    "Pahalavan Kandeepan",
    "Data Analyst",
    "Data Scientist",
    "Melbourne",
    "Deakin University",
    "Portfolio",
  ],
  openGraph: {
    title: "Pahalavan Kandeepan | Data Analytics & Data Science",
    description:
      "Final-year Computer Science (Data Science) student at Deakin University, Melbourne. Open to data analytics, data science and audit analytics internships.",
    url: "https://pahalavankandeepan.vercel.app",
    siteName: "Pahalavan Kandeepan",
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pahalavan Kandeepan | Data Analytics & Data Science",
    description:
      "Final-year Computer Science (Data Science) student in Melbourne. Open to data analytics, data science and audit analytics internships.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the inline script below intentionally adds
    // .intro-done to <html> before React hydrates (repeat-visit curtain skip)
    <html
      lang="en"
      className={`${inter.variable} ${grotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-base font-sans text-fg">
        {/* Runs before paint: skip the intro curtain on repeat visits */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("introShown"))document.documentElement.classList.add("intro-done");sessionStorage.setItem("introShown","1")}catch(e){}`,
          }}
        />
        <div className="intro-curtain" aria-hidden>
          <span className="intro-mark">
            lavan<i>.</i>k
          </span>
        </div>
        {/* If JS is disabled, framer-motion's SSR'd opacity:0 styles would
            leave the page blank — force everything visible instead. */}
        <noscript>
          <style>{`[style*="opacity"] { opacity: 1 !important; transform: none !important; } .intro-curtain { display: none; }`}</style>
        </noscript>
        <MotionGuard />
        <ScrollProgress />
        <Cursor />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
