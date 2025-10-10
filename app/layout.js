import { GoogleTagManager } from "@next/third-parties/google";
import { Inter } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import "./css/card.scss";
import "./css/globals.scss";
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: {
    default: "Joshua McNabb - Full-Stack Software Developer",
  },
  description:
    "Experienced Full-Stack Software Developer specializing in React, Next.js, TypeScript, and Node.js. Based in Calgary, Alberta. Available for freelance projects and full-time opportunities.",
  keywords: [
    "Joshua McNabb",
    "Software Developer",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Calgary Developer",
    "Alberta Developer",
    "Freelance Developer",
    "Web Development",
    "Mobile Development",
    "Node.js Developer",
    "PostgreSQL Developer",
  ],
  authors: [{ name: "Joshua McNabb" }],
  creator: "Joshua McNabb",
  publisher: "Joshua McNabb",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://joshuamcnabb.ca",
    title: "Joshua McNabb - Full-Stack Software Developer",
    description:
      "Experienced Full-Stack Software Developer specializing in React, Next.js, TypeScript, and Node.js. Based in Calgary, Alberta.",
    siteName: "Joshua McNabb Portfolio",
    images: [
      {
        url: `${
          process.env.NEXT_PUBLIC_SITE_URL || "https://joshuamcnabb.ca"
        }/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Joshua McNabb - Software Developer",
      },
    ],
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || "https://joshuamcnabb.ca",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastContainer
          toastStyle={{
            color: "#E4E6EA",
            backgroundColor: "#392873",
          }}
        />
        <main className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
          <Navbar />
          {children}
          <ScrollToTop />
        </main>
        <Footer />
      </body>
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />
    </html>
  );
}
