import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TopNav } from "@/components/layout/top-nav";
import { BackgroundBlobs } from "@/components/layout/background-blobs";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { Preloader } from "@/components/layout/preloader";
import "./globals.css";

// Optimized Inter for body text with better readability
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// JetBrains Mono for code/monospace text
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Asad's Website",
  description: "Portfolio Website made by asad",
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-500 overflow-x-hidden antialiased subpixel-antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScrollProvider>
            <Preloader />
            <BackgroundBlobs />
            <TopNav />
            {children}

            <footer className="border-t border-neutral-200 dark:border-neutral-800">
              <div className="max-w-3xl mx-auto px-6 py-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-400">
                <p>© 2025 Asad Jawed</p>
                <p className="font-mono">May the Source be with you</p>
              </div>
            </footer>
          </SmoothScrollProvider>
        </ThemeProvider>

      </body>
    </html>
  );
}