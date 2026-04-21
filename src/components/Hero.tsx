"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, ArrowRight, Clock, CheckCircle } from "@phosphor-icons/react";

function FloatingCard({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{
        repeat: Infinity,
        duration: 4 + delay,
        ease: "easeInOut",
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-[#f9fafb]">
      {/* Noise texture — fixed, pointer-events-none for performance */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[1400px] min-h-[100dvh] flex-col justify-center px-6 pt-24 md:flex-row md:items-center md:gap-16 md:pt-0">
        {/* Left: Text — asymmetric, left-aligned */}
        <div className="flex flex-1 flex-col gap-7 md:max-w-[560px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.1 }}
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[#059669]/20 bg-[#d1fae5]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#059669]"
          >
            <span className="h-2 w-2 rounded-full bg-[#059669] animate-pulse-soft" />
            Open today in Hailey, Idaho
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.15 }}
            className="text-4xl font-semibold tracking-tighter leading-[1.08] text-[#0f172a] md:text-[3.5rem]"
          >
            Device broken?{" "}
            <span className="bg-gradient-to-r from-[#059669] to-[#047857] bg-clip-text text-transparent">
              We fix it.
            </span>{" "}
            No drama.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.25 }}
            className="max-w-[52ch] text-lg leading-relaxed text-[#64748b]"
          >
            Computer, phone, and tablet repair in the Wood River Valley. Most
            screen replacements done same day. Mail-in repair available
            statewide across Idaho.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.35 }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="tel:+12087205822"
              className="group flex items-center justify-center gap-2.5 rounded-full bg-[#059669] px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(5,150,105,0.45)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Phone weight="bold" className="h-5 w-5" />
              Call (208) 720-5822
              <ArrowRight
                weight="bold"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#services"
              className="flex items-center justify-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-7 py-3.5 text-base font-semibold text-[#0f172a] transition-all hover:border-[#059669]/30 hover:bg-[#059669]/5"
            >
              See services
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm text-[#64748b]"
          >
            <span className="flex items-center gap-1.5">
              <MapPin weight="fill" className="h-4 w-4 text-[#059669]" />
              Walk-ins welcome
            </span>
            <span className="flex items-center gap-1.5">
              <Clock weight="fill" className="h-4 w-4 text-[#059669]" />
              Same-day screens
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle weight="fill" className="h-4 w-4 text-[#059669]" />
              90-day warranty
            </span>
          </motion.div>
        </div>

        {/* Right: Visual — asymmetric asset area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...spring, delay: 0.3 }}
          className="relative mt-14 flex flex-1 items-center justify-center md:mt-0"
        >
          <div className="relative w-full max-w-[500px]">
            {/* Main device card */}
            <div className="rounded-[2rem] bg-white p-2 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.08)]">
              <img
                src="https://picsum.photos/seed/hdrrepair/500/360"
                alt="Device repair bench in Hailey, Idaho"
                className="h-auto w-full rounded-[1.4rem] object-cover"
                loading="eager"
              />
            </div>

            {/* Floating: devices fixed */}
            <FloatingCard
              delay={0}
              className="absolute -bottom-5 -left-5 z-20 rounded-2xl bg-white p-4 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.1)]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d1fae5]">
                  <span className="text-base font-bold tabular-nums text-[#059669]">
                    47
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0f172a]">
                    Devices fixed
                  </p>
                  <p className="text-xs text-[#94a3b8]">this month in Hailey</p>
                </div>
              </div>
            </FloatingCard>

            {/* Floating: turnaround */}
            <FloatingCard
              delay={1.2}
              className="absolute -right-3 top-6 z-20 rounded-2xl bg-[#0a0f1a] p-4 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.25)]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#059669]/15">
                  <span className="text-sm font-bold text-[#059669]">30m</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Avg. turnaround
                  </p>
                  <p className="text-xs text-[#64748b]">
                    for screen replacements
                  </p>
                </div>
              </div>
            </FloatingCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
