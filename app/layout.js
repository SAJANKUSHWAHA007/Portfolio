import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import ThemeRegistry from "@/components/ThemeRegistry";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Sajan Kushwaha | Frontend Developer & Creative Technologist",
  description: "Portfolio of Sajan Kushwaha, a Frontend Developer specialized in React, Next.js, and immersive 3D web experiences using Three.js.",
  keywords: ["Sajan Kushwaha", "Frontend Developer", "Next.js", "React", "Three.js", "Creative Developer", "Portfolio"],
  authors: [{ name: "Sajan Kushwaha" }],
  openGraph: {
    title: "Sajan Kushwaha | Frontend Developer Portfolio",
    description: "Explore the modern interactive 3D portfolio of Sajan Kushwaha, highlighting React, Next.js, and Three.js projects.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} style={{ scrollBehavior: 'auto' }}>
      <head>
        {/* Prevent flash of light mode when loading page */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const mode = localStorage.getItem('theme-mode') || 'dark';
                  document.documentElement.setAttribute('data-theme', mode);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <ThemeRegistry>
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </ThemeRegistry>
      </body>
    </html>
  );
}
