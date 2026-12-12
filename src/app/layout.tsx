import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://dev-portfolio-cms.vercel.app"),
  title: { default: "Pawani Gamage | Engineering Portfolio", template: "%s | Pawani Gamage" },
  description: "Pawani Gamage, a final-year Computer Science and Engineering undergraduate at the University of Moratuwa. Explore her software engineering experience, machine learning projects, and systems research.",
  openGraph: {
    type: "website",
    siteName: "Pawani Gamage",
    locale: "en_LK",
  },
  twitter: { card: "summary_large_image" },
};

const initializeTheme = `try {
  const saved = localStorage.getItem("theme");
  const dark = saved === "dark" || (saved !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.classList.toggle("light", !dark);
} catch {}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
