"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#2C2C2C] text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="size-6 text-[#8bc34b]">
                <svg
                  fill="none"
                  viewBox="0 0 48 48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M36.7273 44C33.9891 44 31.6043 39.8386 30.3636 33.69C29.123 39.8386 26.7382 44 24 44C21.2618 44 18.877 39.8386 17.6364 33.69C16.3957 39.8386 14.0109 44 11.2727 44C7.25611 44 4 35.0457 4 24C4 12.9543 7.25611 4 11.2727 4C14.0109 4 16.3957 8.16144 17.6364 14.31C18.877 8.16144 21.2618 4 24 4C26.7382 4 29.123 8.16144 30.3636 14.31C31.6043 8.16144 33.9891 4 36.7273 4C40.7439 4 44 12.9543 44 24C44 35.0457 40.7439 44 36.7273 44Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold">Khomarys</h2>
            </div>
            <p className="mt-4 text-sm text-gray-400">
              Protecting What Matters, Intelligently.
            </p>
            <div className="mt-6">
              <h3 className="text-sm font-bold uppercase tracking-wider">
                Quick Links
              </h3>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link
                    className="text-sm text-gray-400 hover:text-white"
                    href="/"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm text-gray-400 hover:text-white"
                    href="/solutions"
                  >
                    Solutions
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm text-gray-400 hover:text-white"
                    href="/projects"
                  >
                    Projects
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm text-gray-400 hover:text-white"
                    href="/process"
                  >
                    Our Process
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm text-gray-400 hover:text-white"
                    href="/contact"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm text-gray-400 hover:text-white"
                    href="/about"
                  >
                    About Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a className="text-sm text-gray-400 hover:text-white" href="#">
                  Residential
                </a>
              </li>
              <li>
                <a className="text-sm text-gray-400 hover:text-white" href="#">
                  Commercial
                </a>
              </li>
              <li>
                <a className="text-sm text-gray-400 hover:text-white" href="#">
                  Gate Automation
                </a>
              </li>
              <li>
                <a className="text-sm text-gray-400 hover:text-white" href="#">
                  Battery Backups
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-2">
              <li className="flex items-center text-sm text-gray-400">
                <Phone className="mr-2 w-4 h-4" />
                +265 123 456 789
              </li>
              <li className="flex items-center text-sm text-gray-400">
                <Mail className="mr-2 w-4 h-4" />
                info@khomarys.com
              </li>
              <li className="flex items-center text-sm text-gray-400">
                <MapPin className="mr-2 w-4 h-4" />
                Lilongwe, Malawi
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">
              Service Areas
            </h3>
            <p className="mt-4 text-sm text-gray-400">
              Proudly serving Lilongwe, Blantyre, Mzuzu, and surrounding areas.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm text-gray-500">
          <p>© 2024 Khomarys Security Systems. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
