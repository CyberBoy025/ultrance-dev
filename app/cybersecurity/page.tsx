"use client";

import { useState, useEffect } from "react";
import FadeIn from "@/components/animations/FadeIn";
import SlideIn from "@/components/animations/SlideIn";
import GlassCard from "@/components/ui/GlassCard";
import {
  Shield,
  AlertTriangle,
  Target,
  Lock,
  Eye,
  Zap,
  Code2,
  Network,
  Bug,
  Activity,
  CheckCircle,
  Loader,
  ArrowRight,
  Terminal,
  Search,
  FileCode,
  Database,
  Globe,
} from "lucide-react";
import Link from "next/link";

const threats = [
  {
    icon: Bug,
    title: "SQL Injection",
    description: "Protection against database manipulation attacks through input validation and parameterized queries.",
    severity: "High",
    color: "neon-blue-light",
  },
  {
    icon: AlertTriangle,
    title: "Cross-Site Scripting (XSS)",
    description: "Defense against malicious scripts injected into web applications through content security policies.",
    severity: "High",
    color: "neon-blue-light",
  },
  {
    icon: Lock,
    title: "Authentication Bypass",
    description: "Robust authentication mechanisms and multi-factor authentication to prevent unauthorized access.",
    severity: "Critical",
    color: "neon-green-light",
  },
  {
    icon: Network,
    title: "DDoS Attacks",
    description: "Protection against distributed denial-of-service attacks with rate limiting and traffic filtering.",
    severity: "High",
    color: "neon-blue-light",
  },
  {
    icon: FileCode,
    title: "Code Injection",
    description: "Prevention of arbitrary code execution through secure coding practices and input sanitization.",
    severity: "Critical",
    color: "neon-green-light",
  },
  {
    icon: Database,
    title: "Data Breaches",
    description: "Encryption, access controls, and monitoring to prevent unauthorized data access and exfiltration.",
    severity: "Critical",
    color: "neon-blue-light",
  },
];

const methodologySteps = [
  {
    step: "01",
    title: "Discovery & Reconnaissance",
    description: "Comprehensive assessment of your infrastructure, applications, and security posture to identify potential vulnerabilities and attack surfaces.",
    icon: Search,
  },
  {
    step: "02",
    title: "Threat Modeling",
    description: "Systematic analysis of potential threats, attack vectors, and risk scenarios specific to your environment and business context.",
    icon: Target,
  },
  {
    step: "03",
    title: "Vulnerability Assessment",
    description: "Automated and manual security testing to identify vulnerabilities, misconfigurations, and security gaps across your systems.",
    icon: Shield,
  },
  {
    step: "04",
    title: "Penetration Testing",
    description: "Simulated attacks by ethical hackers to validate security controls and identify exploitable vulnerabilities in real-world scenarios.",
    icon: Bug,
  },
  {
    step: "05",
    title: "Remediation & Hardening",
    description: "Prioritized recommendations and implementation of security fixes, patches, and hardening measures to address identified issues.",
    icon: CheckCircle,
  },
  {
    step: "06",
    title: "Continuous Monitoring",
    description: "Ongoing security monitoring, threat detection, and periodic reassessments to maintain and improve security posture over time.",
    icon: Eye,
  },
];

const securityTools = [
  { name: "Burp Suite", category: "Web App Testing", icon: Globe },
  { name: "OWASP ZAP", category: "Security Scanning", icon: Shield },
  { name: "Nmap", category: "Network Scanning", icon: Network },
  { name: "Metasploit", category: "Penetration Testing", icon: Bug },
  { name: "Wireshark", category: "Network Analysis", icon: Activity },
  { name: "SQLMap", category: "Database Testing", icon: Database },
  { name: "Nessus", category: "Vulnerability Scanner", icon: Search },
  { name: "Kali Linux", category: "Security Platform", icon: Terminal },
];

interface Vulnerability {
  id: string;
  name: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  status: "scanning" | "found" | "analyzed";
  description: string;
}

