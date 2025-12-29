"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Mail, href: "mailto:contact@ultrance.dev", label: "Email" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 glass-card border-t backdrop-blur-md" style={{ borderColor: 'var(--border)' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold font-mono mb-3">
              <span className="text-neon-blue-light neon">
                ULTRANCE
              </span>
              <span className="text-neon-green-light neon">
                {" "}
                DEV
              </span>
            </h3>
            <p className="text-sm font-semibold mb-2">
              Securing the Digital Frontier
            </p>
            <p className="text-sm">
              Digital Security Architect specializing in cybersecurity solutions and secure software development.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-neon-blue-light neon">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-neon-blue-light transition-colors text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-neon-blue-light transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-neon-blue-light transition-colors text-sm">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-neon-blue-light transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-neon-blue-light">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 glass-card rounded-lg hover:text-neon-blue-light hover:glow-blue transition-all neon"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    aria-label={social.label}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t pt-8 text-center" style={{ borderColor: 'var(--border)' }}>
          <p className="text-sm">
            © {currentYear} ULTRANCE DEV. All rights reserved. | Designed by Somorin Favour
          </p>
        </div>
      </div>
    </footer>
  );
}
