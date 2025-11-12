"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertTriangle,
  BatteryCharging,
  Building,
  Building2,
  CalendarDays,
  CheckCircle2,
  DoorOpen,
  Factory,
  Home,
  Hospital,
  Key,
  Lock,
  OctagonAlert,
  PhoneCall,
  Puzzle,
  Radar,
  School,
  Video,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const heroBackground =
  'linear-gradient(rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.55)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDAvJf8cmJYz7kfWGy5gQvdU2W4RlwvGHHU7aCoU4Wz2T0ViKgU8jHB2R60Xt1_ZdK-v-jlToogUKLJVLDbi-DWNpIc6SxK7DDzFlgxZOBRYW2GMCg7lk_28nidm7xqwtdAFlLkrl-M1UT_R8QyQTo0FL1K1MkOkFnuWSyKSGym4eKUAfyoWS4MmOeSseKDgjJUUt9JdHsFdF_RdZxeixMtSwcPNdZO5UMw0SaC6bdAinjsUMo9fvyVmAjfBVOSfauWXdTACqOLF0f3")';

const slidingGateFeatures = [
  "Drive 500 and 1000 series options to match a wide range of gate weights.",
  "Weather-resistant housings engineered for the Malawian climate.",
  "Energy-efficient motors paired with dependable battery backups.",
];

const swingGateFeatures = [
  "Single or double leaf automation to suit your property layout.",
  "Advanced obstacle detection keeps vehicles and pedestrians safe.",
  "Solar-ready configurations for maximum uptime during power cuts.",
];

const accessControlItems = [
  {
    title: "Remote Controls",
    description:
      "Multi-channel remotes with rolling code technology for secure, long-range control.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbryhDM32NDIaPGfxUFQaDmVr4Ssni03HeozV781jPaoOJshI_x9LDBV-TH49f43LOy5LK65jQw3U4h5gIcSxZoVQl-qQ0tcN_b7ylfYVMOxF9X6L-R2oLuwTuI-gjdcLTyt3tZaUwKaSjQlX5WZ6NcBiwaYt6k_2y-44XTkJ53Nc7_oqIIpuVDv_hKcudVDQFuLF_I60viVBSaGwK1-Xl5YPGE5BZKE_CULPn1O-Z5QE4G_kMvyJ3KiI9qHop3lu1f9TvimvsoVPQ",
    alt: "A collection of remote controls for gates and garages.",
  },
  {
    title: "Receivers",
    description:
      "Universal, weather-proof receivers that integrate cleanly with new or legacy systems.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiWmux2VAUZ5vYN2oveJEm0uOpRvYR50putV9ZELlZ8pOENYti-wo7LDYj3Sfo6Y--NN3iJuvGtepq7X6aBJKueNVf4QE9aLthtNUEvvL7PbZ9KNsQa0TQLGHUeG4jIbJ1ttRmixgX_h1EfN9922Q1RQYeHsoifCBhHFxFnbum7cuyR4DbtoxgEAbEZUAWgCvd5tzDr6wbgzhyII0ZqAxkgBchEBBpxcIgA3q207BUqO_e6qK0ze4M-uwiWkp2JXKXau9GviZzrfM4",
    alt: "A secure receiver unit mounted on a wall.",
  },
  {
    title: "Keypads & RFID",
    description:
      "Standalone or networked keypads with RFID and biometric compatibility for layered security.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzSt-DcuSOHttkaCkK0W2TnWC_vUxVKoqL5VCluIm-YR08vLcoGsKfpBQ7sY21i5WLdAK2iP4WbAmFRDqaeFjWvQiXhyI108FdA1NMwO3HNkyVtugAKGEXAvVKZWR_dS3GqTAJpOwNuz780oFKhM5lLVGrRN0nJU95HurmlgRH3RGh2VfnjNItuaFe2vbofdp3vgM1GT51-gHmfI5JUp_J45Hmd4lGo4960iOrnann-OhRdcy2glbcbljm4PBpHid_eon9lXHjHz5x",
    alt: "A person entering a code on a digital keypad.",
  },
];

const intercomApplications = [
  { label: "Residential", Icon: Home },
  { label: "Apartments", Icon: Building2 },
  { label: "Offices", Icon: Building },
  { label: "Industrial", Icon: Factory },
  { label: "Schools", Icon: School },
  { label: "Healthcare", Icon: Hospital },
];

