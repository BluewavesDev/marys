"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCheck,
  Headset,
  MapPin,
  ShieldCheck,
  Smile,
  Star,
  StarHalf,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const heroBackground =
  'linear-gradient(rgba(25, 30, 20, 0.4), rgba(25, 30, 20, 0.7)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAuumO6dNOTxLj0_FC6Qx9fpAuiRMkcz8tBy5LK6w09nbEaumjjkX1L3FdOnPJUR_FrQZVLe3-UfWT_MiPmK8VinzRXosnNLQzpm4L_DysF7p2jLYBDRJ2Ow_XoNcox697kcOdHVKkC4mKRljxkgLzDazPJaJvgriYYM7MEYmZwmSDISPfQo7M6ofy_VugXQUPQnb3U35m29U2EhgANpGDMxQ5E5zYdtevDxR_BN-_FKxAEuV0Aqgyy5-WU9PZmLSVucAeka3VDXDwI")';

const portfolioCategories = [
  { label: "All", isActive: true },
  { label: "Residential" },
  { label: "Commercial" },
  { label: "Industrial" },
  { label: "Institutional" },
];

const portfolioItems = [
  {
    category: "Residential",
    title: "Executive Residence",
    location: "Lilongwe",
    description:
      "Solutions: Automated sliding gate, video intercom, perimeter electric fence.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDbhW8tTqoNV1IlBl7ItTryIoOhXWyfNk_vSoQcLcE1ZKOT_rX6G8fns-vsQs6ISNO24aJwXzV8qQXcSwIBILTHwIHUq7Wr3vQUrmr9OHC4BSl1k_rsD3ko8hK86Urz-GZeBQlaSKVIlm2cMnJRANT56DnzFiff0YuU74vgRZVxoradb6yfqrm7pDTNG1Uzbiwhw_9Z8ZfMiLX1AcxZ2pYPY_VXJTRS0BvRHZXbxytfs1FHFDVLaY25DNemJZGDJoKKBILBnAwkOl-G",
    imageAlt: "Secure entrance of a modern executive residence",
  },
  {
    category: "Commercial",
    title: "Commercial Office Park",
    location: "Blantyre",
    description:
      "Solutions: High-traffic boom barriers, biometric access control, CCTV integration.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBLeRQH8uENriG4li2riXlegeEAW5wW-YbL7cavEpZv8C955EW4JUNvPxgyEETFrSlc1T--ApaTaD_RF5-8mr0dYpmtnIymZgHq-9jO6DDLPgM7XeP8CcUfnSux1Y7omtr6sr55mpIAnXLatieU9OHzvq2BP_IWLoIJaHm-3K5AlU_LqvQCAvJdzRuDVmSQKTTvm4OzcbyS6OHYluaBy4D3ZwJs0CnxXHox5U2gvwKdwYSzfiBMo3xgZKHvRoHnbfWpyMa7dKMc7ijZ",
    imageAlt:
      "Entrance to a modern commercial office park with access control system",
  },
  {
    category: "Residential",
    title: "Gated Community",
    location: "Mzuzu",
    description:
      "Solutions: Centralized intercom system, resident access cards, visitor management.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD20xBfCscV6slFck4gmx8WsijtCwnuqeGLOB2j17UUodeVJ0fRLXAgWgObSEIwIUnC6ky1rp9RIwgUiJFiSqsC_dl4dPcIIMrwdUzyZYCZc339vU8iI3UPF3i8QS-F_SbtJgemqV_JyeBWc8ehKbTP3HQC8-5kn549GtTKXHZQqyXzaH_NzL3rpX2DIL3kSlhx8bmrlpT2j7XVt-ariWIstvkpFDf-Mpk44PanJQtwP3BylueQaFujsIhESFGlXHhDGRun4ZFi-FQg",
    imageAlt: "The entrance to a secure gated community",
  },
  {
    category: "Industrial",
    title: "Manufacturing Plant",
    location: "Zomba",
    description:
      "Solutions: Heavy-duty sliding gate, vehicle access control, integrated alarms.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDBRWepMceWPzMxSBVXJLySu6Ft5oZCD4SYtooTr0XXz0rWvcS_SfaHq6QZogPvD4c4bkBXfbLNiIPyfqWlP8UvTtM0lsERPjFVxG-l41SZWEv64xcJES5ZBuRxpPTfYfPW3qH9lolx6sGLBNpog9k4SYpHmzqDXvM23bLjJ6Mw62fNgb5dCetMjRHe4aJ6UVnCt58FdSheP0CpEgCeWSWR_kaIkHz6yKkDRV_RQ8tCvDeYJfs34s3yfp0tArCj_KhC0u4HJXgvHMJz",
    imageAlt: "A large manufacturing plant with high-security fencing",
  },
  {
    category: "Institutional",
    title: "International School",
    location: "Lilongwe",
    description:
      "Solutions: Time-based access control for staff, secure drop-off zone management.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAGi1652MxwoOIPXF5Lxnl2sIFEPoh97W0E0HV77uXL1qesz4wioRe_EE0E93zCsRyFqVLq_YDficxqeGHqO_4OrhG_ehqegDxKMZ1Fk_AuO62LkqsEarOB_y3-1KRi4rp3O--JpuYLF_CSYUG8gZcOOu8fCuejRgo0xYAqrTPqUUHgozxt4UADrJVvs8s8-t00C0pJWPvsMgT8q_RTgEUO52W5QnDHrgpQ15SUCWml-T70Pcq8kLDrpcGiwtBUn9TZJel0zV0EdVnM",
    imageAlt: "The modern campus of an international school",
  },
  {
    category: "Commercial",
    title: "Hotel & Conference Center",
    location: "Blantyre",
    description:
      "Solutions: Guest parking management system, automated entry for VIPs.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDlVi27KRb9KjVstXuzdnm628y4rEOrFSI9HqaLWL58w6SjL7HD7VM5jQjm9aPOl2GVYDX-iDcnoKIVzay3QoJt1H3g9TWeqK0qMjK0U5KsNfpiuyk4DLUHnQv6wZxIn8AwmFbbJq-T6iMLhjrCExsxiZzt9xiU_R2UdHimLH3PzKyt5mhQFJrZ2Mza7GN3uUC52P-Xvz8CjLU4bN9zGwl_XuTv9j7g-Mpd0bIDC1WzCN8YS-0FTSKqLBPmM6SKxw4XoamYyPOHln-C",
    imageAlt: "Exterior of a luxurious hotel and conference center",
  },
];

