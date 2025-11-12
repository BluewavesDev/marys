"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
  });
  const pathname = usePathname();

  const handleOpenModal = () => {
    setIsModalOpen(true);
    setMobileMenuOpen(false); // Close mobile menu when opening modal
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormData({ fullName: "", email: "", whatsapp: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create email subject and body
    const subject = encodeURIComponent(
      "Free Consultation Request from " + formData.fullName
    );
    const body = encodeURIComponent(
      `Full Name: ${formData.fullName}\n` +
        `Email: ${formData.email}\n` +
        `WhatsApp Number: ${formData.whatsapp}\n\n` +
        `I would like to schedule a free consultation for security solutions.`
    );

    // Open default email client
    window.location.href = `mailto:info@khomarys.com?subject=${subject}&body=${body}`;

    // Close modal after brief delay
    setTimeout(() => {
      handleCloseModal();
    }, 500);
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/solutions", label: "Solutions" },
    // { href: "/projects", label: "Projects" },
    { href: "/process", label: "Our Process" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#000922] backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between border-b border-solid border-white/10 py-3">
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-3 text-white hover:text-[#04D522] transition-colors"
            >
              <div className=" text-[#04D522]">
                <Image
                  src="/logo2.jpeg"
                  alt="Khomarys Logo"
                  width={90}
                  height={90}
                />
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  className={`text-sm font-medium leading-normal transition-colors ${
                    isActive(link.href)
                      ? "text-[#04D522] font-bold"
                      : "text-white hover:text-[#04D522]"
                  }`}
                  href={link.href}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <button
                onClick={handleOpenModal}
                className="hidden sm:flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 sm:h-10 px-3 sm:px-4 bg-[#04D522] text-[#000922] text-xs sm:text-sm font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-colors"
              >
                <span className="truncate">Free Consultation</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 sm:h-10 bg-[#04D522] text-[#000922] px-2.5 hover:bg-opacity-90 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden bg-[#000922] border-b border-white/10 shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col px-4 py-3 space-y-1">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                className={`text-sm font-medium leading-normal py-2 transition-colors ${
                  index < navLinks.length - 1 ? "border-b border-white/10" : ""
                } ${
                  isActive(link.href)
                    ? "text-[#04D522] font-bold"
                    : "text-white hover:text-[#04D522]"
                }`}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={handleOpenModal}
              className="w-full mt-3 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#04D522] text-[#000922] text-sm font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-colors"
            >
              <span className="truncate">Free Consultation</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Consultation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-white rounded-xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 sm:p-2.5 rounded-full hover:bg-gray-100 transition-colors z-10"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
            </button>

            {/* Modal Content */}
            <div className="p-5 sm:p-6 md:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-[#000922] mb-2 pr-8">
                Schedule Free Consultation
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mb-5 sm:mb-6">
                Fill in your details and we&apos;ll get back to you within 24
                hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs sm:text-sm font-medium text-[#000922] mb-1.5 sm:mb-2"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="w-full h-11 sm:h-12 px-3 sm:px-4 rounded-lg border border-gray-300 bg-white text-[#000922] text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#04D522] focus:border-transparent transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs sm:text-sm font-medium text-[#000922] mb-1.5 sm:mb-2"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full h-11 sm:h-12 px-3 sm:px-4 rounded-lg border border-gray-300 bg-white text-[#000922] text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#04D522] focus:border-transparent transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="whatsapp"
                    className="block text-xs sm:text-sm font-medium text-[#000922] mb-1.5 sm:mb-2"
                  >
                    WhatsApp Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    required
                    className="w-full h-11 sm:h-12 px-3 sm:px-4 rounded-lg border border-gray-300 bg-white text-[#000922] text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#04D522] focus:border-transparent transition-all"
                    placeholder="+265 999 123 456"
                  />
                </div>

                <div className="pt-3 sm:pt-4 flex flex-col gap-2.5 sm:gap-3">
                  <button
                    type="submit"
                    className="w-full h-11 sm:h-12 rounded-lg bg-[#04D522] text-[#000922] text-sm sm:text-base font-bold hover:bg-opacity-90 active:scale-[0.98] transition-all"
                  >
                    Send Request
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="w-full h-11 sm:h-12 rounded-lg border-2 border-gray-300 text-gray-700 text-sm sm:text-base font-bold hover:bg-gray-50 active:scale-[0.98] transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