const simulatedVulnerabilities: Vulnerability[] = [
  {
    id: "vuln-1",
    name: "SQL Injection in login endpoint",
    severity: "Critical",
    status: "found",
    description: "Parameterized queries not implemented",
  },
  {
    id: "vuln-2",
    name: "XSS vulnerability in user input",
    severity: "High",
    status: "found",
    description: "Missing input sanitization",
  },
  {
    id: "vuln-3",
    name: "Missing security headers",
    severity: "Medium",
    status: "analyzed",
    description: "CSP, HSTS headers not configured",
  },
  {
    id: "vuln-4",
    name: "Weak encryption algorithm",
    severity: "High",
    status: "scanning",
    description: "Using deprecated TLS 1.0",
  },
];

export default function Cybersecurity() {
  const [scanProgress, setScanProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);

  useEffect(() => {
    if (isScanning) {
      const interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            setIsScanning(false);
            setVulnerabilities(simulatedVulnerabilities);
            return 100;
          }
          return prev + 2;
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isScanning]);

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setVulnerabilities([]);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "text-red-400 border-red-400/50 bg-red-400/10";
      case "High":
        return "text-orange-400 border-orange-400/50 bg-orange-400/10";
      case "Medium":
        return "text-yellow-400 border-yellow-400/50 bg-yellow-400/10";
      case "Low":
        return "text-blue-400 border-blue-400/50 bg-blue-400/10";
      default:
        return "text-gray-400 border-gray-400/50 bg-gray-400/10";
    }
  };

  return (
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-neon-blue-light">Cyber</span>
              <span className="text-neon-green-light">security</span>{" "}
              <span className="text-neon-blue-light">Authority</span>
            </h1>
            <p className="text-xl text-gray-300">
              Comprehensive protection against evolving cyber threats
            </p>
          </div>
        </FadeIn>

        {/* Threats I Protect Against */}
        <FadeIn delay={0.2}>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <span className="text-neon-blue-light">Threats I</span>{" "}
            <span className="text-neon-green-light">Protect Against</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {threats.map((threat, index) => {
            const Icon = threat.icon;
            const iconColorClass =
              threat.color === "neon-blue-light" ? "text-neon-blue-light" : "text-neon-green-light";
            return (
              <SlideIn key={threat.title} direction="up" delay={0.3 + index * 0.1}>
                <GlassCard className="h-full">
                  <div className="flex items-start justify-between mb-4">
                    <Icon className={iconColorClass} size={32} />
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded border ${
                        threat.severity === "Critical"
                          ? "text-red-400 border-red-400/50 bg-red-400/10"
                          : "text-orange-400 border-orange-400/50 bg-orange-400/10"
                      }`}
                    >
                      {threat.severity}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{threat.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{threat.description}</p>
                </GlassCard>
              </SlideIn>
            );
          })}
        </div>

        {/* Security Methodology */}
        <FadeIn delay={0.6}>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <span className="text-neon-blue-light">Security</span>{" "}
            <span className="text-neon-green-light">Methodology</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {methodologySteps.map((step, index) => {
            const Icon = step.icon;
            const isBlue = index % 2 === 0;
            return (
              <SlideIn key={step.step} direction="up" delay={0.7 + index * 0.1}>
                <GlassCard className="h-full">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className={`text-3xl font-bold font-mono ${
                        isBlue ? "text-neon-blue-light" : "text-neon-green-light"
                      }`}
                    >
                      {step.step}
                    </div>
                    <Icon
                      className={isBlue ? "text-neon-blue-light" : "text-neon-green-light"}
                      size={32}
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                </GlassCard>
              </SlideIn>
            );
          })}
        </div>

        {/* Tools I Use */}
        <FadeIn delay={1}>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <span className="text-neon-blue-light">Security</span>{" "}
            <span className="text-neon-green-light">Tools</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {securityTools.map((tool, index) => {
            const Icon = tool.icon;
            const isBlue = index % 2 === 0;
            return (
              <SlideIn key={tool.name} direction="up" delay={1.1 + index * 0.05}>
                <GlassCard className="text-center">
                  <Icon
                    className={`mx-auto mb-3 ${
                      isBlue ? "text-neon-blue-light" : "text-neon-green-light"
                    }`}
                    size={32}
                  />
                  <h4 className="font-semibold text-sm mb-1">{tool.name}</h4>
                  <p className="text-xs text-gray-500">{tool.category}</p>
                </GlassCard>
              </SlideIn>
            );
          })}
        </div>

        {/* Live Demo Vulnerability Scanner */}
        <FadeIn delay={1.3}>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <span className="text-neon-blue-light">Vulnerability</span>{" "}
            <span className="text-neon-green-light">Scanner Demo</span>
          </h2>
        </FadeIn>

        <SlideIn direction="up" delay={1.4}>
          <GlassCard className="mb-16">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  <Terminal className="text-neon-blue-light" size={24} />
                  Security Scanner
                </h3>
                {!isScanning && scanProgress === 0 && (
                  <button
                    onClick={startScan}
                    className="px-4 py-2 bg-neon-green-light text-dark-primary rounded-lg font-semibold hover:glow-green transition-all text-sm flex items-center gap-2"
                  >
                    <Search size={16} />
                    Start Scan
                  </button>
                )}
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-dark-tertiary rounded-full h-3 mb-4 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300 bg-gradient-to-r from-neon-blue-light to-neon-green-light"
                  style={{ width: `${scanProgress}%` }}
                >
                  {isScanning && (
                    <div className="h-full w-full animate-pulse bg-gradient-to-r from-neon-blue-light to-neon-green-light"></div>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-400">
                <span>Scan Progress: {scanProgress}%</span>
                {isScanning && (
                  <span className="flex items-center gap-2 text-neon-blue-light">
                    <Loader className="animate-spin" size={16} />
                    Scanning...
                  </span>
                )}
                {!isScanning && scanProgress === 100 && (
                  <span className="flex items-center gap-2 text-neon-green-light">
                    <CheckCircle size={16} />
                    Complete
                  </span>
                )}
              </div>
            </div>

            {/* Scan Results */}
            {vulnerabilities.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-semibold text-lg mb-4">Vulnerabilities Found</h4>
                {vulnerabilities.map((vuln) => (
                  <div
                    key={vuln.id}
                    className={`p-4 rounded-lg border ${getSeverityColor(vuln.severity)}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h5 className="font-semibold">{vuln.name}</h5>
                          <span className="text-xs px-2 py-1 rounded border border-current">
                            {vuln.severity}
                          </span>
                        </div>
                        <p className="text-sm opacity-80">{vuln.description}</p>
                      </div>
                      {vuln.status === "scanning" && (
                        <Loader className="animate-spin text-neon-blue-light" size={20} />
                      )}
                      {vuln.status === "found" && (
                        <AlertTriangle className="text-orange-400" size={20} />
                      )}
                      {vuln.status === "analyzed" && (
                        <CheckCircle className="text-neon-green-light" size={20} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!isScanning && scanProgress === 0 && (
              <div className="text-center py-8 text-gray-400">
                <Terminal className="mx-auto mb-4 text-neon-blue-light opacity-50" size={48} />
                <p>Click "Start Scan" to simulate a security vulnerability scan</p>
              </div>
            )}
          </GlassCard>
        </SlideIn>

        {/* Book an Audit CTA */}
        <FadeIn delay={1.5}>
          <GlassCard className="text-center max-w-4xl mx-auto border-2 border-neon-blue-light/30">
            <Shield className="mx-auto mb-6 text-neon-blue-light" size={64} />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Secure Your Systems?
            </h2>
            <p className="text-gray-300 mb-8 text-lg max-w-2xl mx-auto">
              Book a comprehensive security audit to identify vulnerabilities, assess your security
              posture, and implement robust protection measures. Let's work together to secure your
              digital infrastructure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-neon-blue-light text-dark-primary rounded-lg font-bold text-lg hover:glow-blue transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                Book Security Audit
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/services"
                className="px-8 py-4 glass rounded-lg text-white border border-neon-green-light/50 hover:border-neon-green-light hover:glow-green transition-all font-bold text-lg flex items-center justify-center gap-2"
              >
                View Services
                <ArrowRight size={20} />
              </Link>
            </div>
          </GlassCard>
        </FadeIn>
      </div>
    </div>
  );
}