const accessoryItems = [
  {
    title: "Safety Beams",
    description:
      "Infrared sensors that stop gates from closing on vehicles or pedestrians.",
    Icon: Radar,
  },
  {
    title: "Battery Backup",
    description:
      "Uninterrupted power supplies that keep systems online during outages.",
    Icon: BatteryCharging,
  },
  {
    title: "Warning Lights & Sirens",
    description:
      "Visual and audible alerts that announce gate movement and security breaches.",
    Icon: AlertTriangle,
  },
  {
    title: "Loop Detectors",
    description: "Hands-free vehicle detection for seamless entry and exit.",
    Icon: Puzzle,
  },
  {
    title: "Magnetic Locks",
    description:
      "High-strength electromagnetic locks that add a final layer of security.",
    Icon: Lock,
  },
  {
    title: "Emergency Stop",
    description:
      "Manual override buttons for immediate intervention during an emergency.",
    Icon: OctagonAlert,
  },
];

const SolutionsPage = () => {
  const mainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations  Keypads & RFID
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

      gsap.from(".hero-button", {
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        delay: 0.4,
        ease: "back.out(1.7)",
        clearProps: "all",
      });

      // Solution category cards
      const categoryCards = gsap.utils.toArray(".category-card");
      categoryCards.forEach((card, index) => {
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

      // Gate automation section
      gsap.from(".gate-content", {
        scrollTrigger: {
          trigger: ".gate-content",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        x: -50,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".gate-image", {
        scrollTrigger: {
          trigger: ".gate-image",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        x: 50,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });

      // Access control items
      const accessItems = gsap.utils.toArray(".access-item");
      accessItems.forEach((item, index) => {
        gsap.from(item as Element, {
          scrollTrigger: {
            trigger: item as Element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          y: 40,
          delay: index * 0.2,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "all",
        });
      });

      // Intercom section
      gsap.from(".intercom-image", {
        scrollTrigger: {
          trigger: ".intercom-image",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        x: -50,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".intercom-content", {
        scrollTrigger: {
          trigger: ".intercom-content",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        x: 50,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });

      // Accessory items
      const accessoryItems = gsap.utils.toArray(".accessory-item");
      accessoryItems.forEach((item, index) => {
        gsap.from(item as Element, {
          scrollTrigger: {
            trigger: item as Element,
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
          className="mx-auto flex min-h-[380px] w-full max-w-6xl flex-col justify-end gap-6 sm:gap-8 rounded-3xl px-5 pb-10 text-white sm:min-h-[420px] sm:px-8 sm:pb-12 lg:min-h-[520px] lg:px-10"
          style={{ backgroundImage: heroBackground }}
          aria-label="An elegant automated gate at a modern Malawian property at dusk."
        >
          <div className="max-w-3xl space-y-3 sm:space-y-4">
            <h1 className="hero-title text-2xl font-black leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
              Comprehensive Security Solutions for Every Need
            </h1>
            <p className="hero-subtitle text-sm font-medium text-white/80 sm:text-base md:text-lg lg:text-xl">
              From residential homes to industrial facilities, we protect what
              matters most with resilient, intelligent technology.
            </p>
          </div>
          <button className="hero-button flex w-full max-w-xs items-center justify-center rounded-xl bg-[#04D522] px-5 py-2.5 text-xs font-semibold text-[#000922] transition hover:opacity-90 sm:px-6 sm:py-3 sm:text-sm md:text-base">
            Explore Our Solutions
          </button>
        </div>
      </section>

      <section className="px-4 pb-12 sm:pb-16 lg:pb-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
            Our Solution Categories
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[#000922]/70 sm:text-lg">
            Intelligent systems engineered around Malawi’s power realities and
            security needs.
          </p>
        </div>
        <div className="mx-auto mt-12 grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href="/solutions/gate-automation"
            className="category-card flex h-full flex-col items-center rounded-2xl border border-[#dce2d4] bg-gray-100 p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex size-16 items-center justify-center rounded-full bg-[#04D522]/20 text-[#04D522]">
              <DoorOpen className="size-8" aria-hidden />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-[#000922]">
              Gate Automation
            </h3>
            <p className="mt-3 grow text-base leading-relaxed text-[#000922]/75">
              Reliable gate motors and controls that keep vehicles moving
              smoothly and securely.
            </p>
          </a>

          <a
            href="/solutions/access-control"
            className="category-card flex h-full flex-col items-center rounded-2xl border border-[#dce2d4] bg-gray-100 p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex size-16 items-center justify-center rounded-full bg-[#04D522]/20 text-[#04D522]">
              <Key className="size-8" aria-hidden />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-[#000922]">
              Access Control
            </h3>
            <p className="mt-3 grow text-base leading-relaxed text-[#000922]/75">
              Smart entry systems that ensure only authorised people get through
              your doors and gates.
            </p>
          </a>

          <a
            href="/solutions/intercom-systems"
            className="category-card flex h-full flex-col items-center rounded-2xl border border-[#dce2d4] bg-gray-100 p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex size-16 items-center justify-center rounded-full bg-[#04D522]/20 text-[#04D522]">
              <Video className="size-8" aria-hidden />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-[#000922]">
              Intercom Systems
            </h3>
            <p className="mt-3 grow text-base leading-relaxed text-[#000922]/75">
              Crystal-clear audio and video communication for confident visitor
              screening.
            </p>
          </a>

          <a
            href="/solutions/security-accessories"
            className="category-card flex h-full flex-col items-center rounded-2xl border border-[#dce2d4] bg-gray-100 p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex size-16 items-center justify-center rounded-full bg-[#04D522]/20 text-[#04D522]">
              <Puzzle className="size-8" aria-hidden />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-[#000922]">
              Security Accessories
            </h3>
            <p className="mt-3 grow text-base leading-relaxed text-[#000922]/75">
              Essential add-ons that complete your protection stack and boost
              reliability.
            </p>
          </a>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
            Smooth, Reliable Gate Automation
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[#000922]/70 sm:text-lg">
            Never leave your vehicle to open gates manually again—let our
            systems do the work for you.
          </p>
        </div>
        <div className="mx-auto mt-12 grid w-full max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="gate-content flex flex-col gap-10">
            <div>
              <h3 className="text-2xl font-semibold text-[#000922]">
                Sliding Gate Motors
              </h3>
              <p className="mt-2 text-base text-[#000922]/70">
                Ideal when driveway space is tight, our sliding motors are
                robust, smooth, and built to last.
              </p>
              <ul className="mt-5 space-y-3">
                {slidingGateFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-left"
                  >
                    <CheckCircle2
                      className="mt-1 size-5 text-[#04D522]"
                      aria-hidden
                    />
                    <span className="text-base text-[#000922]/80">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#000922]">
                Swing Gate Motors
              </h3>
              <p className="mt-2 text-base text-[#000922]/70">
                Elegant entrances deserve an elegant automation system—powerful,
                safe, and reliable.
              </p>
              <ul className="mt-5 space-y-3">
                {swingGateFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-left"
                  >
                    <CheckCircle2
                      className="mt-1 size-5 text-[#04D522]"
                      aria-hidden
                    />
                    <span className="text-base text-[#000922]/80">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="gate-image rounded-3xl bg-gray-100 p-1 shadow-xl">
            <div
              className="relative w-full overflow-hidden rounded-[26px]"
              style={{ aspectRatio: "4 / 3" }}
            >
              <Image
                alt="A modern sliding gate motor installed on a track."
                className="object-cover"
                fill
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 80vw, 100vw"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDDDu0-2rdC9vIMgaGpgSdGEree859pnEFB9f1a0QCx1yAxu38gOnt1iehja86S7lGoT2j4LB7MjQvGldM-6-NWlbhMSD8bxMNuYdMWodw8SGARZvwrWN3E0M1mizkWBlPqbjG4gO7-cBT84T2KAANTwp-wpoDimraZtPqvVMXpQCkNrGWi5NxJk1PVE9hsdlMlN6wrwx6X8Jf6qyqoUlKEpzzcXJpyOH4Q-8ipCa-L2LW0bMR0g48RLDONWaM_27FBpIGGsZy6onQ"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-6xl rounded-3xl bg-gray-100 px-6 py-12 sm:px-10">
          <div className="text-center">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
              Secure, Convenient Entry Control
            </h2>
            <p className="mt-4 text-base text-[#000922]/70 sm:text-lg">
              Manage who comes and goes with access control hardware that never
              compromises on security.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {accessControlItems.map(({ title, description, src, alt }) => (
              <div
                key={title}
                className="access-item flex flex-col items-center text-center"
              >
                <div className="relative h-48 w-full overflow-hidden rounded-2xl">
                  <Image
                    alt={alt}
                    className="object-cover"
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    src={src}
                  />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-[#000922]">
                  {title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#000922]/75">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
            See Who&apos;s Calling Before You Answer
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[#000922]/70 sm:text-lg">
            Communicate clearly and securely with smart intercom systems that
            connect you to every entrance.
          </p>
        </div>
        <div className="mx-auto mt-12 grid w-full max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="intercom-image rounded-3xl bg-gray-100 p-1 shadow-xl">
            <div
              className="relative w-full overflow-hidden rounded-[26px]"
              style={{ aspectRatio: "4 / 3" }}
            >
              <Image
                alt="A modern video intercom unit mounted next to a front door."
                className="object-cover"
                fill
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 80vw, 100vw"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpCXHm4Ca3ZlrjD8JFoRMqXpw_F0D9uzTQUzs0oX83jEARU4nn3jJqJdZJc19zhTu6b0Tj-r37q3qNEqgkDYfSMfXmCZXdgvwaGXpBO6_YtNt_ZzqwSUEFK-70UIm0_JjnLk_gUNuEDwZJC0R8WtPsLs90-FTF4lnnLkJ3dV--HTLVVQ9JdY9lczJrUUNgidQZq0fI2ZrK8jPJ1Pq2xk0AiHdtp4ksyOvCcRusySeulsjQPj6gmga7V6JukYuAaYJYK2wsieWU1VFf"
              />
            </div>
          </div>
          <div className="intercom-content flex flex-col gap-8">
            <div>
              <h3 className="text-2xl font-semibold text-[#000922]">
                Audio Intercom Units
              </h3>
              <p className="mt-2 text-base text-[#000922]/70">
                Clear two-way communication with integrated door release
                functions and simple controls.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#000922]">
                Video Intercom Units
              </h3>
              <p className="mt-2 text-base text-[#000922]/70">
                High-definition video, night vision, and smartphone integration
                keep you connected anywhere.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-[#000922]">
                Applications Served
              </h4>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {intercomApplications.map(({ label, Icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-xl bg-gray-100 px-3 py-2 text-left"
                  >
                    <Icon className="size-5 text-[#04D522]" aria-hidden />
                    <span className="text-sm font-medium text-[#000922]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
            Complete Your Security Ecosystem
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[#000922]/70 sm:text-lg">
            Upgrade every installation with best-in-class accessories for
            performance, safety, and uptime.
          </p>
        </div>
        <div className="mx-auto mt-12 grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {accessoryItems.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="accessory-item flex h-full flex-col rounded-2xl border border-[#dce2d4] bg-gray-100 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Icon className="size-10 text-[#04D522]" aria-hidden />
              <h3 className="mt-4 text-xl font-semibold text-[#000922]">
                {title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#000922]/75">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="cta-section mx-auto flex w-full max-w-5xl flex-col items-center gap-6 rounded-3xl bg-gray-100 px-6 py-10 text-center shadow-2xl sm:px-12 sm:py-16">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
            Not Sure Which Solution You Need?
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-[#000922]/75 sm:text-lg">
            Our engineers are ready to help you design the perfect, resilient
            security system for your property.
          </p>
          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <button className="flex h-12 items-center justify-center rounded-xl bg-[#04D522] px-6 text-base font-semibold text-[#000922] transition hover:opacity-90">
              <CalendarDays className="mr-2 size-5" aria-hidden />
              Schedule a Free Security Assessment
            </button>
            <button className="flex h-12 items-center justify-center rounded-xl border border-[#04D522] px-6 text-base font-semibold text-[#04D522] transition hover:bg-[#04D522]/10">
              <PhoneCall className="mr-2 size-5" aria-hidden />
              Call Us Now
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SolutionsPage;
