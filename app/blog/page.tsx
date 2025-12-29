import { Metadata } from "next";
import FadeIn from "@/components/animations/FadeIn";
import SlideIn from "@/components/animations/SlideIn";
import GlassCard from "@/components/ui/GlassCard";
import {
  Calendar,
  Clock,
  ArrowRight,
  Shield,
  Code2,
  Lock,
  Network,
  FileCode,
  Tag,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description: "Cybersecurity insights, security architecture articles, and secure development best practices from ULTRANCE DEV.",
  keywords: ["blog", "cybersecurity blog", "security articles", "security insights", "secure development"],
  openGraph: {
    title: "Blog | ULTRANCE DEV",
    description: "Cybersecurity insights, security architecture articles, and secure development best practices.",
  },
};

interface BlogPost {
  title: string;
  excerpt: string;
  content: string; // Markdown-like content
  date: string;
  readTime: string;
  slug: string;
  category: string;
  tags: string[];
  author: string;
  featured?: boolean;
}

const blogPosts: BlogPost[] = [
  {
    title: "Understanding Zero Trust Architecture",
    excerpt:
      "Explore the principles of zero trust security and how to implement it in modern enterprise environments. Learn about micro-segmentation, identity-based access, and continuous verification.",
    content: `# Understanding Zero Trust Architecture

Zero Trust is a security model based on the principle of "never trust, always verify." In this comprehensive guide, we'll explore:

- Core principles of Zero Trust
- Implementation strategies
- Identity and access management
- Network micro-segmentation
- Continuous monitoring and verification

## Core Principles

Zero Trust assumes that no user or device should be trusted by default, regardless of their location. Every access request must be verified and authorized.

## Implementation

Key components include:
1. Identity verification
2. Device security posture
3. Least privilege access
4. Continuous monitoring`,
    date: "2024-01-15",
    readTime: "5 min read",
    slug: "zero-trust-architecture",
    category: "Security Architecture",
    tags: ["Zero Trust", "Network Security", "IAM", "Enterprise"],
    author: "Somorin Favour",
    featured: true,
  },
  {
    title: "Secure Coding Best Practices",
    excerpt:
      "Essential secure coding practices every developer should know to build more secure applications. Covering input validation, authentication, encryption, and common vulnerabilities.",
    content: `# Secure Coding Best Practices

Building secure applications starts with secure coding practices. This article covers:

- Input validation and sanitization
- Authentication and authorization
- Secure data storage
- Error handling
- Dependency management

## Input Validation

Always validate and sanitize user input to prevent injection attacks. Use parameterized queries and prepared statements.`,
    date: "2024-01-10",
    readTime: "8 min read",
    slug: "secure-coding-best-practices",
    category: "Secure Development",
    tags: ["Secure Coding", "OWASP", "Best Practices", "Development"],
    author: "Somorin Favour",
    featured: true,
  },
  {
    title: "Cloud Security: Common Pitfalls and Solutions",
    excerpt:
      "Learn about common cloud security mistakes and how to avoid them in your infrastructure. From misconfigured buckets to exposed credentials.",
    content: `# Cloud Security: Common Pitfalls and Solutions

Cloud security requires careful configuration and monitoring. Common issues include:

- Misconfigured storage buckets
- Exposed credentials and secrets
- Inadequate access controls
- Missing encryption
- Compliance gaps

## Best Practices

Implement proper IAM policies, enable encryption at rest and in transit, and regularly audit your cloud configurations.`,
    date: "2024-01-05",
    readTime: "6 min read",
    slug: "cloud-security-pitfalls",
    category: "Cloud Security",
    tags: ["Cloud Security", "AWS", "Azure", "GCP", "DevOps"],
    author: "Somorin Favour",
  },
  {
    title: "Implementing OWASP Top 10 Protection",
    excerpt:
      "A practical guide to protecting your applications against the OWASP Top 10 security risks. Step-by-step implementation strategies and code examples.",
    content: `# Implementing OWASP Top 10 Protection

The OWASP Top 10 represents the most critical security risks to web applications. This guide covers:

1. Injection attacks
2. Broken authentication
3. Sensitive data exposure
4. XML external entities (XXE)
5. Broken access control
6. Security misconfiguration
7. Cross-site scripting (XSS)
8. Insecure deserialization
9. Using components with known vulnerabilities
10. Insufficient logging and monitoring`,
    date: "2023-12-28",
    readTime: "10 min read",
    slug: "owasp-top-10-protection",
    category: "Application Security",
    tags: ["OWASP", "Web Security", "Vulnerabilities", "Best Practices"],
    author: "Somorin Favour",
    featured: true,
  },
  {
    title: "Security Architecture Patterns",
    excerpt:
      "Common security architecture patterns and when to use them in your system design. From defense in depth to security by design principles.",
    content: `# Security Architecture Patterns

Effective security architecture follows proven patterns:

- Defense in depth
- Principle of least privilege
- Security by design
- Fail secure
- Separation of duties
- Defense in depth

## Implementation

These patterns provide a foundation for building secure systems that can withstand various attack vectors.`,
    date: "2023-12-20",
    readTime: "7 min read",
    slug: "security-architecture-patterns",
    category: "Security Architecture",
    tags: ["Architecture", "Design Patterns", "Security", "Enterprise"],
    author: "Somorin Favour",
  },
  {
    title: "Incident Response Planning",
    excerpt:
      "How to build an effective incident response plan that minimizes damage and recovery time. From preparation to post-incident analysis.",
    content: `# Incident Response Planning

A well-structured incident response plan is crucial for minimizing the impact of security incidents:

## Phases

1. **Preparation**: Establish policies and procedures
2. **Identification**: Detect and confirm incidents
3. **Containment**: Limit damage and prevent spread
4. **Eradication**: Remove threat from systems
5. **Recovery**: Restore normal operations
6. **Lessons Learned**: Document and improve

## Key Components

- Incident response team
- Communication plan
- Tooling and resources
- Documentation procedures`,
    date: "2023-12-15",
    readTime: "9 min read",
    slug: "incident-response-planning",
    category: "Incident Response",
    tags: ["Incident Response", "Security Operations", "Planning", "Strategy"],
    author: "Somorin Favour",
  },
  {
    title: "API Security Best Practices",
    excerpt:
      "Securing REST and GraphQL APIs requires careful attention to authentication, authorization, rate limiting, and input validation.",
    content: `# API Security Best Practices

APIs are a critical attack surface. Key security measures include:

- Authentication and authorization (OAuth 2.0, JWT)
- Rate limiting and throttling
- Input validation
- Encryption in transit (TLS)
- API versioning
- Comprehensive logging

## Implementation

Use API gateways, implement proper authentication flows, and always validate input data.`,
    date: "2023-12-10",
    readTime: "6 min read",
    slug: "api-security-best-practices",
    category: "API Security",
    tags: ["API Security", "REST", "GraphQL", "OAuth", "JWT"],
    author: "Somorin Favour",
  },
  {
    title: "Container Security Fundamentals",
    excerpt:
      "Securing containerized applications with Docker and Kubernetes. Image scanning, runtime security, and best practices for container orchestration.",
    content: `# Container Security Fundamentals

Container security requires attention at multiple levels:

- Container image security
- Runtime security
- Orchestration security
- Network policies
- Secret management

## Best Practices

Scan images for vulnerabilities, use minimal base images, implement network policies, and secure your container registry.`,
    date: "2023-12-05",
    readTime: "7 min read",
    slug: "container-security-fundamentals",
    category: "DevOps Security",
    tags: ["Containers", "Docker", "Kubernetes", "DevSecOps", "CI/CD"],
    author: "Somorin Favour",
  },
  {
    title: "Cryptography in Practice",
    excerpt:
      "Understanding encryption, hashing, and digital signatures. When to use symmetric vs asymmetric encryption and choosing the right algorithms.",
    content: `# Cryptography in Practice

Effective use of cryptography is essential for data protection:

- Symmetric encryption (AES)
- Asymmetric encryption (RSA, ECC)
- Hash functions (SHA-256)
- Digital signatures
- Key management

## Implementation

Choose appropriate algorithms, manage keys securely, and never implement your own crypto. Use established libraries and frameworks.`,
    date: "2023-11-28",
    readTime: "8 min read",
    slug: "cryptography-in-practice",
    category: "Cryptography",
    tags: ["Cryptography", "Encryption", "Security", "Data Protection"],
    author: "Somorin Favour",
  },
];

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "Security Architecture":
      return Shield;
    case "Secure Development":
      return Code2;
    case "Cloud Security":
      return Network;
    case "Application Security":
      return Lock;
    case "Incident Response":
      return Shield;
    case "API Security":
      return FileCode;
    case "DevOps Security":
      return Code2;
    case "Cryptography":
      return Lock;
    default:
      return FileCode;
  }
};

