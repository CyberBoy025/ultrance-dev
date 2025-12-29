import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore cybersecurity projects and secure software development work by ULTRANCE DEV.",
  keywords: ["projects", "portfolio", "cybersecurity projects", "secure development", "security architecture"],
  openGraph: {
    title: "Projects | ULTRANCE DEV",
    description: "Explore cybersecurity projects and secure software development work.",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
