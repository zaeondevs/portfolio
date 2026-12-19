import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navigation/navbar";
import { EditorialSidebar } from "@/components/navigation/editorial-sidebar";
import { SkipNav } from "@/components/ui/skip-nav";
import { SystemThemeSync } from "@/components/theme/system-theme-sync";
import { META } from "@/lib/content";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

const inter = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${META.name} — ${META.title}`,
  description: META.bio,
  keywords: ["senior software engineer", "Java", "Spring Boot", "microservices", "Kafka", "portfolio", "India"],
  authors: [{ name: META.name }],
  openGraph: {
    title: `${META.name} — ${META.title}`,
    description: META.bio,
    type: "website",
  },
};

/* Tells mobile browsers the site ships its own light and dark themes, so their
   automatic "dark mode for websites" never repaints the light theme. */
export const viewport: Viewport = {
  colorScheme: "light dark",
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ scrollBehavior: "smooth" }} suppressHydrationWarning>
      <head>
        {/* Sets data-theme before paint so there is no light/dark flash */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className={inter.variable} style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
        <SystemThemeSync />
        <SkipNav />
        <Navbar />
        <div className="editorial-shell">
          <EditorialSidebar />
          <main id="main-content" className="editorial-main">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
