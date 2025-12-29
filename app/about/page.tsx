import { Metadata } from "next";
import FadeIn from "@/components/animations/FadeIn";
import SlideIn from "@/components/animations/SlideIn";
import GlassCard from "@/components/ui/GlassCard";
import {
  Shield,
  Code2,
  Network,
  Lock,
  Target,
  Award,
  CheckCircle,
  Sparkles,
  Users,
  TrendingUp,
  Zap,
  Database,
  Cloud,
  Globe,
  Terminal,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Somorin Favour, Digital Security Architect at ULTRANCE DEV, specializing in cybersecurity and secure software development.",
  keywords: ["about", "Somorin Favour", "digital security architect", "cybersecurity expert", "security professional"],
  openGraph: {
    title: "About | ULTRANCE DEV",
    description: "Learn about Somorin Favour, Digital Security Architect at ULTRANCE DEV.",
  },
};

const values = [
  {
    icon: Shield,
    title: "Security First",
    description: "Security is not an afterthought—it's the foundation of every solution I build.",
    color: "neon-blue-light",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description: "Embracing cutting-edge technologies and methodologies to stay ahead of threats.",
    color: "neon-green-light",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to integrate security seamlessly into development workflows.",
    color: "neon-blue-light",
  },
  {
    icon: TrendingUp,
    title: "Continuous Learning",
    description: "Staying current with evolving threats, technologies, and security best practices.",
    color: "neon-green-light",
  },
];

const skills = [
  { name: "Security Architecture", level: 95, icon: Shield, color: "neon-blue-light" },
  { name: "Secure Coding", level: 90, icon: Code2, color: "neon-green-light" },
  { name: "Network Security", level: 88, icon: Network, color: "neon-blue-light" },
  { name: "Encryption & Cryptography", level: 85, icon: Lock, color: "neon-green-light" },
  { name: "Cloud Security", level: 92, icon: Cloud, color: "neon-blue-light" },
  { name: "Penetration Testing", level: 87, icon: Target, color: "neon-green-light" },
  { name: "IAM & Access Control", level: 89, icon: Lock, color: "neon-blue-light" },
  { name: "Compliance & Auditing", level: 86, icon: CheckCircle, color: "neon-green-light" },
  { name: "Threat Modeling", level: 91, icon: Zap, color: "neon-blue-light" },
  { name: "Database Security", level: 83, icon: Database, color: "neon-green-light" },
  { name: "Web Application Security", level: 94, icon: Globe, color: "neon-blue-light" },
  { name: "DevSecOps", level: 88, icon: Terminal, color: "neon-green-light" },
];