const testimonials = [
  {
    quote:
      "The automated gate is a game-changer. No more getting out in the rain! The team was professional, and their understanding of power backup solutions gave us total peace of mind.",
    name: "A. Banda",
    role: "Homeowner, Lilongwe",
    rating: 5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA-bfaxyIGsN9VkTuQ24ro6aPzeQZJyagEfaRLk8zz1qXjXTDIojki31d1DuLXAlVPzkTz0ymNh9ukJXwksll2Vz7LH2rhEeBWSdzU0FJYQdO2u5T__1ZkFpsSlyflvY3iK7N4GV-bjzEc6FEKhTzMT-m4p7KCi7Y_p4HvccKXfEo6oZLwjqsm-7EFNDN_REGG7l9ye-RSBwl1JPFLoNeng9q2pku7eVrfp4aimC4xmy4qWHw9pQvt84sV-C70eAu6xW7FUYpoMzOp3",
  },
  {
    quote:
      "Khomarys secured our entire office park. Their access control system is robust and reliable, and their local support team is incredibly responsive. Highly recommended for any commercial project.",
    name: "J. Phiri",
    role: "Facility Manager, Blantyre",
    rating: 5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCS9k5-c6MlQX1-lK08kWj7r5U1YZlY2HnNIVBNthl3XilgRdjLC2JYJeMG_z099aiopUwljeWV9Wm8nlCidaktDiFu6vYieAvHNXHSfBB49mZQZ3Q6Fnka-hCakAgtLOksfRfjeeu5aUvfKZTiImxBs2UPuLZLMXTZAeOpNL9zDDraO6MJ24zApzGP5nmyC8jfhacErvU2qIPO1m8-IvlvgN_yWdo_3nYxqe8gRTNtqhiiwTyGDcs-5NSJc-SCA0pEIK1D7K739-nw",
  },
  {
    quote:
      "We needed a durable solution for our factory entrance. The heavy-duty gate they installed has performed flawlessly, even with constant use. Their expertise in industrial applications is evident.",
    name: "Zomba Processing Ltd.",
    role: "Operations Director",
    rating: 4.5,
  },
];