const getCategoryColor = (index: number) => {
  return index % 2 === 0 ? "neon-blue-light" : "neon-green-light";
};

export default function Blog() {
  const featuredPosts = blogPosts.filter((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-neon-blue-light">Security</span>{" "}
              <span className="text-neon-green-light">Blog</span>
            </h1>
            <p className="text-xl text-gray-300">
              Insights, tips, and best practices for cybersecurity and secure development
            </p>
          </div>
        </FadeIn>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <div className="mb-16">
            <FadeIn delay={0.2}>
              <h2 className="text-2xl md:text-3xl font-bold mb-8">
                <span className="text-neon-blue-light">Featured</span>{" "}
                <span className="text-neon-green-light">Articles</span>
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {featuredPosts.map((post, index) => {
                const CategoryIcon = getCategoryIcon(post.category);
                const iconColorClass = getCategoryColor(index);
                return (
                  <SlideIn key={post.slug} direction="up" delay={0.3 + index * 0.1}>
                    <GlassCard className="h-full flex flex-col group cursor-pointer border-2 border-neon-blue-light/20 hover:border-neon-blue-light/50 transition-colors">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded-lg ${
                              iconColorClass === "neon-blue-light"
                                ? "bg-neon-blue-light/10"
                                : "bg-neon-green-light/10"
                            }`}
                          >
                            <CategoryIcon
                              className={
                                iconColorClass === "neon-blue-light"
                                  ? "text-neon-blue-light"
                                  : "text-neon-green-light"
                              }
                              size={24}
                            />
                          </div>
                          <span className="px-3 py-1 glass-light text-xs rounded-full text-gray-300 border border-white/10 font-mono">
                            Featured
                          </span>
                        </div>
                      </div>
                      <h2 className="text-xl md:text-2xl font-bold mb-3 text-white group-hover:text-neon-blue-light transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-gray-400 text-sm mb-4 leading-relaxed flex-grow">
                        {post.excerpt}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 glass-light text-xs rounded-md text-gray-400 border border-white/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-4 pt-4 border-t border-white/10">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Calendar size={14} />
                            <span>
                              {new Date(post.date).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock size={14} />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-2 text-neon-blue-light hover:text-neon-green-light group-hover:gap-3 transition-all text-sm font-semibold"
                      >
                        Read Article
                        <ArrowRight size={16} />
                      </Link>
                    </GlassCard>
                  </SlideIn>
                );
              })}
            </div>
          </div>
        )}

        {/* All Posts */}
        <FadeIn delay={0.6}>
          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            <span className="text-neon-blue-light">All</span>{" "}
            <span className="text-neon-green-light">Articles</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {blogPosts.map((post, index) => {
            const CategoryIcon = getCategoryIcon(post.category);
            const iconColorClass = getCategoryColor(index);
            return (
              <SlideIn key={post.slug} direction="up" delay={0.7 + index * 0.05}>
                <GlassCard className="h-full flex flex-col group cursor-pointer hover:border-neon-blue-light/30 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <CategoryIcon
                        className={
                          iconColorClass === "neon-blue-light"
                            ? "text-neon-blue-light"
                            : "text-neon-green-light"
                        }
                        size={24}
                      />
                      <span className="text-xs text-gray-500 font-mono">{post.category}</span>
                    </div>
                  </div>
                  <h2 className="text-xl font-bold mb-3 text-white group-hover:text-neon-blue-light transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed flex-grow">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 glass-light text-xs rounded-md text-gray-400 border border-white/10 flex items-center gap-1"
                      >
                        <Tag size={10} />
                        {tag}
                      </span>
                    ))}
                    {post.tags.length > 2 && (
                      <span className="px-2 py-1 text-xs text-gray-500">+{post.tags.length - 2}</span>
                    )}
                  </div>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2">
                      <Calendar size={12} />
                      <span>
                        {new Date(post.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={12} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-neon-blue-light hover:text-neon-green-light group-hover:gap-3 transition-all text-sm font-medium"
                  >
                    Read More
                    <ArrowRight size={16} />
                  </Link>
                </GlassCard>
              </SlideIn>
            );
          })}
        </div>

        {/* Coming Soon Note */}
        <FadeIn delay={1}>
          <GlassCard className="text-center">
            <p className="text-gray-300">
              More articles coming soon! Check back regularly for the latest cybersecurity insights
              and secure development best practices.
            </p>
          </GlassCard>
        </FadeIn>
      </div>
    </div>
  );
}