"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, CheckCircle2, Phone, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { use, useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

interface Solution {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  overview: string;
  keyBenefits: Array<{
    title: string;
    description: string;
  }>;
  features: Array<{
    category: string;
    items: string[];
  }>;
  applications: string[];
  technicalSpecs?: Array<{
    label: string;
    value: string;
  }>;
  ctaText: string;
}

const solutionsData: Record<string, Solution> = {
  "gate-automation": {
    slug: "gate-automation",
    title: "Gate Automation Solutions",
    tagline: "Smooth, Secure, Always Reliable",
    description:
      "Comprehensive automated gate systems designed for convenience, security, and durability in Malawian conditions.",
    heroImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDAvJf8cmJYz7kfWGy5gQvdU2W4RlwvGHHU7aCoU4Wz2T0ViKgU8jHB2R60Xt1_ZdK-v-jlToogUKLJVLDbi-DWNpIc6SxK7DDzFlgxZOBRYW2GMCg7lk_28nidm7xqwtdAFlLkrl-M1UT_R8QyQTo0FL1K1MkOkFnuWSyKSGym4eKUAfyoWS4MmOeSseKDgjJUUt9JdHsFdF_RdZxeixMtSwcPNdZO5UMw0SaC6bdAinjsUMo9fvyVmAjfBVOSfauWXdTACqOLF0f3",
    heroImageAlt: "Automated gate system installation",
    overview:
      "Khomarys offers comprehensive automated gate systems that combine international quality with local resilience. Our gate automation solutions are built to withstand Malawi's climate while providing smooth, reliable operation day after day.",
    keyBenefits: [
      {
        title: "Power Resilience",
        description:
          "Energy-efficient motors paired with dependable battery backups ensure operation during power cuts.",
      },
      {
        title: "Weather Resistant",
        description:
          "Housing engineered specifically for Malawian climate conditions with superior protection.",
      },
      {
        title: "Safety First",
        description:
          "Obstacle detection and safety features protect vehicles, pedestrians, and property.",
      },
      {
        title: "Easy Operation",
        description:
          "Remote controls, keypads, or smartphone integration for convenient access.",
      },
    ],
    features: [
      {
        category: "Sliding Gate Motors",
        items: [
          "Drive 500 series: Ideal for residential properties with gates up to 500kg",
          "Drive 1000 series: Heavy-duty solution for commercial and industrial gates up to 1000kg",
          "Weather-resistant designs suitable for Malawi's climate",
          "Energy-efficient operation with battery backup compatibility",
          "Smooth, quiet operation with adjustable speed settings",
        ],
      },
      {
        category: "Swing Gate Motors",
        items: [
          "Single and double swing gate automation",
          "Suitable for various gate sizes and weights",
          "Obstacle detection safety features",
          "Solar power compatible options",
          "Underground and articulated arm models available",
        ],
      },
      {
        category: "Professional Installation",
        items: [
          "Expert installation and commissioning",
          "Integration with access control systems",
          "Remote operation capability",
          "Manual override during power outages",
          "Warranty and maintenance packages",
        ],
      },
    ],
    applications: [
      "Residential homes and villas",
      "Gated communities and estates",
      "Commercial office parks",
      "Industrial facilities",
      "Agricultural estates",
      "Institutional buildings",
    ],
    ctaText: "Get a Free Gate Automation Consultation",
  },
  "access-control": {
    slug: "access-control",
    title: "Access Control Systems",
    tagline: "Smart Security, Authorized Entry Only",
    description:
      "Advanced access management solutions that provide secure, convenient entry control for properties of all sizes.",
    heroImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDzSt-DcuSOHttkaCkK0W2TnWC_vUxVKoqL5VCluIm-YR08vLcoGsKfpBQ7sY21i5WLdAK2iP4WbAmFRDqaeFjWvQiXhyI108FdA1NMwO3HNkyVtugAKGEXAvVKZWR_dS3GqTAJpOwNuz780oFKhM5lLVGrRN0nJU95HurmlgRH3RGh2VfnjNItuaFe2vbofdp3vgM1GT51-gHmfI5JUp_J45Hmd4lGo4960iOrnann-OhRdcy2glbcbljm4PBpHid_eon9lXHjHz5x",
    heroImageAlt: "Digital keypad access control system",
    overview:
      "Control who enters your property with intelligent access control systems. From simple remote controls to sophisticated biometric readers, we provide scalable solutions that grow with your security needs.",
    keyBenefits: [
      {
        title: "Multi-Level Security",
        description:
          "Layer different access methods—remotes, keypads, RFID cards, and biometrics.",
      },
      {
        title: "Audit Trail",
        description:
          "Track who accessed your property and when with time-stamped logs.",
      },
      {
        title: "Remote Management",
        description:
          "Network-enabled systems allow remote monitoring and user management.",
      },
      {
        title: "Visitor Management",
        description:
          "Issue temporary codes or cards for guests, contractors, and deliveries.",
      },
    ],
    features: [
      {
        category: "Remote Controls (Transmitters)",
        items: [
          "Multi-channel remote controls",
          "Long-range transmission (up to 100 meters)",
          "Rolling code technology for enhanced security",
          "Compatible with all our gate automation systems",
          "Programmable for multiple gates and barriers",
        ],
      },
      {
        category: "Receivers",
        items: [
          "Universal compatibility with multiple transmitter brands",
          "Easy programming and memory management",
          "Multiple-channel receivers for complex installations",
          "Interference-resistant technology",
          "Weather-proof housing for outdoor installation",
        ],
      },
      {
        category: "Keypads & Access Control Boards",
        items: [
          "Standalone keypads with user code management",
          "Weather-resistant designs with backlit keys",
          "Capacity for multiple user codes (up to 1000 users)",
          "Audit trail and time-stamped access logs",
          "Integrated access control boards for centralized management",
          "Compatibility with RFID cards and biometric readers",
          "Network-enabled systems for remote monitoring",
        ],
      },
    ],
    applications: [
      "Residential properties",
      "Office buildings",
      "Apartment complexes",
      "Commercial premises",
      "Industrial facilities",
      "Government buildings",
    ],
    ctaText: "Request Access Control Assessment",
  },
  "intercom-systems": {
    slug: "intercom-systems",
    title: "Intercom Systems",
    tagline: "See and Speak Before You Open",
    description:
      "Communication solutions that enhance security and convenience for residential and commercial properties.",
    heroImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCpBBUKATE01tagBeh8O6BTL16IAOStXXvN1Ij_o5am_qgGGMPiw31LvQsV3tWkbe5gpmOPK-rMIKdBTjvC9G9JTFqFnvCX9cOQ14CHLxPu3xlWq8JPAMUrCBS-us7XDUk2BFHNmfUzyZsIVy4g4hHZwOYiNc_heXeM3ORdrlM8ZVa2i6Hg1006HPDgAyS2bY9yTwUK6ermIdE5YRP4z3NX9hbzinhBWCv5XUkOyIhc4gtVAa1cBCDA5JZktzoR6ichdxVFI3AsSALB",
    heroImageAlt: "Video intercom system with HD display",
    overview:
      "Know who's at your door before opening it. Our intercom systems provide crystal-clear communication with visitors, combining audio and video technology with smart features for modern security needs.",
    keyBenefits: [
      {
        title: "HD Video Quality",
        description:
          "See visitors clearly with high-definition video and night vision capability.",
      },
      {
        title: "Smartphone Integration",
        description:
          "Answer calls and unlock gates from anywhere via mobile app.",
      },
      {
        title: "Recording Capability",
        description:
          "Capture snapshots and video recordings of all visitor interactions.",
      },
      {
        title: "Multi-Camera Support",
        description:
          "Connect multiple cameras for comprehensive property coverage.",
      },
    ],
    features: [
      {
        category: "Audio Intercom Units",
        items: [
          "Two-way audio communication systems",
          "Multiple station configurations",
          "Hands-free operation",
          "Door release integration",
          "Clear audio quality even in noisy environments",
          "Surface and flush mount options",
        ],
      },
      {
        category: "Video Intercom Units",
        items: [
          "HD video and audio communication",
          "Night vision capability for 24/7 operation",
          'Touch screen indoor monitors (7" to 10" displays)',
          "Recording and snapshot capabilities",
          "Multiple camera support for large properties",
          "Smartphone app integration for remote access",
          "Weather-proof outdoor stations",
          "Vandal-resistant designs",
        ],
      },
    ],
    applications: [
      "Residential homes and estates",
      "Apartment complexes and gated communities",
      "Office buildings and commercial premises",
      "Industrial facilities",
      "Schools and educational institutions",
      "Healthcare facilities",
    ],
    ctaText: "Explore Intercom Options",
  },
  "security-accessories": {
    slug: "security-accessories",
    title: "Security Accessories",
    tagline: "Complete Your Protection Ecosystem",
    description:
      "Comprehensive range of supporting equipment to create complete, reliable security ecosystems.",
    heroImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDF9CsQarW0ipgl8mvxennmP0n3efJL-YFHtDupLhu9R1TkGt3H42vrsVbBI9tURCPVPOWQFTwtKJzZuO7Kuiem7XFk7jo-g7ox3yi1x6EM3Leq0b_31AyvU25Hqk74j_UyrY5RiEBYRdsQ63kGJVTSRgbZwoz87n1IVEVbpVzakPzuzA8CnJ9qay2zkgCyDdEGWEIoBuyAu4v4Tz0iu75ZIJhrM8YBkQ1aDxidQAG0DOLiSkv0ObAGLU6PZiQyCUGySBEetXLQ12XO",
    heroImageAlt: "Security accessories and equipment",
    overview:
      "The right accessories turn good security into great security. From battery backups that keep you protected during power cuts to safety beams that prevent accidents, our accessories enhance every aspect of your security system.",
    keyBenefits: [
      {
        title: "Power Independence",
        description:
          "UPS systems and batteries keep security running during Malawi's frequent power cuts.",
      },
      {
        title: "Enhanced Safety",
        description:
          "Photoelectric beams and sensors prevent gate collisions and accidents.",
      },
      {
        title: "Complete Integration",
        description:
          "All accessories designed to work seamlessly with our main systems.",
      },
      {
        title: "Local Support",
        description:
          "Spare parts and replacements readily available in Malawi.",
      },
    ],
    features: [
      {
        category: "Safety Beams",
        items: [
          "Photoelectric safety sensors",
          "Anti-collision protection for automated gates",
          "Indoor and outdoor models",
          "Adjustable detection range (up to 30 meters)",
          "Pet immune options available",
          "Weather-proof and tamper-proof designs",
        ],
      },
      {
        category: "Battery Backup Units",
        items: [
          "Uninterruptible power supply (UPS) systems",
          "Deep cycle batteries for extended runtime",
          "Automatic charging and switchover",
          "Maintains gate and security system operation during power cuts",
          "Battery health monitoring",
          "Multiple capacity options (4 to 12 hours backup)",
          "Essential for Malawi's power infrastructure challenges",
          "Compatible with solar power systems",
        ],
      },
      {
        category: "Additional Accessories",
        items: [
          "Photocells and loop detectors",
          "Warning lights and sirens",
          "Magnetic locks and electric strikes",
          "Emergency stop buttons",
          "Gate wheels and track systems",
          "Mounting brackets and hardware",
          "Cabling and conduit systems",
        ],
      },
    ],
    applications: [
      "Complement any gate automation system",
      "Enhance access control installations",
      "Support intercom systems",
      "Upgrade existing security setups",
    ],
    ctaText: "Discuss Accessory Options",
  },
};

