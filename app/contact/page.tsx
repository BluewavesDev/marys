"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarCheck,
  ChevronDown,
  Clock,
  Factory,
  Globe2,
  GraduationCap,
  Handshake,
  Home,
  Landmark,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  ShieldCheck,
  Timer,
  UsersRound,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const heroBackground =
  'linear-gradient(rgba(0, 9, 34, 0.6), rgba(0, 9, 34, 0.8)), url("/house.png")';

const contactDetails = [
  {
    title: "Sales & Inquiries",
    value: "+265 999 67 36 27",
    Icon: Phone,
    href: "tel:+265999673627",
  },
  {
    title: "Email Us",
    value: "info@khomarys.com",
    Icon: Mail,
    href: "mailto:info@khomarys.com",
  },
  {
    title: "Business Hours",
    value: "Mon-Fri: 8:00 AM - 5:00 PM",
    supporting: ["Sat: 9:00 AM - 1:00 PM", "24/7 Emergency Support"],
    Icon: Clock,
  },
  {
    title: "Our Location",
    value: "Lilongwe, Malawi",
    Icon: MapPin,
  },
];

const quickActions = [
  {
    label: "Schedule Installation",
    Icon: CalendarCheck,
    href: "#",
  },
  {
    label: "Request Maintenance",
    Icon: ShieldCheck,
    href: "#",
  },
  {
    label: "Emergency Support",
    Icon: AlertTriangle,
    href: "#",
  },
  {
    label: "Partnership Inquiries",
    Icon: Handshake,
    href: "#",
  },
];

const partnershipHighlights = [
  {
    title: "Preferential Pricing",
    description:
      "Access exclusive partner rates on our full range of products and services.",
    Icon: BadgeCheck,
  },
  {
    title: "Dedicated Technical Support",
    description:
      "Get direct access to our expert technicians for planning and troubleshooting.",
    Icon: UsersRound,
  },
  {
    title: "Joint Marketing Opportunities",
    description:
      "Collaborate on marketing efforts to expand our collective reach.",
    Icon: Megaphone,
  },
  {
    title: "Product Training",
    description:
      "We provide comprehensive training for your teams on our systems.",
    Icon: GraduationCap,
  },
  {
    title: "Priority Scheduling",
    description:
      "Our partners receive priority for installations and service calls.",
    Icon: Timer,
  },
  {
    title: "Power Resilience Solutions",
    description:
      "Offer your clients our Malawi-proof systems with robust battery backups.",
    Icon: Zap,
  },
];

const faqs = [
  {
    question: "How do your systems work during power cuts?",
    answer:
      "All our systems are designed for Malawian realities. They come standard with high-capacity battery backups that keep your gate, access control, and intercom systems running during power outages.",
  },
  {
    question: "How long does a typical installation take?",
    answer:
      "A standard residential gate motor installation typically takes 4-6 hours. More complex projects may take longer, and we always provide a clear timeline after the initial site assessment.",
  },
  {
    question: "What kind of warranty do you offer?",
    answer:
      "We offer a 12-month warranty on hardware and a 6-month warranty on workmanship, giving you confidence in both our products and our installation standards.",
  },
  {
    question: "Can you service a system installed by another company?",
    answer:
      "Yes. Our experienced technicians can service and repair most major brands, even if we did not install them originally. Contact us for a maintenance quote.",
  },
  {
    question: "What areas in Malawi do you cover?",
    answer:
      "We primarily serve Lilongwe, Blantyre, Mzuzu, and Zomba, and we can travel to other districts on request.",
  },
];

const sectorsServed = [
  { label: "Residential", Icon: Home },
  { label: "Commercial", Icon: Building2 },
  { label: "Industrial", Icon: Factory },
  { label: "Institutional", Icon: GraduationCap },
  { label: "Government", Icon: Landmark },
  { label: "NGOs", Icon: Globe2 },
];

