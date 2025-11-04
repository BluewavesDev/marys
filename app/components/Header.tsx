"use client";

import { Menu } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-6 lg:px-8 bg-white/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 py-3">
        <div className="flex items-center gap-3 text-gray-700">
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
          <h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">
            Khomarys
          </h2>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link
            className="text-gray-700 text-sm font-medium leading-normal hover:text-[#8bc34b] transition-colors"
            href="/solutions"
          >
            Solutions
          </Link>
          <Link
            className="text-gray-700 text-sm font-medium leading-normal hover:text-[#8bc34b] transition-colors"
            href="/projects"
          >
            Projects
          </Link>
          <Link
            className="text-gray-700 text-sm font-medium leading-normal hover:text-[#8bc34b] transition-colors"
            href="/process"
          >
            Our Process
          </Link>
          <Link
            className="text-gray-700 text-sm font-medium leading-normal hover:text-[#8bc34b] transition-colors"
            href="/about"
          >
            About Us
          </Link>
          <Link
            className="text-gray-700 text-sm font-medium leading-normal hover:text-[#8bc34b] transition-colors"
            href="/contact"
          >
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#8bc34b] text-[#2C2C2C] text-sm font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-colors">
            <span className="truncate">Get Free Quote</span>
          </button>
          <button className="md:hidden flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-gray-200 text-gray-700 gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