const stats = [
  {
    value: "500+",
    label: "Successful Installations",
    Icon: CheckCheck,
  },
  {
    value: "95%",
    label: "Client Satisfaction",
    Icon: Smile,
  },
  {
    value: "4",
    label: "Major Cities Covered",
    Icon: Building2,
  },
  {
    value: "5-Year",
    label: "Average System Lifespan",
    Icon: ShieldCheck,
  },
  {
    value: "24-Hour",
    label: "Average Response Time",
    Icon: Headset,
  },
];

const ProjectsPage = () => {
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

      // Portfolio category buttons
      const categoryButtons = gsap.utils.toArray(".category-button");
      categoryButtons.forEach((button, index) => {
        gsap.from(button as Element, {
          scrollTrigger: {
            trigger: button as Element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          scale: 0.9,
          delay: index * 0.1,
          duration: 0.5,
          ease: "back.out(1.7)",
          clearProps: "all",
        });
      });

      // Portfolio items
      const portfolioCards = gsap.utils.toArray(".portfolio-card");
      portfolioCards.forEach((card, index) => {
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

      // Testimonial cards
      const testimonialCards = gsap.utils.toArray(".testimonial-card");
      testimonialCards.forEach((card, index) => {
        gsap.from(card as Element, {
          scrollTrigger: {
            trigger: card as Element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          scale: 0.95,
          delay: index * 0.2,
          duration: 0.8,
          ease: "back.out(1.7)",
          clearProps: "all",
        });
      });

      // Stats section
      const statItems = gsap.utils.toArray(".stat-item");
      statItems.forEach((stat, index) => {
        gsap.from(stat as Element, {
          scrollTrigger: {
            trigger: stat as Element,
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
          className="mx-auto flex min-h-[400px] w-full max-w-6xl flex-col items-center justify-center gap-5 sm:gap-6 rounded-3xl px-5 py-10 text-center sm:min-h-[480px] sm:px-8 sm:py-12 lg:min-h-[560px] lg:px-10"
          style={{ backgroundImage: heroBackground }}
          aria-label="A modern, secure automated gate at the entrance of an executive residence in Malawi."
        >
          <div className="flex max-w-3xl flex-col gap-3 sm:gap-4 text-white">
            <h1 className="hero-title text-2xl font-black leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
              Trusted by Hundreds Across Malawi
            </h1>
            <p className="hero-subtitle text-sm font-medium text-white/85 sm:text-base md:text-lg lg:text-xl">
              See how we&apos;ve protected homes, businesses, and institutions
              nationwide.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16 lg:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
              Our Portfolio
            </h2>
            <p className="mt-3 text-base text-[#000922]/70 sm:text-lg">
              Protecting What Matters, Intelligently
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {portfolioCategories.map(({ label, isActive }) => (
              <button
                key={label}
                className={`category-button flex h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#04D522] text-[#000922] shadow"
                    : "border border-[#04D522]/40 bg-gray-100 text-[#000922] hover:bg-[#04D522]/15"
                }`}
                type="button"
                aria-pressed={isActive}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.map(
              ({ category, title, location, description, image, imageAlt }) => (
                <div
                  key={title}
                  className="portfolio-card flex h-full flex-col overflow-hidden rounded-2xl border border-[#dce2d4] bg-gray-100 shadow-sm transition hover:shadow-lg"
                >
                  <div
                    className="relative w-full"
                    style={{ aspectRatio: "16 / 9" }}
                  >
                    <Image
                      alt={imageAlt}
                      className="object-cover"
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      src={image}
                    />
                  </div>
                  <div className="flex flex-col gap-3 px-5 pb-6 pt-4">
                    <span className="inline-flex w-fit -translate-y-3 rounded-full bg-[#04D522]/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#000922]">
                      {category}
                    </span>
                    <h3 className="text-lg font-semibold text-[#000922]">
                      {title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-[#000922]/60">
                      <MapPin className="size-4" aria-hidden />
                      <span>{location}</span>
                    </div>
                    <p className="text-sm text-[#000922]/70">{description}</p>
                    <a
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#04D522] transition hover:text-[#04D522]/80"
                      href="#"
                    >
                      View Details
                      <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="bg-gray-100 px-4 py-16 sm:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
              What Our Clients Say
            </h2>
            <p className="mt-3 text-base text-[#000922]/70 sm:text-lg">
              Building trust, one installation at a time.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map(({ quote, name, role, rating, image }) => {
              const fullStars = Math.floor(rating);
              const hasHalfStar = rating % 1 !== 0;

              return (
                <div
                  key={name}
                  className="testimonial-card flex h-full flex-col rounded-2xl bg-gray-100 p-8 shadow-lg"
                >
                  <div className="flex text-[#04D522]">
                    {Array.from({ length: fullStars }).map((_, index) => (
                      <Star
                        key={`star-${name}-${index}`}
                        className="size-5"
                        aria-hidden
                      />
                    ))}
                    {hasHalfStar && <StarHalf className="size-5" aria-hidden />}
                  </div>
                  <blockquote className="mt-4 grow text-base leading-relaxed text-[#000922]/75">
                    &ldquo;{quote}&rdquo;
                  </blockquote>
                  <footer className="mt-6 flex items-center gap-4">
                    {image ? (
                      <Image
                        alt={`Portrait of ${name}`}
                        className="rounded-full object-cover"
                        height={48}
                        src={image}
                        width={48}
                      />
                    ) : (
                      <div className="flex size-12 items-center justify-center rounded-full bg-[#04D522]/20 text-[#04D522]">
                        <Building2 className="size-6" aria-hidden />
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-[#000922]">{name}</p>
                      <p className="text-sm text-[#000922]/60">{role}</p>
                    </div>
                  </footer>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#000922] px-4 py-16 sm:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white text-center sm:text-4xl">
            Numbers That Matter
          </h2>
          <div className="grid grid-cols-2 gap-8 text-center text-white md:grid-cols-3 lg:grid-cols-5">
            {stats.map(({ value, label, Icon }) => (
              <div key={label} className="stat-item flex flex-col items-center gap-2">
                <Icon className="size-10 text-[#04D522]" aria-hidden />
                <p className="text-4xl font-black">{value}</p>
                <p className="text-sm text-white/70">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-24">
        <div className="cta-section mx-auto flex w-full max-w-2xl flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
            See Your Property&apos;s Potential
          </h2>
          <p className="text-lg text-[#000922]/70">
            Let our experts design a security solution tailored to your unique
            needs, ensuring resilience and peace of mind.
          </p>
          <button className="flex h-12 items-center justify-center rounded-xl bg-[#04D522] px-6 text-base font-semibold text-[#000922] transition hover:opacity-90">
            Request a Custom Security Design
            <ArrowRight className="ml-2 size-5" aria-hidden />
          </button>
        </div>
      </section>
    </main>
  );
};

export default ProjectsPage;



