import { Metadata } from "next";
import FadeIn from "@/components/animations/FadeIn";
import SlideIn from "@/components/animations/SlideIn";
import GlassCard from "@/components/ui/GlassCard";
import { Code2, Shield, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description: "Comprehensive services including web & mobile engineering, cybersecurity services, and consulting & support.",
  keywords: ["services", "web development", "mobile development", "cybersecurity services", "consulting", "security audit"],
  openGraph: {
    title: "Services | ULTRANCE DEV",
    description: "Comprehensive services including web & mobile engineering, cybersecurity services, and consulting & support.",
  },
};

const serviceSections = [
  {
    id: "web-mobile",
    title: "Web & Mobile Engineering",
    icon: Code2,
    color: "neon-blue-light",
    description:
      "Building secure, scalable, and performant web and mobile applications using modern technologies and best practices. From responsive web apps to native mobile solutions, I deliver engineering excellence with security built-in from the ground up.",
    features: [
      "Responsive Web Applications",
      "Native & Cross-Platform Mobile Apps",
      "Progressive Web Apps (PWA)",
      "API Development & Integration",
      "Performance Optimization",
      "Secure Code Implementation",
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Services",
    icon: Shield,
    color: "neon-green-light",
    description:
      "Comprehensive cybersecurity solutions to protect your digital assets. From security architecture design to penetration testing and compliance, I help organizations build robust security postures that adapt to evolving threats.",
    features: [
      "Security Architecture Design",
      "Penetration Testing & Vulnerability Assessment",
      "Security Audits & Compliance",
      "Threat Modeling & Risk Analysis",
      "Incident Response & Forensics",
      "Security Training & Awareness",
    ],
  },
  {
    id: "consulting",
    title: "Consulting & Support",
    icon: Users,
    color: "neon-blue-light",
    description:
      "Strategic cybersecurity consulting and ongoing support to help organizations navigate complex security challenges. Whether you need expert guidance, security strategy development, or technical support, I provide tailored solutions.",
    features: [
      "Security Strategy & Planning",
      "Technical Architecture Consulting",
      "Code Review & Security Assessment",
      "DevSecOps Implementation",
      "Compliance & Risk Management",
      "Ongoing Support & Maintenance",
    ],
  },
];

export default function Services() {
  return (
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-neon-blue-light">Services</span>
            </h1>
            <p className="text-xl text-gray-300">
              Comprehensive solutions for web & mobile engineering, cybersecurity, and strategic consulting
            </p>
          </div>
        </FadeIn>

        {/* Service Sections */}
        <div className="space-y-16 mb-16">
          {serviceSections.map((service, index) => {
            const Icon = service.icon;
            const iconColorClass =
              service.color === "neon-blue-light" ? "text-neon-blue-light" : "text-neon-green-light";
            const buttonColorClass =
              service.color === "neon-blue-light"
                ? "bg-neon-blue-light text-dark-primary hover:glow-blue"
                : "bg-neon-green-light text-dark-primary hover:glow-green";
            const borderColorClass =
              service.color === "neon-blue-light"
                ? "border-neon-blue-light/30"
                : "border-neon-green-light/30";

            return (
              <SlideIn key={service.id} direction="up" delay={index * 0.2}>
                <GlassCard className={`border-2 ${borderColorClass}`}>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    {/* Left Side - Icon and Content */}
                    <div>
                      <div className="flex items-center gap-4 mb-6">
                        <div
                          className={`p-4 rounded-lg ${
                            service.color === "neon-blue-light"
                              ? "bg-neon-blue-light/10"
                              : "bg-neon-green-light/10"
                          }`}
                        >
                          <Icon className={iconColorClass} size={48} />
                        </div>
                        <h2
                          className={`text-3xl md:text-4xl font-bold ${iconColorClass}`}
                          style={{
                            textShadow:
                              service.color === "neon-blue-light"
                                ? "0 0 20px rgba(0, 240, 255, 0.3)"
                                : "0 0 20px rgba(57, 255, 20, 0.3)",
                          }}
                        >
                          {service.title}
                        </h2>
                      </div>
                      <p className="text-gray-300 text-lg leading-relaxed mb-6">
                        {service.description}
                      </p>

                      {/* Features List */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start gap-3">
                            <div
                              className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                                service.color === "neon-blue-light"
                                  ? "bg-neon-blue-light"
                                  : "bg-neon-green-light"
                              }`}
                              style={{
                                boxShadow:
                                  service.color === "neon-blue-light"
                                    ? "0 0 8px rgba(0, 240, 255, 0.6)"
                                    : "0 0 8px rgba(57, 255, 20, 0.6)",
                              }}
                            />
                            <span className="text-gray-400 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* CTA Button */}
                      <Link
                        href="/contact"
                        className={`group inline-flex items-center gap-2 px-8 py-4 ${buttonColorClass} rounded-lg font-bold text-lg transition-all shadow-lg`}
                      >
                        Get Started
                        <ArrowRight
                          size={20}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </Link>
                    </div>

                    {/* Right Side - Visual Element */}
                    <div className="relative h-64 lg:h-80 rounded-lg overflow-hidden">
                      <div
                        className={`absolute inset-0 ${
                          service.color === "neon-blue-light"
                            ? "bg-gradient-to-br from-neon-blue-light/20 to-neon-blue-dark/10"
                            : "bg-gradient-to-br from-neon-green-light/20 to-neon-green-dark/10"
                        }`}
                      />
                      <div className="absolute inset-0 grid-pattern opacity-20"></div>
                      <div className="relative h-full flex items-center justify-center">
                        <Icon
                          className={iconColorClass}
                          size={120}
                          style={{
                            filter:
                              service.color === "neon-blue-light"
                                ? "drop-shadow(0 0 30px rgba(0, 240, 255, 0.5))"
                                : "drop-shadow(0 0 30px rgba(57, 255, 20, 0.5))",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </SlideIn>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <FadeIn delay={0.8}>
          <GlassCard className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-gray-300 mb-8 text-lg">
              Let's discuss how we can help secure and build your digital solutions.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-neon-blue-light text-dark-primary rounded-lg font-bold text-lg hover:glow-blue transition-all shadow-lg group"
            >
              Contact Me
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </GlassCard>
        </FadeIn>
      </div>
    </div>
  );
}