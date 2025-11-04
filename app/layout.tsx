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
  title: "Khomarys Security Systems - Smart Security for the Modern World",
  description:
    "Security that never sleeps, even when the power does. Protecting Malawian homes and businesses with intelligent gate automation, access control, and intercom systems designed for our reality.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-display antialiased bg-[#f7f8f6] text-gray-800`}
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