export default function About() {
  return (
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-neon-blue-light">About</span>{" "}
              <span className="text-neon-green-light">Me</span>
            </h1>
            <p className="text-xl text-gray-300">
              Somorin Favour | Digital Security Architect | ULTRANCE DEV
            </p>
          </div>
        </FadeIn>

        {/* Professional Identity */}
        <SlideIn direction="up" delay={0.2}>
          <GlassCard className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-neon-blue-light">Professional Identity</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Welcome to <span className="text-neon-green-light font-mono">ULTRANCE DEV</span>. I'm
                Somorin Biodun Favour, a passionate Digital Security Architect dedicated to building secure,
                resilient systems in an increasingly connected and vulnerable digital landscape.
              </p>
              <p>
                As a Digital Security Architect, I bridge the gap between complex security requirements
                and practical implementation. My work encompasses designing comprehensive security
                architectures, developing secure software solutions, and helping organizations navigate
                the ever-evolving cybersecurity landscape.
              </p>
              <p>
                I also specialize in secure website deployment, system redesign, and digital platform modernization. I help individuals, startups, institutions, and organizations transform outdated, slow, or vulnerable websites into modern, secure, high-performance platforms. My redesign and deployment process focuses on performance optimization, security hardening, SEO readiness, and scalable architecture — ensuring that every platform I deploy is fast, resilient, and future-ready.
              </p>
              <p>
                With expertise spanning cybersecurity architecture, secure software development, cloud
                security, and enterprise security solutions, I help organizations protect their digital
                assets, comply with regulations, and build trust with their users and stakeholders.
              </p>
              <p>
                My approach combines deep technical knowledge with practical business understanding,
                ensuring that security measures enhance rather than hinder innovation and user
                experience. I believe that security should be built-in, not bolted-on.
              </p>
            </div>
          </GlassCard>
        </SlideIn>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <SlideIn direction="left" delay={0.3}>
            <GlassCard className="h-full">
              <div className="flex items-center gap-3 mb-4">
                <Target className="text-neon-blue-light" size={32} />
                <h2 className="text-2xl font-bold text-neon-blue-light">Mission</h2>
              </div>
              <p className="text-gray-300 leading-relaxed">
                To empower organizations to build and maintain secure digital infrastructure. Through
                education, consultation, and hands-on implementation, I aim to make cybersecurity
                accessible and practical, helping businesses thrive in a secure digital environment
                without compromising innovation or user experience.
              </p>
            </GlassCard>
          </SlideIn>

          <SlideIn direction="right" delay={0.4}>
            <GlassCard className="h-full">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="text-neon-green-light" size={32} />
                <h2 className="text-2xl font-bold text-neon-green-light">Vision</h2>
              </div>
              <p className="text-gray-300 leading-relaxed">
                To create a digital world where security is seamlessly integrated into every aspect of
                technology development. I envision a future where organizations prioritize security
                from the ground up, where secure-by-design is the standard, and where businesses can
                innovate confidently knowing their digital assets are protected.
              </p>
            </GlassCard>
          </SlideIn>
        </div>

        {/* Values */}
        <FadeIn delay={0.5}>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <span className="text-neon-blue-light">Core</span>{" "}
            <span className="text-neon-green-light">Values</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {values.map((value, index) => {
            const Icon = value.icon;
            const iconColorClass =
              value.color === "neon-blue-light" ? "text-neon-blue-light" : "text-neon-green-light";
            return (
              <SlideIn key={value.title} direction="up" delay={0.6 + index * 0.1}>
                <GlassCard className="h-full text-center">
                  <Icon className={`${iconColorClass} mb-4 mx-auto`} size={40} />
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
                </GlassCard>
              </SlideIn>
            );
          })}
        </div>

        {/* Skills Section */}
        <FadeIn delay={0.8}>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <span className="text-neon-blue-light">Technical</span>{" "}
            <span className="text-neon-green-light">Skills</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            const iconColorClass =
              skill.color === "neon-blue-light" ? "text-neon-blue-light" : "text-neon-green-light";
            return (
              <SlideIn key={skill.name} direction="up" delay={0.9 + index * 0.05}>
                <GlassCard>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Icon className={iconColorClass} size={24} />
                      <span className="font-semibold text-white">{skill.name}</span>
                    </div>
                    <span className="text-gray-400 text-sm font-mono">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-dark-tertiary rounded-full h-2.5 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${skill.level}%`,
                        background:
                          skill.color === "neon-blue-light"
                            ? "linear-gradient(to right, #00f0ff, #0099cc)"
                            : "linear-gradient(to right, #39ff14, #00ff41)",
                        boxShadow:
                          skill.color === "neon-blue-light"
                            ? "0 0 10px rgba(0, 240, 255, 0.5)"
                            : "0 0 10px rgba(57, 255, 20, 0.5)",
                      }}
                    ></div>
                  </div>
                </GlassCard>
              </SlideIn>
            );
          })}
        </div>

        {/* Certifications */}
        <FadeIn delay={1.2}>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <span className="text-neon-blue-light">Certifications</span>{" "}
            <span className="text-neon-green-light">& Credentials</span>
          </h2>
        </FadeIn>

        <SlideIn direction="up" delay={1.3}>
          <GlassCard className="mb-12">
            <div className="text-center py-12">
              <Award className="text-neon-blue-light mx-auto mb-6" size={64} />
              <h3 className="text-2xl font-bold mb-4 text-white">
                Professional Certifications
              </h3>
              <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                Certifications and credentials will be displayed here. This section is a placeholder
                for security certifications, professional credentials, and industry-recognized
                qualifications.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <div className="px-6 py-3 glass-light rounded-lg border border-white/10">
                  <span className="text-gray-300 text-sm font-mono">Coming Soon</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </SlideIn>
      </div>
    </div>
  );
}