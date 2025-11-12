"use client";

import {
  AlarmClock,
  BookOpenCheck,
  CalendarCheck,
  CalendarDays,
  ClipboardCheck,
  Clock3,
  GraduationCap,
  Headset,
  LifeBuoy,
  Package,
  PhoneCall,
  Settings2,
  ShieldCheck,
  ThumbsUp,
  Wifi,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const heroBackground =
  'linear-gradient(rgba(0, 0, 0, 0.25), rgba(0, 0, 0, 0.55)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBzp12y8LOA8ujSY8OlRQUhdattcm_EvBqXe-U_8a6OKy61tMk1cwWISh6C4hxxtMx0YP8Klo6fAGmIUgXI3WnIGe5QfrghnvYySyvgM09--AdRxqII_H6z-DT7kYCCLhu8nPuyjzjTk9ZkDYGUxjrThTFMgnrKZCQ2PRexssIgfCeuSbhZGRAUlTek3Hm4PJbFBpXUs7OF5g6rrEHIi-Z5aRNeZIV5_4xZy4X_u9loK67AQV_DjgKGNhZjhW4nLbCSp3ERAYcpuc_y")';

const stages = [
  {
    step: "Stage 1",
    title: "Consultation & Assessment",
    description:
      "We start with a free discovery call and on-site evaluation to understand your risks, budget, and goals before drafting a plan.",
    Icon: ClipboardCheck,
  },
  {
    step: "Stage 2",
    title: "Design & Planning",
    description:
      "Our engineers craft a tailored system blueprint, select resilient components, and produce a clear project schedule.",
    Icon: Settings2,
  },
  {
    step: "Stage 3",
    title: "Installation & Commissioning",
    description:
      "Certified technicians install and test every element, minimising disruption while optimising performance.",
    Icon: Wrench,
  },
  {
    step: "Stage 4",
    title: "Handover & Training",
    description:
      "We walk you through the system, deliver documentation, and train your team until everyone is confident.",
    Icon: GraduationCap,
  },
  {
    step: "Stage 5",
    title: "After-Sales Support",
    description:
      "Enjoy warranty cover, rapid-response support, and preventative maintenance options whenever you need them.",
    Icon: Headset,
  },
];

const benefits = [
  {
    title: "No Surprises",
    description:
      "Transparent pricing and timelines keep your project on track from day one.",
    Icon: ThumbsUp,
  },
  {
    title: "Minimal Disruption",
    description:
      "Efficient workflows ensure installations blend around your daily routine.",
    Icon: Clock3,
  },
  {
    title: "Quality Assured",
    description:
      "We specify proven hardware and follow rigorous installation standards.",
    Icon: ShieldCheck,
  },
  {
    title: "Training Included",
    description:
      "Hands-on training helps your team feel confident using every feature.",
    Icon: BookOpenCheck,
  },
  {
    title: "Always Supported",
    description:
      "Dedicated support keeps your security running long after handover.",
    Icon: LifeBuoy,
  },
];

const qualityPillars = [
  {
    title: "Product Selection",
    description:
      "We source resilient components built to withstand Malawian realities.",
  },
  {
    title: "Technician Training",
    description:
      "Teams receive ongoing instruction on the latest security best practices.",
  },
  {
    title: "Warranty Backing",
    description:
      "Comprehensive warranties give you confidence in every installation.",
  },
  {
    title: "Installation Standards",
    description:
      "Detailed checklists guarantee safety, compliance, and longevity.",
  },
  {
    title: "Testing Protocols",
    description: "On-site testing validates performance before sign-off.",
  },
  {
    title: "Feedback Integration",
    description:
      "Client feedback fuels continuous improvements in our process.",
  },
];

const emergencySupport = [
  {
    title: "Emergency Response",
    description: "Rapid on-site assistance for urgent issues that can’t wait.",
    Icon: AlarmClock,
  },
  {
    title: "Remote Diagnostics",
    description: "Phone and remote access support for fast troubleshooting.",
    Icon: Wifi,
  },
  {
    title: "Spare Parts Availability",
    description:
      "Local inventory of mission-critical components ready to deploy.",
    Icon: Package,
  },
  {
    title: "Scheduled Maintenance",
    description:
      "Preventative servicing that keeps your system performing for years.",
    Icon: CalendarCheck,
  },
  {
    title: "Technical Expertise",
    description:
      "Seasoned engineers who understand complex security ecosystems.",
    Icon: Settings2,
  },
];

const ProcessPage = () => {
  const mainRef = useRef(null);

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

      // Stage cards
      const stageCards = gsap.utils.toArray(".stage-card");
      stageCards.forEach((card, index) => {
        gsap.from(card as Element, {
          scrollTrigger: {
            trigger: card as Element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          y: 50,
          delay: index * 0.15,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "all",
        });
      });

      // Benefit cards
      const benefitCards = gsap.utils.toArray(".benefit-card");
      benefitCards.forEach((card, index) => {
        gsap.from(card as Element, {
          scrollTrigger: {
            trigger: card as Element,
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

      // Quality pillars
      const qualityPillars = gsap.utils.toArray(".quality-pillar");
      qualityPillars.forEach((pillar, index) => {
        gsap.from(pillar as Element, {
          scrollTrigger: {
            trigger: pillar as Element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          y: 30,
          delay: index * 0.1,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "all",
        });
      });

      // Service map image
      gsap.from(".service-map", {
        scrollTrigger: {
          trigger: ".service-map",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });

      // Emergency support items
      const supportItems = gsap.utils.toArray(".support-item");
      supportItems.forEach((item, index) => {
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

      // CTA section
      gsap.from(".cta-section", {
        scrollTrigger: {
          trigger: ".cta-section",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={mainRef} className="flex flex-col">
      <section className="px-4 py-12 sm:py-16 lg:py-24">
        <div
          className="mx-auto flex min-h-[380px] w-full max-w-6xl flex-col items-center justify-center gap-5 sm:gap-6 rounded-3xl px-5 py-10 text-center text-white sm:min-h-[420px] sm:px-8 sm:py-12 lg:min-h-[520px] lg:px-10"
          style={{ backgroundImage: heroBackground }}
          aria-label="A professional technician carefully installing an automated gate system."
        >
          <div className="flex max-w-3xl flex-col gap-3 sm:gap-4">
            <h1 className="hero-title text-2xl font-black leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
              From Consultation to Installation: Your Security Journey
            </h1>
            <p className="hero-subtitle text-sm font-medium text-white/80 sm:text-base md:text-lg lg:text-xl">
              Professional service delivery at every step. Protecting what
              matters, intelligently.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16 lg:py-24">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
            Our 5-Stage Process for Peace of Mind
          </h2>
          <p className="mt-4 max-w-3xl text-base text-[#000922]/70 sm:text-lg">
            A refined, transparent journey that keeps you informed from the
            first call to ongoing support.
          </p>
        </div>
        <div className="mx-auto mt-12 w-full max-w-5xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-5">
            {stages.map(({ step, title, description, Icon }, index) => {
              const stageProgress = ((index + 1) / stages.length) * 100;

              return (
                <div
                  key={step}
                  className="stage-card flex h-full flex-col gap-4 rounded-2xl bg-gray-100/90 p-6 shadow-sm ring-1 ring-[#dce2d4] transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#04D522]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#000922]">
                      {step}
                    </span>
                    <span className="flex size-10 items-center justify-center rounded-full bg-[#04D522]/15">
                      <Icon className="size-5 text-[#04D522]" aria-hidden />
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-[#000922]">
                      {title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#000922]/75">
                      {description}
                    </p>
                  </div>
                  <div className="mt-auto">
                    <div className="h-1 w-full rounded-full bg-[#04D522]/20">
                      <div
                        className="h-1 rounded-full bg-[#04D522]"
                        style={{ width: `${stageProgress}%` }}
                        aria-hidden
                      />
                    </div>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#000922]/50">
                      {index + 1} of {stages.length}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gray-100 px-4 py-16 sm:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
          <div className="text-center">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
              Proven Service Delivery Excellence
            </h2>
            <p className="mt-4 max-w-3xl text-base text-[#000922]/70 sm:mx-auto sm:text-lg">
              Our structured process ensures a seamless experience from start to
              finish, giving you reliability and peace of mind.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {benefits.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="benefit-card flex h-full flex-col items-center gap-3 rounded-2xl border border-[#dce2d4] bg-gray-100 p-6 text-center shadow-sm"
              >
                <Icon className="size-10 text-[#04D522]" aria-hidden />
                <h3 className="text-lg font-semibold text-[#000922]">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-[#000922]/70">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-16 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
              Our Commitment to Quality
            </h2>
            <p className="text-base text-[#000922]/75 sm:text-lg">
              Every step is guided by rigorous standards so your system is
              reliable, durable, and ready for Malawi’s realities.
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {qualityPillars.map(({ title, description }) => (
                <div
                  key={title}
                  className="quality-pillar flex flex-col gap-2 border-t border-[#dce2d4] pt-4"
                >
                  <p className="text-sm font-medium uppercase tracking-[0.12em] text-[#04D522]">
                    {title}
                  </p>
                  <p className="text-sm leading-relaxed text-[#000922]/75">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
              Serving All of Malawi
            </h2>
            <p className="text-base text-[#000922]/75 sm:text-lg">
              Teams across the country provide prompt, reliable service for
              homes, businesses, and public facilities.
            </p>
            <div className="service-map overflow-hidden rounded-3xl border border-[#dce2d4] shadow-lg">
              <div className="relative w-full" style={{ aspectRatio: "4 / 3" }}>
                <Image
                  alt="A map of Malawi showing primary service coverage areas."
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 80vw, 100vw"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVo6pwmpXYIsM7q-uS2usSe7qNmtps72bzFVejULgLw6avzKdB03rAKh1s4XiNLtvDgKiQ8Kh8W0SRoobEH8bktMSMhiUH5BWAcvOK2IoAQGIGoFAfhxFeqBFd3228TKqbNsw8Mzdtx5fLJbvTXjlX6xA5QumwJwcTcTH8zWt8bncOj2XzFmNHl8z-BTSMJD1tRT0eXK-eLWs7Yjyl2TrqQyssr932fbtSmTomu0LGpKt2hTOVu4arn3T4gyM3rHGl4rfK1ZRxRJl7"
                />
              </div>
            </div>
            <p className="text-sm text-[#000922]/60">
              Primary service areas include Lilongwe, Blantyre, Mzuzu, and
              Zomba, with nationwide coverage available on request.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#000922] px-4 py-16 text-white sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              24/7 Technical Support When You Need It Most
            </h2>
            <p className="text-base text-white/75 sm:text-lg">
              Security issues don’t keep business hours—and neither do we. Our
              dedicated support team is always on standby.
            </p>
            <a
              className="mt-4 inline-flex items-center gap-3 text-2xl font-semibold text-[#04D522] transition hover:text-[#04D522]/80 sm:text-3xl"
              href="tel:+265123456789"
            >
              <PhoneCall className="size-7" aria-hidden />
              Call Us: +265 123 456 789
            </a>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {emergencySupport.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="support-item flex items-start gap-3 rounded-2xl border border-white/20 bg-gray-100/5 p-4"
              >
                <Icon className="mt-1 size-6 text-[#04D522]" aria-hidden />
                <div>
                  <h3 className="text-base font-semibold">{title}</h3>
                  <p className="text-sm text-white/70">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-24">
        <div className="cta-section mx-auto flex w-full max-w-4xl flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
            Ready to Secure Your Property?
          </h2>
          <p className="max-w-2xl text-base text-[#000922]/75 sm:text-lg">
            Take the first step toward robust, intelligent security tailored for
            Malawi. Our team is ready for a free, no-obligation consultation.
          </p>
          <button className="flex h-12 items-center justify-center rounded-xl bg-[#04D522] px-6 text-base font-semibold text-[#000922] transition hover:opacity-90">
            <CalendarDays className="mr-2 size-5" aria-hidden />
            Schedule Your Free Consultation
          </button>
        </div>
      </section>
    </main>
  );
};

export default ProcessPage;