export default function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const solution = solutionsData[slug];

  // Check if solution exists before rendering
  if (!solution) {
    notFound();
  }

  const mainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations
      gsap.from(".hero-content", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".hero-image", {
        opacity: 0,
        scale: 0.95,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
      });

      // Benefits cards
      gsap.from(".benefit-card", {
        scrollTrigger: {
          trigger: ".benefit-card",
          start: "top 80%",
        },
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 0.6,
        ease: "power3.out",
      });

      // Feature sections
      gsap.from(".feature-section", {
        scrollTrigger: {
          trigger: ".feature-section",
          start: "top 80%",
        },
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 0.6,
        ease: "power3.out",
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={mainRef} className="flex flex-col bg-gray-100">
      {/* Back Navigation */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#04D522] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Solutions
          </Link>
        </div>
      </section>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#000922] to-[#001a3d] text-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="hero-content">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
                {solution.title}
              </h1>
              <p className="text-lg sm:text-xl text-[#04D522] font-semibold mb-4">
                {solution.tagline}
              </p>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                {solution.description}
              </p>
            </div>
            <div className="hero-image rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={solution.heroImage}
                alt={solution.heroImageAlt}
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#000922] mb-6">
            Overview
          </h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            {solution.overview}
          </p>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#000922] mb-8 text-center">
            Key Benefits
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {solution.keyBenefits.map((benefit, index) => (
              <div
                key={index}
                className="benefit-card bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-[#04D522]/10 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-6 h-6 text-[#04D522]" />
                </div>
                <h3 className="text-lg font-bold text-[#000922] mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#000922] mb-10">
            Features & Specifications
          </h2>
          <div className="space-y-8">
            {solution.features.map((feature, index) => (
              <div key={index} className="feature-section">
                <h3 className="text-xl font-bold text-[#000922] mb-4 flex items-center gap-3">
                  <span className="w-2 h-8 bg-[#04D522] rounded-full"></span>
                  {feature.category}
                </h3>
                <ul className="space-y-3 ml-5">
                  {feature.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-start gap-3 text-gray-700"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#04D522] mt-0.5 shrink-0" />
                      <span className="text-sm sm:text-base leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#000922] mb-8">
            Perfect For
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {solution.applications.map((application, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white rounded-lg p-4 shadow-sm"
              >
                <Shield className="w-5 h-5 text-[#04D522] shrink-0" />
                <span className="text-sm sm:text-base text-gray-700">
                  {application}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#04D522]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#000922] mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-base sm:text-lg text-[#000922]/80 mb-8 max-w-2xl mx-auto">
            Get a free consultation and site assessment. Our experts will help
            you design the perfect solution for your property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-[#000922] text-white font-bold rounded-lg hover:bg-opacity-90 transition-colors w-full sm:w-auto"
            >
              <Phone className="w-5 h-5 mr-2" />
              {solution.ctaText}
            </Link>
            <Link
              href="/solutions"
              className="inline-flex items-center justify-center px-8 py-3 bg-transparent border-2 border-[#000922] text-[#000922] font-bold rounded-lg hover:bg-[#000922] hover:text-white transition-colors w-full sm:w-auto"
            >
              View All Solutions
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
