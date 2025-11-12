"use client";

import {
  BatteryCharging,
  BellRing,
  CheckCircle2,
  Construction,
  DoorOpen,
  Headphones,
  Home,
  Shield,
  Store,
  Video,
} from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const statsRef = useRef(null);
  const solutionsRef = useRef(null);

  useEffect(() => {
    // Hero animation
    const ctx = gsap.context(() => {
      gsap.from(".hero-title", {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".hero-subtitle", {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.from(".hero-buttons", {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.4,
        ease: "power3.out",
      });

      // Feature cards animation
      gsap.from(".feature-card", {
        scrollTrigger: {
          trigger: ".feature-card",
          start: "top 80%",
        },
        opacity: 0,
        y: 50,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
      });

      // Stats counter animation
      const stats = document.querySelectorAll(".stat-number");
      stats.forEach((stat) => {
        const target = stat.textContent;
        gsap.from(stat, {
          scrollTrigger: {
            trigger: stat,
            start: "top 80%",
          },
          textContent: 0,
          duration: 2,
          ease: "power1.inOut",
          snap: { textContent: 1 },
          onUpdate: function () {
            stat.textContent = Math.ceil(this.targets()[0].textContent) + (target?.includes('+') ? '+' : '');
          },
        });
      });

      // Solution cards
      gsap.from(".solution-card", {
        scrollTrigger: {
          trigger: ".solution-card",
          start: "top 80%",
        },
        opacity: 0,
        y: 50,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
      });

      // Why choose us section
      gsap.from(".why-choose-item", {
        scrollTrigger: {
          trigger: ".why-choose-item",
          start: "top 80%",
        },
        opacity: 0,
        x: -30,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={heroRef}>
      {/* HeroSection */}
      <section className="w-full">
        <div className="relative">
          <div
            className="flex min-h-[420px] sm:min-h-[520px] lg:min-h-[640px] flex-col gap-4 sm:gap-6 bg-cover bg-center bg-no-repeat items-center justify-center px-4 sm:px-6 py-12 sm:py-16 lg:py-20 text-center"
            style={{
              backgroundImage:
                'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCtPsvYcR8yFG_P5W6mLcQNmCVpK9mJw4czDlrM5DG6y_JPz0tV-jH89Aedghlln_dWnRvienkqzJBa2yKDS9tOEZWjulKwRJ8Yxro5yz6KOA_EgGpkUpZcrx7zIJ9HIJV0fCdnKRS61JLNWkMk-Y0qFimzvT4bVweMQHDXvO0_fr3McG86xfCVkq2wMeY5EZ6nP9JATgOC714YwSq_8FBuzyEcLwpl4j9BDQyf5v88QgVnQde5uRIHA28FlkWen2dxjEHGpSp0QoR-")',
            }}
          >
            <div className="flex flex-col gap-3 sm:gap-4 max-w-2xl sm:max-w-3xl lg:max-w-4xl w-full">
              <h1 className="hero-title text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black leading-tight tracking-tighter">
                Smart Security Systems For The Modern World
              </h1>
              <h2 className="hero-subtitle text-gray-200 text-sm sm:text-base md:text-lg font-normal leading-relaxed">
                Security that never sleeps, even when the power does. Protecting
                Malawian homes and businesses with intelligent gate automation,
                access control, and intercom systems designed for our reality.
              </h2>
            </div>
            <div className="hero-buttons flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:justify-center">
              <button className="inline-flex w-full sm:w-auto min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 sm:h-12 px-4 sm:px-5 bg-[#04D522] text-[#000922] text-sm sm:text-base font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-colors">
                <span className="truncate">Get Free Quote</span>
              </button>
              <button className="inline-flex w-full sm:w-auto min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 sm:h-12 px-4 sm:px-5 bg-transparent border-2 border-white text-white text-sm sm:text-base font-bold leading-normal tracking-[0.015em] hover:bg-gray-100 hover:text-[#000922] transition-colors">
                <span className="truncate">View Our Solutions</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TextGrid / Numbered Feature Bar */}
      <section className="py-8 sm:py-12 lg:py-16 xl:py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            <div className="feature-card flex flex-1 gap-3 rounded-xl border border-gray-200 bg-gray-100 p-4 sm:p-5 flex-col shadow-sm">
              <Home className="text-[#04D522] w-7 h-7 sm:w-8 sm:h-8" />
              <div className="flex flex-col gap-1">
                <h2 className="text-[#000922] text-sm sm:text-base font-bold leading-tight">
                  01 Residential Security
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm font-normal leading-normal">
                  Protecting your home and family.
                </p>
              </div>
            </div>

            <div className="feature-card flex flex-1 gap-3 rounded-xl border-2 border-[#04D522] bg-[#04D522]/10 p-4 sm:p-5 flex-col shadow-lg ring-4 ring-[#04D522]/20">
              <DoorOpen className="text-[#04D522] w-7 h-7 sm:w-8 sm:h-8" />
              <div className="flex flex-col gap-1">
                <h2 className="text-[#000922] text-sm sm:text-base font-bold leading-tight">
                  02 Gate Automation
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm font-normal leading-normal">
                  Secure, convenient entry systems.
                </p>
              </div>
            </div>

            <div className="feature-card flex flex-1 gap-3 rounded-xl border border-gray-200 bg-gray-100 p-4 sm:p-5 flex-col shadow-sm">
              <Store className="text-[#04D522] w-7 h-7 sm:w-8 sm:h-8" />
              <div className="flex flex-col gap-1">
                <h2 className="text-[#000922] text-sm sm:text-base font-bold leading-tight">
                  03 Commercial Solutions
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm font-normal leading-normal">
                  For business and property.
                </p>
              </div>
            </div>

            <div className="feature-card flex flex-1 gap-3 rounded-xl border border-gray-200 bg-gray-100 p-4 sm:p-5 flex-col shadow-sm">
              <Headphones className="text-[#04D522] w-7 h-7 sm:w-8 sm:h-8" />
              <div className="flex flex-col gap-1">
                <h2 className="text-[#000922] text-sm sm:text-base font-bold leading-tight">
                  04 Intercom Systems
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm font-normal leading-normal">
                  Clear communication at your door.
                </p>
              </div>
            </div>

            <div className="feature-card flex flex-1 gap-3 rounded-xl border border-gray-200 bg-gray-100 p-4 sm:p-5 flex-col shadow-sm">
              <BatteryCharging className="text-[#04D522] w-7 h-7 sm:w-8 sm:h-8" />
              <div className="flex flex-col gap-1">
                <h2 className="text-[#000922] text-sm sm:text-base font-bold leading-tight">
                  05 Battery Backup
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm font-normal leading-normal">
                  Uninterrupted power for security.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Credibility Section */}
      <section className="py-10 sm:py-16 lg:py-20 xl:py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <div>
            <h4 className="text-[#04D522] text-xs sm:text-sm font-bold leading-normal tracking-[0.015em] uppercase">
              Trust &amp; Credibility
            </h4>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#000922] mt-2">
              Protecting What Matters Most!
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-normal leading-normal mt-3 sm:mt-4 max-w-2xl">
              We have a proven track record of delivering reliable security
              solutions across Malawi. Our commitment to quality and local
              expertise is why customers trust us.
            </p>
          </div>

          <div className="mt-8 sm:mt-10 lg:mt-12 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 w-full max-w-4xl">
            <div className="flex flex-col items-center">
              <span className="stat-number text-3xl sm:text-4xl md:text-5xl font-bold text-[#04D522]">
                500+
              </span>
              <span className="text-[#000922] mt-2 font-medium text-sm sm:text-base">
                Installations
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#04D522]">
                24/7
              </span>
              <span className="text-[#000922] mt-2 font-medium text-sm sm:text-base">Support</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="stat-number text-3xl sm:text-4xl md:text-5xl font-bold text-[#04D522]">
                5
              </span>
              <span className="text-[#000922] mt-2 font-medium text-sm sm:text-base">
                Year Warranty
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#04D522]">
                100%
              </span>
              <span className="text-[#000922] mt-2 font-medium text-sm sm:text-base">
                Malawi-Based Team
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Solutions Overview */}
      <section className="py-10 sm:py-16 lg:py-20 xl:py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 lg:mb-12">
            <h4 className="text-[#04D522] text-xs sm:text-sm font-bold leading-normal tracking-[0.015em] uppercase">
              Our Solutions
            </h4>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#000922] mt-2">
              End-to-End Security Services
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-normal leading-relaxed mt-3 sm:mt-4 max-w-2xl mx-auto">
              From consultation to installation and maintenance, we provide
              comprehensive solutions tailored to your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
            <div className="solution-card bg-gray-100 rounded-xl shadow-md p-6 sm:p-7 flex flex-col text-center items-center hover:shadow-xl transition-shadow">
              <div className="bg-[#04D522]/20 rounded-full p-3 mb-4">
                <Shield className="text-[#04D522] w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#000922]">
                Small Home Security
              </h3>
              <p className="text-gray-600 mt-2 text-sm leading-relaxed grow">
                Affordable, reliable packages designed to keep your home and
                loved ones safe.
              </p>
              <a
                className="text-[#04D522] font-bold text-sm mt-4 hover:underline"
                href="#"
              >
                Learn More
              </a>
            </div>

            <div className="solution-card bg-gray-100 rounded-xl shadow-md p-6 sm:p-7 flex flex-col text-center items-center hover:shadow-xl transition-shadow">
              <div className="bg-[#04D522]/20 rounded-full p-3 mb-4">
                <Video className="text-[#04D522] w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#000922]">
                Remote Video Surveillance
              </h3>
              <p className="text-gray-600 mt-2 text-sm leading-relaxed grow">
                Monitor your property from anywhere in the world with our smart
                camera systems.
              </p>
              <a
                className="text-[#04D522] font-bold text-sm mt-4 hover:underline"
                href="#"
              >
                Learn More
              </a>
            </div>

            <div className="solution-card bg-gray-100 rounded-xl shadow-md p-6 sm:p-7 flex flex-col text-center items-center hover:shadow-xl transition-shadow">
              <div className="bg-[#04D522]/20 rounded-full p-3 mb-4">
                <Construction className="text-[#04D522] w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#000922]">
                Professional Installation
              </h3>
              <p className="text-gray-600 mt-2 text-sm leading-relaxed grow">
                Our certified technicians ensure your system is installed
                correctly for optimal performance.
              </p>
              <a
                className="text-[#04D522] font-bold text-sm mt-4 hover:underline"
                href="#"
              >
                Learn More
              </a>
            </div>

            <div className="solution-card bg-gray-100 rounded-xl shadow-md p-6 sm:p-7 flex flex-col text-center items-center hover:shadow-xl transition-shadow">
              <div className="bg-[#04D522]/20 rounded-full p-3 mb-4">
                <BellRing className="text-[#04D522] w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#000922]">
                24/7 Alarm Monitoring
              </h3>
              <p className="text-gray-600 mt-2 text-sm leading-relaxed grow">
                Immediate response to any security breach, ensuring rapid
                assistance when you need it most.
              </p>
              <a
                className="text-[#04D522] font-bold text-sm mt-4 hover:underline"
                href="#"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-10 sm:py-16 lg:py-20 xl:py-24 bg-[#000922] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                The Future of Security in Malawi Starts Here
              </h2>
              <p className="mt-3 sm:mt-4 text-gray-300 text-sm sm:text-base leading-relaxed">
                We don&apos;t just sell security systems; we deliver peace of
                mind tailored for the unique challenges of our nation.
              </p>
              <ul className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
                <li className="why-choose-item flex items-start">
                  <CheckCircle2 className="text-[#04D522] mr-2 sm:mr-3 shrink-0 w-4 h-4 sm:w-5 sm:h-5 mt-0.5" />
                  <span className="text-sm sm:text-base">
                    <strong>Malawi&apos;s Power Reality:</strong> Our systems
                    are built with robust battery backups to stay online during
                    power outages.
                  </span>
                </li>
                <li className="why-choose-item flex items-start">
                  <CheckCircle2 className="text-[#04D522] mr-2 sm:mr-3 shrink-0 w-4 h-4 sm:w-5 sm:h-5 mt-0.5" />
                  <span className="text-sm sm:text-base">
                    <strong>Local Expertise:</strong> We understand the local
                    context, from security risks to infrastructure, providing
                    practical solutions.
                  </span>
                </li>
                <li className="why-choose-item flex items-start">
                  <CheckCircle2 className="text-[#04D522] mr-2 sm:mr-3 shrink-0 w-4 h-4 sm:w-5 sm:h-5 mt-0.5" />
                  <span className="text-sm sm:text-base">
                    <strong>International Quality:</strong> We source
                    world-class technology and adhere to global standards of
                    excellence.
                  </span>
                </li>
                <li className="why-choose-item flex items-start">
                  <CheckCircle2 className="text-[#04D522] mr-2 sm:mr-3 shrink-0 w-4 h-4 sm:w-5 sm:h-5 mt-0.5" />
                  <span className="text-sm sm:text-base">
                    <strong>End-to-End Service:</strong> From your first call to
                    ongoing maintenance, we&apos;re your dedicated security
                    partner.
                  </span>
                </li>
                <li className="why-choose-item flex items-start">
                  <CheckCircle2 className="text-[#04D522] mr-2 sm:mr-3 shrink-0 w-4 h-4 sm:w-5 sm:h-5 mt-0.5" />
                  <span className="text-sm sm:text-base">
                    <strong>Smart Technology:</strong> Control your security
                    from your phone with intuitive, easy-to-use mobile
                    applications.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-[#191e14] p-5 sm:p-6 lg:p-7 rounded-xl shadow-lg border border-gray-700">
              <img
                alt="A person using a smartphone to unlock a gate, demonstrating contactless access control."
                className="rounded-lg mb-4 w-full h-40 sm:h-48 object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQFV0Tc0lV84WiSayTgAQVK11OVnijTHLHb2w9prA6Lt5OdwB2ID6ySK6PtzSRYOub26fkY6fo1F46FMMR4PoMtRPFSq2p3UJeiR-zXYQE-kmyUxMILwxyEK-aJvw515yRzeUen7Kb72UAecLnyx-zlLVgOPc1yJsz1n12wkLpR_aCFCaDL5ONR73Nop0ee0QIQirEQ5T5y951BP_yn-Q8EpJms5GyH9mroxe716N6gpv7Devjugr1aYvV7Zd-WQLQ-sl6EX9lKCsa"
              />
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Contact-Less Gate Access
              </h3>
              <p className="text-gray-300 mt-2 text-xs sm:text-sm">
                Open your gate with a simple tap on your smartphone. Secure,
                convenient, and perfect for modern lifestyles.
              </p>
              <button className="mt-4 w-full inline-flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#04D522] text-[#000922] text-xs sm:text-sm font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-colors">
                <span className="truncate">Discover More</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-[#04D522]">
        <div className="max-w-7xl mx-auto py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 text-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#000922]">
              Ready to Secure Your Property?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#000922]/80">
              Let&apos;s discuss your security needs. Our consultations are
              free, with no obligation.
            </p>
            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <button className="inline-flex w-full sm:w-auto min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 sm:h-12 px-4 sm:px-5 bg-[#000922] text-white text-sm sm:text-base font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-colors">
                <span className="truncate">Schedule Free Consultation</span>
              </button>
              <button className="inline-flex w-full sm:w-auto min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 sm:h-12 px-4 sm:px-5 bg-transparent border-2 border-[#000922] text-[#000922] text-sm sm:text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#000922] hover:text-white transition-colors">
                <span className="truncate">Contact Us</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}



