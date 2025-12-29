import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Shield, Code, Lock, Zap, ExternalLink, Network } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import SlideIn from "@/components/animations/SlideIn";
import ScrollReveal from "@/components/animations/ScrollReveal";
import GlassCard from "@/components/ui/GlassCard";
import NeonButton from "@/components/ui/NeonButton";
import CyberAvatar from "@/components/CyberAvatar";
import Nameplate from "@/components/ui/Nameplate";

export const metadata: Metadata = {
  title: "Home",
  description: "Welcome to ULTRANCE DEV - Digital Security Architect specializing in cybersecurity solutions and secure software development.",
  keywords: ["home", "digital security", "cybersecurity", "security architect", "Somorin Favour"],
  openGraph: {
    title: "Home | ULTRANCE DEV",
    description: "Welcome to ULTRANCE DEV - Digital Security Architect specializing in cybersecurity solutions.",
  },
};

const featuredProjects = [
  {
    title: "Enterprise Security Architecture",
    description:
      "Comprehensive security architecture for Fortune 500 cloud infrastructure, reducing security incidents by 95%.",
    tags: ["Security Architecture", "Cloud Security", "Enterprise"],
    icon: Shield,
    color: "neon-blue-light",
  },
  {
    title: "Secure Payment Gateway",
    description:
      "PCI-DSS compliant payment processing system with end-to-end encryption and fraud detection.",
    tags: ["Secure Development", "PCI-DSS", "Encryption"],
    icon: Lock,
    color: "neon-green-light",
  },
  {
    title: "Zero Trust Network",
    description:
      "Zero-trust network model for financial institutions with micro-segmentation and identity-based access.",
    tags: ["Zero Trust", "Network Security", "IAM"],
    icon: Network,
    color: "neon-blue-light",
  },
];

export default function Home() {
  return (
    <>
      <div className="pt-24 pb-12">
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,247,255,0.15)_1px,transparent_1px)] bg-[length:40px_40px] animate-pulse" />

          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16">
              {/* Hero Text - Left on desktop, below avatar on mobile */}
              <div className="flex-1 text-center md:text-left order-2 md:order-1">
                <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ color: 'var(--accent)' }}>
                  CyberBoy
                  <span className="block text-neon-blue-light neon">Digital Security Architect</span>
                </h1>

                <p className="max-w-xl mb-8 mx-auto md:mx-0" style={{ color: 'var(--muted)' }}>
                  Securing • Designing • Engineering the Web
                </p>

                <div className="flex gap-4 justify-center md:justify-start">
                  <Link
                    href="/projects"
                    className="px-6 py-3 rounded-xl bg-neon-blue-light text-dark-primary font-semibold hover:glow-blue transition-all"
                  >
                    View Projects
                  </Link>
                  <a
                    href="https://calendly.com/somorinfavour2002/cybersecurity-consultation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-xl border-2 font-semibold transition-all hover:border-neon-green-light"
                    style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
                  >
                    Book a Meeting
                  </a>
                </div>
              </div>

              {/* Avatar - Right on desktop, centered above on mobile */}
              <div className="flex-shrink-0 order-1 md:order-2 flex flex-col items-center">
                <CyberAvatar />
                <div className="mt-6 w-full max-w-xs">
                  <Nameplate name="Favour Biodun Somorin" degree="B.Sc Cyber Security" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
