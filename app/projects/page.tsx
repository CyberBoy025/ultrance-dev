"use client";

import { useState } from "react";
import FadeIn from "@/components/animations/FadeIn";
import SlideIn from "@/components/animations/SlideIn";
import GlassCard from "@/components/ui/GlassCard";
import Modal from "@/components/ui/Modal";
import {
  ExternalLink,
  Shield,
  Code2,
  Lock,
  Network,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  techStack: string[];
  securityHighlights: string[];
  icon: typeof Shield;
  color: "neon-blue-light" | "neon-green-light";
  year: string;
  category: string;
}

const projects: Project[] = [
  {
    id: "enterprise-security",
    title: "Enterprise Security Architecture",
    description:
      "Designed and implemented a comprehensive security architecture for a Fortune 500 company's cloud infrastructure, reducing security incidents by 95%.",
    longDescription:
      "Led the design and implementation of a comprehensive security architecture for a Fortune 500 company's multi-cloud infrastructure. The solution integrated zero-trust principles, implemented advanced threat detection, and established robust access controls across AWS, Azure, and GCP environments. The architecture reduced security incidents by 95% and improved compliance posture significantly.",
    tags: ["Security Architecture", "Cloud Security", "Enterprise"],
    techStack: ["AWS", "Azure", "GCP", "Terraform", "Kubernetes", "Istio", "Vault"],
    securityHighlights: [
      "Zero-trust network architecture",
      "Multi-cloud security integration",
      "Advanced threat detection & response",
      "95% reduction in security incidents",
      "SOC 2 Type II compliance achieved",
    ],
    icon: Shield,
    color: "neon-blue-light",
    year: "2024",
    category: "Security Architecture",
  },
  {
    id: "payment-gateway",
    title: "Secure Payment Gateway",
    description:
      "Developed a PCI-DSS compliant payment processing system with end-to-end encryption and fraud detection capabilities.",
    longDescription:
      "Built a scalable, PCI-DSS Level 1 compliant payment gateway processing millions of transactions monthly. Implemented end-to-end encryption, tokenization, and real-time fraud detection using machine learning. The system achieved 99.99% uptime and processed over $500M in transactions with zero security breaches.",
    tags: ["Secure Development", "PCI-DSS", "Encryption"],
    techStack: ["Node.js", "PostgreSQL", "Redis", "Docker", "Kubernetes", "React", "TypeScript"],
    securityHighlights: [
      "PCI-DSS Level 1 compliance",
      "End-to-end encryption",
      "Real-time fraud detection",
      "Tokenization of sensitive data",
      "Zero security breaches",
    ],
    icon: Lock,
    color: "neon-green-light",
    year: "2023",
    category: "Secure Development",
  },
  {
    id: "zero-trust",
    title: "Zero Trust Network Implementation",
    description:
      "Architected and deployed a zero-trust network model for a financial institution, implementing micro-segmentation and identity-based access controls.",
    longDescription:
      "Designed and implemented a comprehensive zero-trust network architecture for a major financial institution. The solution included micro-segmentation, identity-based access controls, continuous authentication, and real-time threat monitoring. Resulted in a 90% reduction in lateral movement threats and improved network security posture.",
    tags: ["Zero Trust", "Network Security", "IAM"],
    techStack: ["Cisco ACI", "Palo Alto", "Okta", "SIEM", "Python", "Ansible"],
    securityHighlights: [
      "Zero-trust network architecture",
      "Micro-segmentation implementation",
      "Identity-based access controls",
      "90% reduction in lateral movement",
      "Continuous authentication & monitoring",
    ],
    icon: Network,
    color: "neon-blue-light",
    year: "2024",
    category: "Network Security",
  },
  {
    id: "audit-platform",
    title: "Security Audit Platform",
    description:
      "Built an automated security auditing platform that scans codebases for vulnerabilities and generates compliance reports.",
    longDescription:
      "Developed an enterprise-grade security audit platform that automates vulnerability scanning, compliance checking, and security reporting. The platform integrates with CI/CD pipelines, supports multiple programming languages, and provides actionable security insights. Used by 50+ development teams to improve code security posture.",
    tags: ["Security Tools", "Automation", "Compliance"],
    techStack: ["Python", "Django", "Docker", "PostgreSQL", "Celery", "React", "GitHub Actions"],
    securityHighlights: [
      "Automated vulnerability scanning",
      "CI/CD pipeline integration",
      "Multi-language support",
      "Compliance reporting (OWASP, CWE)",
      "Actionable security insights",
    ],
    icon: Code2,
    color: "neon-green-light",
    year: "2023",
    category: "Security Tools",
  },
  {
    id: "pentest-framework",
    title: "Penetration Testing Framework",
    description:
      "Created a comprehensive penetration testing framework with automated vulnerability scanning and manual testing workflows.",
    longDescription:
      "Built a comprehensive penetration testing framework combining automated scanning tools with structured manual testing workflows. The framework includes custom exploit modules, reporting templates, and integration with popular security tools. Used for security assessments across web applications, APIs, and network infrastructure.",
    tags: ["Penetration Testing", "Security Testing", "Automation"],
    techStack: ["Python", "Metasploit", "Burp Suite", "Nmap", "SQLMap", "Custom Tools"],
    securityHighlights: [
      "Automated & manual testing workflows",
      "Custom exploit modules",
      "Comprehensive reporting",
      "OWASP Top 10 coverage",
      "Network & web application testing",
    ],
    icon: Shield,
    color: "neon-blue-light",
    year: "2023",
    category: "Security Testing",
  },
  {
    id: "iot-security",
    title: "IoT Security Solution",
    description:
      "Developed a security framework for IoT devices with secure boot, encrypted communication, and device authentication.",
    longDescription:
      "Designed and implemented a comprehensive security framework for IoT devices including secure boot processes, encrypted device-to-cloud communication, certificate-based authentication, and remote device management. The framework supports over 100,000 connected devices with minimal overhead and maintains high security standards.",
    tags: ["IoT Security", "Embedded Systems", "Encryption"],
    techStack: ["C/C++", "ARM TrustZone", "MQTT", "TLS", "AWS IoT", "Python"],
    securityHighlights: [
      "Secure boot implementation",
      "End-to-end encryption",
      "Certificate-based authentication",
      "Remote device management",
      "Scalable to 100K+ devices",
    ],
    icon: Lock,
    color: "neon-green-light",
    year: "2022",
    category: "IoT Security",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openModal = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-neon-blue-light">Projects</span>{" "}
              <span className="text-neon-green-light">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-300">
              Showcase of security architecture and secure development projects
            </p>
          </div>
        </FadeIn>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const iconColorClass =
              project.color === "neon-blue-light" ? "text-neon-blue-light" : "text-neon-green-light";
            return (
              <SlideIn key={project.id} direction="up" delay={index * 0.1}>
                <GlassCard
                  className="h-full flex flex-col cursor-pointer group"
                  onClick={() => openModal(project)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <Icon className={`${iconColorClass} flex-shrink-0`} size={48} />
                    <ExternalLink
                      className={`${iconColorClass} opacity-0 group-hover:opacity-100 transition-opacity`}
                      size={20}
                    />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-gray-500 font-mono">{project.year}</span>
                    <span className="text-gray-600">•</span>
                    <span className="text-xs text-gray-500">{project.category}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-neon-blue-light transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 flex-grow leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Tech Stack Preview */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 glass-light text-xs rounded-md text-gray-300 border border-white/10 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-2 py-1 text-xs text-gray-500">+{project.techStack.length - 3}</span>
                    )}
                  </div>

                  {/* Security Highlights Badge */}
                  <div className="flex items-center gap-2 text-xs text-neon-green-light">
                    <Shield size={14} />
                    <span>{project.securityHighlights.length} Security Features</span>
                  </div>
                </GlassCard>
              </SlideIn>
            );
          })}
        </div>

        {/* Modal */}
        <Modal isOpen={!!selectedProject} onClose={closeModal}>
          {selectedProject && (
            <div className="p-6 md:p-8">
              {/* Modal Header */}
              <div className="mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-lg ${
                        selectedProject.color === "neon-blue-light"
                          ? "bg-neon-blue-light/10"
                          : "bg-neon-green-light/10"
                      }`}
                    >
                      <selectedProject.icon
                        className={
                          selectedProject.color === "neon-blue-light"
                            ? "text-neon-blue-light"
                            : "text-neon-green-light"
                        }
                        size={32}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm text-gray-500 font-mono">{selectedProject.year}</span>
                        <span className="text-gray-600">•</span>
                        <span className="text-sm text-gray-500">{selectedProject.category}</span>
                      </div>
                      <h2 className="text-3xl font-bold text-white mb-2">{selectedProject.title}</h2>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">{selectedProject.longDescription}</p>
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-4 text-neon-blue-light flex items-center gap-2">
                  <Code2 size={24} />
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-2 glass-light rounded-lg text-sm text-gray-300 border border-white/10 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Security Highlights */}
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-4 text-neon-green-light flex items-center gap-2">
                  <Shield size={24} />
                  Security Highlights
                </h3>
                <div className="space-y-3">
                  {selectedProject.securityHighlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle
                        className="text-neon-green-light flex-shrink-0 mt-0.5"
                        size={20}
                      />
                      <span className="text-gray-300">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 text-gray-400">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 glass-light text-sm rounded-full text-gray-300 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-white/10">
                <Link
                  href="/contact"
                  className="flex-1 px-6 py-3 bg-neon-blue-light text-dark-primary rounded-lg font-semibold hover:glow-blue transition-all text-center flex items-center justify-center gap-2"
                >
                  Discuss Project
                  <ArrowRight size={18} />
                </Link>
                <button
                  onClick={closeModal}
                  className="px-6 py-3 glass rounded-lg text-white border border-white/20 hover:border-neon-green-light transition-all font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}