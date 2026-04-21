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
  title: "Hailey Device Repair | Computer & Phone Repair in Idaho",
  description:
    "Fast, honest device repair in Hailey, Idaho. Screen replacement, battery service, water damage, mail-in repair statewide. Walk-ins welcome.",
  openGraph: {
    title: "Hailey Device Repair",
    description: "Computer & phone repair in Hailey, Idaho. Statewide mail-in service.",
    type: "website",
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
