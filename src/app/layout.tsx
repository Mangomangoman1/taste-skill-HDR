import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Hailey Device Repair | Computer & Phone Repair in Hailey, Idaho",
  description:
    "Fast, honest device repair in Hailey, Idaho. Screen replacements done same day. Computer, phone, and tablet repair. Mail-in repair available statewide across Idaho.",
  keywords: [
    "phone repair Hailey Idaho",
    "computer repair Wood River Valley",
    "screen replacement Hailey",
    "device repair near me Idaho",
    "mail-in repair Idaho",
    "laptop repair Ketchum",
  ],
  openGraph: {
    title: "Hailey Device Repair — Same-Day Phone & Computer Repair",
    description:
      "Most screen replacements done same day. Walk-ins welcome in Hailey. Statewide mail-in service across Idaho.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#f9fafb] font-sans text-[#0f172a]">
        {children}
      </body>
    </html>
  );
}
