import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Movie Directory",
    template: "%s | Movie Directory",
  },
  description: "Discover your next favorite movie with our curated directory.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://movie-directory-demo.vercel.app",
    siteName: "Movie Directory",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Movie Directory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Movie Directory",
    description: "Discover your next favorite movie.",
    images: ["/og-image.jpg"],
    creator: "@shadcn",
  },
};

import { SiteFooter } from "@/components/site-footer";

// ... imports

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
