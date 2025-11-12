"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { LucideIcon } from "lucide-react";
import {
  Award,
  Brain,
  Building2,
  GraduationCap,
  Handshake,
  LifeBuoy,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const heroBackground =
  'linear-gradient(rgba(0, 9, 34, 0.6), rgba(0, 9, 34, 0.8)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDF9CsQarW0ipgl8mvxennmP0n3efJL-YFHtDupLhu9R1TkGt3H42vrsVbBI9tURCPVPOWQFTwtKJzZuO7Kuiem7XFk7jo-g7ox3yi1x6EM3Leq0b_31AyvU25Hqk74j_UyrY5RiEBYRdsQ63kGJVTSRgbZwoz87n1IVEVbpVzakPzuzA8CnJ9qay2zkgCyDdEGWEIoBuyAu4v4Tz0iu75ZIJhrM8YBkQ1aDxidQAG0DOLiSkv0ObAGLU6PZiQyCUGySBEetXLQ12XO")';

const coreValues: Array<{
  title: string;
  description: string;
  Icon: LucideIcon;
}> = [
  {
    title: "Intelligence",
    description:
      "We deploy smart, modern technology that adapts to your needs and anticipates threats.",
    Icon: Brain,
  },
  {
    title: "Reliability",
    description:
      "Our systems are engineered to withstand local conditions, especially power fluctuations.",
    Icon: ShieldCheck,
  },
  {
    title: "Innovation",
    description:
      "We constantly evaluate the latest global technologies for real Malawian application.",
    Icon: Lightbulb,
  },
  {
    title: "Integrity",
    description:
      "We operate with honesty and transparency, building trust with every client interaction.",
    Icon: Handshake,
  },
  {
    title: "Customer Focus",
    description:
      "Your peace of mind is our priority. We listen, advise, and support you at every step.",
    Icon: UsersRound,
  },
  {
    title: "Excellence",
    description:
      "From consultation to after-sales support, we strive for the highest quality in all we do.",
    Icon: Award,
  },
];

const commitments: Array<{
  title: string;
  description: string;
  Icon: LucideIcon;
}> = [
  {
    title: "Economic Contribution",
    description:
      "Creating jobs and supporting local suppliers to strengthen our nation’s economy.",
    Icon: TrendingUp,
  },
  {
    title: "Skills Development",
    description:
      "Training the next generation of Malawian technicians in cutting-edge security technology.",
    Icon: GraduationCap,
  },
  {
    title: "Community Safety",
    description:
      "Enhancing protection for homes, businesses, and public spaces for everyone’s peace of mind.",
    Icon: LifeBuoy,
  },
  {
    title: "Infrastructure Development",
    description:
      "Helping deliver modern, secure infrastructure that attracts investment and growth.",
    Icon: Building2,
  },
];

const AboutPage = () => {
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

      // Story section
      gsap.from(".story-content", {
        scrollTrigger: {
          trigger: ".story-content",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        x: -50,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".story-image", {
        scrollTrigger: {
          trigger: ".story-image",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        x: 50,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });

      // Vision section
      gsap.from(".vision-content", {
        scrollTrigger: {
          trigger: ".vision-content",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });

      // Core values cards
      const valueCards = gsap.utils.toArray(".value-card");
      valueCards.forEach((card, index) => {
        gsap.from(card as Element, {
          scrollTrigger: {
            trigger: card as Element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          y: 50,
          delay: index * 0.1,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "all",
        });
      });

      // Commitment items
      const commitmentItems = gsap.utils.toArray(".commitment-item");
      commitmentItems.forEach((item, index) => {
        gsap.from(item as Element, {
          scrollTrigger: {
            trigger: item as Element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          scale: 0.9,
          delay: index * 0.15,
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
          className="mx-auto flex min-h-[380px] w-full max-w-6xl flex-col items-center justify-center gap-5 sm:gap-6 rounded-3xl px-5 py-10 text-center sm:min-h-[420px] sm:px-8 sm:py-12 lg:min-h-[520px] lg:px-10 lg:py-16"
          style={{ backgroundImage: heroBackground }}
          aria-label="A photo of the Khomarys Security Systems team of technicians standing proudly in front of a modern building in Malawi."
        >
          <div className="flex max-w-3xl flex-col gap-3 sm:gap-4 text-white">
            <h1 className="hero-title text-2xl font-black leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
              Leading Provider of Intelligent Security Solutions in Malawi
            </h1>
            <p className="hero-subtitle text-sm font-medium text-white/80 sm:text-base md:text-lg lg:text-xl">
              Combining cutting-edge technology with local expertise. Protecting
              What Matters, Intelligently.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16 lg:py-24">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="story-content flex flex-col gap-6">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
              Our Story
            </h2>
            <p className="text-base leading-relaxed text-[#000922] sm:text-lg">
              Khomarys Security Systems is a leading provider of intelligent
              security solutions in Malawi, specializing in comprehensive access
              control, gate automation, intercom systems, and security
              accessories. Established to meet the growing demand for
              sophisticated security infrastructure in residential, commercial,
              and industrial sectors, Khomarys combines cutting-edge technology
              with local expertise to deliver reliable, user-friendly security
              solutions tailored to the unique needs of Malawian homes and
              businesses.
            </p>
            <div className="rounded-2xl border-l-4 border-[#04D522] bg-[#e8f4d8] px-6 py-5">
              <p className="text-lg font-bold tracking-tight text-[#000922]">
                Our Mission
              </p>
              <p className="mt-2 text-base leading-relaxed text-[#000922] sm:text-lg">
                To provide Malawi with world-class security solutions that
                combine advanced technology, exceptional service, and local
                understanding, ensuring our clients&apos; peace of mind through
                intelligent protection systems that adapt to their evolving
                security needs.
              </p>
            </div>
          </div>
          <div className="story-image rounded-3xl bg-gray-100 p-1 shadow-xl">
            <div
              className="relative w-full overflow-hidden rounded-[26px]"
              style={{ aspectRatio: "4 / 3" }}
            >
              <Image
                alt="A technician carefully installing a high-tech security system on a gate."
                className="object-cover"
                fill
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 80vw, 100vw"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUPO6xkMYNKS9uKWrMF35xTg-ShvGniCKY6eNN3NMviBu-kovyWgMwSWYutjtWi1s-FWjXcIGqXsxQ0iI0d9Er-7c4sCEesoQzgcigjydGjQl2icF3kZ0V09YE-Ff5EYNSFge1UTLuhZ7wmU_NM_N7-ALQuuj-FFmz5SHQjNUqsyOiW-qbHRH0k5f8oWRGqxLMqKD8eki7g7jN0uu-jZLnaj_NYuhRyMSCuRigwWkz4aL2_-C0gPPeW3UF6ghrDA2ZvlcAyOmvIA3e"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#000922] px-4 py-16 text-white sm:py-24">
        <div className="vision-content mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#04D522]">
            Our Vision
          </h2>
          <p className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Security that never sleeps, even when the power does.
          </p>
          <p className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">
            In a nation where power cuts are part of daily life, we envision a
            Malawi where every home, business, and institution enjoys
            uninterrupted security protection regardless of infrastructure
            challenges. We see automated gates gliding smoothly open during
            blackouts, access control systems maintaining vigilance through the
            night, and intercoms answering calls when the grid fails. This is
            security reimagined for Malawi&apos;s reality: resilient,
            intelligent, and always on duty. We are building a future where no
            Malawian ever has to choose between reliable power and reliable
            protection, where technology adapts to our context rather than the
            other way around.
          </p>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
            Our Core Values
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[#000922] sm:text-lg">
            The principles that guide every installation, service call, and
            client interaction.
          </p>
        </div>
        <div className="mx-auto mt-12 grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="value-card flex h-full flex-col rounded-2xl border border-[#04D522]/30 bg-gray-100 p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Icon className="size-12 text-[#04D522]" aria-hidden />
              <h3 className="mt-4 text-xl font-semibold text-[#000922]">
                {title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#000922]/80">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#e8f4d8] px-4 py-16 sm:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#000922] sm:text-4xl">
            Our Commitment to Malawi
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[#000922] sm:text-lg">
            We are more than a security company; we are partners in building a
            safer, more prosperous Malawi.
          </p>
        </div>
        <div className="mx-auto mt-12 grid w-full max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {commitments.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="commitment-item flex flex-col items-center text-center"
            >
              <div className="flex size-16 items-center justify-center rounded-full bg-[#04D522] text-[#000922]">
                <Icon className="size-8" aria-hidden />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#000922]">
                {title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#000922]/80">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-16 sm:py-24">
        <div className="cta-section mx-auto flex w-full max-w-5xl flex-col items-center gap-6 rounded-3xl bg-[#000922] px-6 py-10 text-center text-white shadow-2xl sm:px-12 sm:py-16">
          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Ready to Secure Your Property?
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Let our local experts design a system tailored to your specific
            needs and budget. Experience the peace of mind that comes with
            intelligent, reliable protection.
          </p>
          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <button className="flex h-12 items-center justify-center rounded-xl bg-[#04D522] px-6 text-base font-semibold text-[#000922] transition hover:opacity-90">
              Get Free Assessment
            </button>
            <button className="flex h-12 items-center justify-center rounded-xl border border-white px-6 text-base font-semibold text-white transition hover:bg-gray-100 hover:text-[#000922]">
              View Our Work
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
