
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/animations/SmoothScroll";
import { PageTransitionProvider } from "@/components/animations/PageTransition";
// import AIAgent from "@/components/ai-agent/AIAgent";
import HelpChat from "@/components/ai-agent/HelpChat";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NEXTIVITY — Creative Digital Agency",
    template: "%s | NEXTIVITY",
  },
  description:
    "We design, develop and build meaningful digital experiences. Websites, web applications, mobile apps, branding and motion design.",
  keywords: [
    "Digital Agency",
    "Web Development",
    "App Development",
    "UI UX Design",
    "Graphic Design",
    "Motion Graphics",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>
        <PageTransitionProvider>
          <SmoothScroll />
          {children}
          {/* <AIAgent /> */}
          <HelpChat />
        </PageTransitionProvider>
      </body>
    </html>
  );
}
