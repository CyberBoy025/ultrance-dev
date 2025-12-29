import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ConditionalNavbar from "@/components/layout/ConditionalNavbar";
import ConditionalFooter from "@/components/layout/ConditionalFooter";
import ConditionalBackground from "@/components/layout/ConditionalBackground";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ultrance.dev"),
  title: {
    default: "ULTRANCE DEV | Digital Security Architect",
    template: "%s | ULTRANCE DEV",
  },
  description: "Somorin Favour - Digital Security Architect specializing in cybersecurity solutions, secure software development, and enterprise security architecture.",
  keywords: [
    "cybersecurity",
    "security architect",
    "digital security",
    "secure development",
    "enterprise security",
    "penetration testing",
    "security audit",
    "zero trust",
    "cloud security",
    "application security",
  ],
  authors: [{ name: "Somorin Favour", url: "https://ultrance.dev" }],
  creator: "Somorin Favour",
  publisher: "ULTRANCE DEV",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ultrance.dev",
    siteName: "ULTRANCE DEV",
    title: "ULTRANCE DEV | Digital Security Architect",
    description: "Somorin Favour - Digital Security Architect specializing in cybersecurity solutions, secure software development, and enterprise security architecture.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ULTRANCE DEV - Digital Security Architect",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ULTRANCE DEV | Digital Security Architect",
    description: "Somorin Favour - Digital Security Architect specializing in cybersecurity solutions.",
    creator: "@ultrancedev",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://ultrance.dev",
  },
  category: "Cybersecurity",
  classification: "Cybersecurity Services",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen antialiased" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme') || 'dark';
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
        <div className="relative min-h-screen">
          <ConditionalBackground />
          <ConditionalNavbar />
          <main className="relative z-10">{children}</main>
          <ConditionalFooter />
        </div>
      </body>
    </html>
  );
}