const ContactPage = () => {
  const mainRef = useRef(null);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    location: "Lilongwe",
    propertyType: "Residential",
    services: [] as string[],
    message: "",
    contactMethod: "call",
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      services: checked
        ? [...prev.services, value]
        : prev.services.filter((s) => s !== value),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create email subject and body
    const subject = encodeURIComponent(
      `Free Consultation Request from ${formData.fullName}`
    );
    const body = encodeURIComponent(
      `Contact Information:\n` +
        `Full Name: ${formData.fullName}\n` +
        `Phone: ${formData.phone}\n` +
        `Email: ${formData.email}\n\n` +
        `Property Details:\n` +
        `Location: ${formData.location}\n` +
        `Property Type: ${formData.propertyType}\n\n` +
        `Services Interested In: ${
          formData.services.join(", ") || "Not specified"
        }\n\n` +
        `Message:\n${formData.message}\n\n` +
        `Preferred Contact Method: ${formData.contactMethod}`
    );

    // Open default email client
    window.location.href = `mailto:info@khomarys.com?subject=${subject}&body=${body}`;

    // Optional: Reset form after submission
    setTimeout(() => {
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        location: "Lilongwe",
        propertyType: "Residential",
        services: [],
        message: "",
        contactMethod: "call",
      });
    }, 1000);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations
      gsap.from(".hero-title", {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".hero-subtitle", {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        clearProps: "all",
      });

      // Form animation
      gsap.from(".contact-form", {
        scrollTrigger: {
          trigger: ".contact-form",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        x: -50,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });

      // Contact details cards
      const contactCards = gsap.utils.toArray(".contact-card");
      contactCards.forEach((card, index) => {
        gsap.from(card as Element, {
          scrollTrigger: {
            trigger: card as Element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          y: 30,
          delay: index * 0.15,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "all",
        });
      });

      // Quick actions
      const quickActions = gsap.utils.toArray(".quick-action");
      quickActions.forEach((action, index) => {
        gsap.from(action as Element, {
          scrollTrigger: {
            trigger: action as Element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          scale: 0.95,
          delay: index * 0.1,
          duration: 0.6,
          ease: "back.out(1.7)",
          clearProps: "all",
        });
      });

      // Partnership benefits
      const partnerBenefits = gsap.utils.toArray(".partner-benefit");
      partnerBenefits.forEach((benefit, index) => {
        gsap.from(benefit as Element, {
          scrollTrigger: {
            trigger: benefit as Element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          y: 40,
          delay: index * 0.1,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "all",
        });
      });

      // FAQ items
      const faqItems = gsap.utils.toArray(".faq-item");
      faqItems.forEach((item, index) => {
        gsap.from(item as Element, {
          scrollTrigger: {
            trigger: item as Element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          x: -30,
          delay: index * 0.1,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "all",
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={mainRef} className="flex flex-col">
      <section className="px-4 py-12 sm:py-16 lg:py-24">
        <div
          className="mx-auto flex min-h-[400px] w-full max-w-6xl flex-col items-center justify-center gap-5 sm:gap-6 rounded-3xl px-5 py-10 text-center sm:min-h-[480px] sm:px-8 sm:py-12 lg:px-10"
          style={{
            backgroundImage: heroBackground,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
          aria-label="A modern, secure Malawian property with an automated gate."
        >
          <div className="flex max-w-3xl flex-col gap-3 sm:gap-4 text-white">
            <h1 className="hero-title text-2xl font-black leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
              Let&apos;s Secure Your Property Together
            </h1>
            <p className="hero-subtitle text-sm font-medium text-white/85 sm:text-base md:text-lg lg:text-xl">
              Get in touch for a free consultation and quote. Protecting what
              matters, intelligently.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12 sm:pb-16 lg:pb-24">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <form className="contact-form space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <label className="flex flex-col">
                  <span className="pb-2 text-base font-medium text-[#000922]">
                    Full Name*
                  </span>
                  <input
                    className="h-12 rounded-xl border border-gray-300 bg-gray-100 px-4 text-base text-[#000922] shadow-sm transition focus:border-[#04D522] focus:outline-none focus:ring-2 focus:ring-[#04D522]/40"
                    placeholder="Enter your full name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                  />
                </label>
                <label className="flex flex-col">
                  <span className="pb-2 text-base font-medium text-[#000922]">
                    Phone Number*
                  </span>
                  <input
                    className="h-12 rounded-xl border border-gray-300 bg-gray-100 px-4 text-base text-[#000922] shadow-sm transition focus:border-[#04D522] focus:outline-none focus:ring-2 focus:ring-[#04D522]/40"
                    placeholder="e.g., 0999 123 456"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </label>
              </div>
              <label className="flex flex-col">
                <span className="pb-2 text-base font-medium text-[#000922]">
                  Email Address*
                </span>
                <input
                  className="h-12 rounded-xl border border-gray-300 bg-gray-100 px-4 text-base text-[#000922] shadow-sm transition focus:border-[#04D522] focus:outline-none focus:ring-2 focus:ring-[#04D522]/40"
                  placeholder="your.email@example.com"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </label>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <label className="flex flex-col">
                  <span className="pb-2 text-base font-medium text-[#000922]">
                    Property Location
                  </span>
                  <select
                    className="h-12 rounded-xl border border-gray-300 bg-gray-100 px-4 text-base text-[#000922] shadow-sm transition focus:border-[#04D522] focus:outline-none focus:ring-2 focus:ring-[#04D522]/40"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                  >
                    <option value="Lilongwe">Lilongwe</option>
                    <option value="Blantyre">Blantyre</option>
                    <option value="Mzuzu">Mzuzu</option>
                    <option value="Zomba">Zomba</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
                <label className="flex flex-col">
                  <span className="pb-2 text-base font-medium text-[#000922]">
                    Property Type
                  </span>
                  <select
                    className="h-12 rounded-xl border border-gray-300 bg-gray-100 px-4 text-base text-[#000922] shadow-sm transition focus:border-[#04D522] focus:outline-none focus:ring-2 focus:ring-[#04D522]/40"
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleInputChange}
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Institutional">Institutional</option>
                  </select>
                </label>
              </div>
              <div>
                <p className="pb-3 text-base font-medium text-[#000922]">
                  Service Interested In
                </p>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  {[
                    "Gate Automation",
                    "Access Control",
                    "Intercom Systems",
                    "Accessories",
                    "Not Sure",
                  ].map((label) => (
                    <label
                      key={label}
                      className="flex items-center gap-2 text-sm text-[#000922]"
                    >
                      <input
                        className="size-5 rounded border-gray-300 text-[#04D522] focus:ring-[#04D522]/40"
                        type="checkbox"
                        name="services"
                        value={label}
                        checked={formData.services.includes(label)}
                        onChange={handleCheckboxChange}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>
              <label className="flex flex-col">
                <span className="pb-2 text-base font-medium text-[#000922]">
                  Message / Additional Details
                </span>
                <textarea
                  className="h-32 rounded-xl border border-gray-300 bg-gray-100 p-4 text-base text-[#000922] shadow-sm transition focus:border-[#04D522] focus:outline-none focus:ring-2 focus:ring-[#04D522]/40"
                  placeholder="Tell us more about your security needs..."
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                />
              </label>
              <div>
                <p className="pb-3 text-base font-medium text-[#000922]">
                  Preferred Contact Method
                </p>
                <div className="flex flex-col gap-4 md:flex-row">
                  {[
                    { label: "Call", value: "call" },
                    { label: "WhatsApp", value: "whatsapp" },
                    { label: "Email", value: "email" },
                  ].map(({ label, value }) => (
                    <label
                      key={value}
                      className="flex items-center gap-2 text-sm text-[#000922]"
                    >
                      <input
                        className="size-5 border-gray-300 text-[#04D522] focus:ring-[#04D522]/40"
                        type="radio"
                        name="contactMethod"
                        value={value}
                        checked={formData.contactMethod === value}
                        onChange={handleInputChange}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="pt-4">
                <button
                  className="flex h-12 w-full items-center justify-center rounded-xl bg-[#04D522] px-8 text-base font-semibold text-[#000922] transition hover:opacity-90 md:w-auto"
                  type="submit"
                >
                  Request Free Consultation
                  <ArrowRight className="ml-2 size-5" aria-hidden />
                </button>
                <p className="mt-3 text-xs text-gray-500">
                  We respect your privacy. Your information will not be shared.
                </p>
              </div>
            </form>
          </div>
          <div className="space-y-8">
            <div className="contact-card rounded-2xl border border-[#dce2d4] bg-gray-100 p-8 shadow-sm">
              <h3 className="mb-6 text-2xl font-bold text-[#000922]">
                Contact Information
              </h3>
              <div className="space-y-5">
                {contactDetails.map(
                  ({ title, value, supporting, Icon, href }) => (
                    <div key={title} className="flex items-start gap-4">
                      <Icon
                        className="mt-1 size-5 text-[#04D522]"
                        aria-hidden
                      />
                      <div className="text-sm text-[#000922]">
                        <p className="font-semibold">{title}</p>
                        {href ? (
                          <a
                            className="text-[#000922]/70 transition hover:text-[#04D522]"
                            href={href}
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="text-[#000922]/70">{value}</p>
                        )}
                        {supporting?.map((line) => (
                          <p key={line} className="text-[#000922]/70">
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
            <div className="contact-card rounded-2xl border border-[#dce2d4] bg-gray-100 p-8 shadow-sm">
              <h3 className="mb-6 text-2xl font-bold text-[#000922]">
                Quick Links
              </h3>
              <div className="space-y-3">
                <a
                  className="quick-action group flex items-center gap-3 text-sm font-medium text-[#000922]/80 transition hover:text-[#04D522] cursor-pointer"
                  href="mailto:info@khomarys.com?subject=Schedule Installation Request"
                >
                  <CalendarCheck
                    className="size-5 text-[#04D522] transition group-hover:translate-x-0.5"
                    aria-hidden
                  />
                  Schedule Installation
                </a>
                <a
                  className="quick-action group flex items-center gap-3 text-sm font-medium text-[#000922]/80 transition hover:text-[#04D522] cursor-pointer"
                  href="mailto:info@khomarys.com?subject=Maintenance Request"
                >
                  <ShieldCheck
                    className="size-5 text-[#04D522] transition group-hover:translate-x-0.5"
                    aria-hidden
                  />
                  Request Maintenance
                </a>
                <a
                  className="quick-action group flex items-center gap-3 text-sm font-medium text-[#000922]/80 transition hover:text-[#04D522] cursor-pointer"
                  href="tel:+265999673627"
                >
                  <AlertTriangle
                    className="size-5 text-[#04D522] transition group-hover:translate-x-0.5"
                    aria-hidden
                  />
                  Emergency Support
                </a>
                <a
                  className="quick-action group flex items-center gap-3 text-sm font-medium text-[#000922]/80 transition hover:text-[#04D522] cursor-pointer"
                  href="mailto:info@khomarys.com?subject=Partnership Inquiry"
                >
                  <Handshake
                    className="size-5 text-[#04D522] transition group-hover:translate-x-0.5"
                    aria-hidden
                  />
                  Partnership Inquiries
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 px-4 py-16 sm:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
              Partner With Us
            </h2>
            <p className="mt-4 text-lg text-[#000922]/70">
              We welcome partnerships with property developers, architects,
              security providers, and contractors to deliver exceptional value
              across Malawi.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {partnershipHighlights.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="partner-benefit flex items-start gap-4"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-[#04D522]/20 text-[#04D522]">
                  <Icon className="size-6" aria-hidden />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-[#000922]">
                    {title}
                  </h3>
                  <p className="text-sm text-[#000922]/70">{description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a
              href="mailto:info@khomarys.com?subject=Partnership Opportunity Inquiry&body=Hello Khomarys Security Systems,%0D%0A%0D%0AI am interested in exploring partnership opportunities with your company.%0D%0A%0D%0APlease contact me to discuss further.%0D%0A%0D%0AThank you."
              className="mx-auto flex h-12 items-center justify-center rounded-xl bg-[#04D522] px-6 text-base font-semibold text-[#000922] transition hover:opacity-90 cursor-pointer"
            >
              Explore Partnership Opportunities
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-lg text-[#000922]/70">
              Have a question? We&apos;ve got answers. If you cannot find what
              you are looking for, contact us directly.
            </p>
          </div>
          <div className="mx-auto w-full max-w-3xl space-y-4">
            {faqs.map(({ question, answer }) => (
              <details
                key={question}
                className="faq-item group rounded-2xl border border-[#dce2d4] bg-gray-100 p-6 shadow-sm"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-semibold text-[#000922]">
                  {question}
                  <ChevronDown
                    className="size-5 text-[#04D522] transition group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <p className="mt-4 text-sm text-[#000922]/70">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:pb-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
              Our Service Coverage
            </h2>
            <p className="mt-4 text-lg text-[#000922]/70">
              We proudly serve the major cities of Malawi and offer extended
              coverage nationwide.
            </p>
          </div>
          <div className="h-96 overflow-hidden rounded-2xl border border-[#dce2d4] shadow-lg">
            <iframe
              title="Malawi Service Coverage Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3947479.916892305!2d32.1643350198031!3d-13.26720194895088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1921f42296060c57%3A0x1d2117502c3ae981!2sMalawi!5e0!3m2!1sen!2sus!4v1695000000000"
              loading="lazy"
              className="h-full w-full border-0"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#04D522]/15 px-4 py-12">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 text-center">
          <h3 className="text-2xl font-bold text-[#000922]">
            Join 500+ satisfied clients who trust Khomarys with their security
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-70">
            {sectorsServed.map(({ label, Icon }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 text-[#000922]"
              >
                <Icon className="size-10" aria-hidden />
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#04D522] px-4 py-16">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 text-center text-[#000922]">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Ready to Upgrade Your Security?
          </h2>
          <p className="text-lg text-[#000922]/80">
            Secure your peace of mind today. Our team is ready to provide a
            tailored solution for your property.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-4 md:flex-row">
            <a
              className="flex h-14 w-full items-center justify-center rounded-xl bg-[#000922] px-8 text-lg font-semibold text-white transition hover:bg-black md:w-auto"
              href="tel:+265999673627"
            >
              <a
                className="flex h-14 w-full items-center justify-center rounded-xl border-2 border-[#000922] px-8 text-lg font-semibold text-[#000922] transition hover:bg-[#000922] hover:text-white md:w-auto"
                href="mailto:info@khomarys.com?subject=Schedule Consultation Request&body=Hello,%0D%0A%0D%0AI would like to schedule a consultation for security solutions.%0D%0A%0D%0APlease contact me at your earliest convenience.%0D%0A%0D%0AThank you."
              >
                <CalendarCheck className="mr-2 size-6" aria-hidden />
                Schedule Online
              </a>
              <CalendarCheck className="mr-2 size-6" aria-hidden />
              Schedule Online
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
