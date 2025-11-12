import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Footer from "./components/Footer";
import Header from "./components/Header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "Khomarys Security Systems - Protecting What Matters, Intelligently",
  description:
    "Leading provider of intelligent security solutions in Malawi. Specializing in gate automation, access control, intercom systems, and security accessories. Security that never sleeps, even when the power does.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-display antialiased bg-gray-100 text-gray-800`}
      >
        <div className="relative w-full flex flex-col overflow-x-hidden">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
