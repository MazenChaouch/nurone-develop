import type { Metadata } from "next";
import { Poppins, DM_Sans } from "next/font/google";
import "./globals.css";
import { IntroProvider } from "@/context/intro-context";
import { IntroOverlay } from "@/components/intro-overlay";
import { ContactProvider } from "@/context/contact-context";
import { ContactModal } from "@/components/contact-modal";
import { ScrollToTop } from "@/components/layout/scroll-to-top";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nurone",
  description: "You bring the ambition. We build the system to scale it.",
  keywords: ["Nurone", "AI", "SaaS", "content generation"],
  authors: [{ name: "Nurone" }],
  openGraph: {
    title: "Nurone",
    description: "You bring the ambition. We build the system to scale it.",
    type: "website",
  },
};

import Script from "next/script";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${poppins.variable} ${dmSans.variable} antialiased`}
      >
        <Script id="scroll-restoration">
          {`history.scrollRestoration = "manual";`}
        </Script>
        <ContactProvider>
          <ContactModal />
          <ScrollToTop />
          {children}
        </ContactProvider>
      </body>
    </html>
  );
}
