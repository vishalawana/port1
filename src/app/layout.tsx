import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Vishal — Backend-Heavy Full Stack Developer",
    template: "%s | Vishal",
  },
  description:
    "Backend-heavy full stack developer specializing in scalable architectures, APIs, and distributed systems.",
  keywords: [
    "developer",
    "backend",
    "full stack",
    "node.js",
    "typescript",
    "portfolio",
  ],
  authors: [{ name: "Vishal" }],
  openGraph: {
    title: "Vishal — Backend-Heavy Full Stack Developer",
    description:
      "Backend-heavy full stack developer specializing in scalable architectures, APIs, and distributed systems.",
    type: "website",
  },
};

const navLinks = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Experience" },
  { href: "/resume", label: "Resume" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('theme') || 'dark';
                document.documentElement.setAttribute('data-theme', theme);
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          {/* Navigation */}
          <nav className="hero-nav fixed top-0 left-0 right-0 z-50">
            <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-8 lg:px-12">
              {/* DP Logo */}
              <Link href="/" className="flex items-center" aria-label="Home">
                <svg width="36" height="28" viewBox="0 0 36 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 0H8V28H0V0ZM10 4H18C22.4183 4 26 7.58172 26 12C26 16.4183 22.4183 20 18 20H10V4Z" fill="#8B7355" />
                  <path d="M18 0H26V28H18V0ZM10 8H18C20.2091 8 22 9.79086 22 12C22 14.2091 20.2091 16 18 16H10V8Z" fill="#A08968" fillOpacity="0.6" />
                </svg>
              </Link>

              {/* Center Nav Links */}
              <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="hero-nav-link text-sm font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* CTA + Theme Toggle */}
              <div className="flex items-center gap-4">
                <ThemeToggle />
                <a
                  href="mailto:hello@vishal.dev"
                  className="hero-nav-cta hidden sm:inline-flex items-center rounded-lg border-2 px-5 py-2 text-sm font-semibold transition-all"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </nav>

          {/* Main content */}
          <main className="min-h-screen">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t border-border">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-8">
              <p className="font-mono text-xs text-muted">
                © {new Date().getFullYear()} Vishal
              </p>
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted transition-colors hover:text-foreground"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted transition-colors hover:text-foreground"
                >
                  LinkedIn
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted transition-colors hover:text-foreground"
                >
                  Twitter
                </a>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
