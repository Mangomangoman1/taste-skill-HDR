"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, ArrowRight } from "@phosphor-icons/react";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-[#f9fafb]">
      {/* Subtle noise texture overlay */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[1400px] min-h-[100dvh] flex-col justify-center px-6 pt-24 md:flex-row md:items-center md:gap-12 md:pt-0">
        {/* Left: Text */}
        <div className="flex flex-1 flex-col gap-8 md:max-w-[580px]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#059669]/20 bg-[#d1fae5]/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#059669]"
          >
            <span className="h-2 w-2 rounded-full bg-[#059669] animate-pulse" />
            Open today in Hailey, Idaho
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
            className="text-4xl font-semibold tracking-tighter leading-[1.1] text-[#0f172a] md:text-6xl"
          >
            Device broken?{" "}
            <span className="text-[#059669]">We fix it.</span>{" "}
            No drama.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.3 }}
            className="max-w-[55ch] text-lg leading-relaxed text-[#64748b]"
          >
            Computer, phone, and tablet repair in the Wood River Valley. Most
            screen replacements done same day. Mail-in repair available
            statewide across Idaho.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.4 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="tel:+12087205822"
              className="group flex items-center justify-center gap-2 rounded-full bg-[#059669] px-8 py-4 text-base font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Phone weight="bold" className="h-5 w-5" />
              Call (208) 720-5822
              <ArrowRight
                weight="bold"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#services"
              className="flex items-center justify-center gap-2 rounded-full border border-[#cbd5e1] px-8 py-4 text-base font-semibold text-[#0f172a] transition-all hover:border-[#059669]/30 hover:bg-[#059669]/5"
            >
              See services
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-2 text-sm text-[#64748b]"
          >
            <MapPin weight="fill" className="h-4 w-4 text-[#059669]" />
            Walk-ins welcome. No appointment needed.
          </motion.p>
        </div>

        {/* Right: Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.3 }}
          className="relative mt-12 flex flex-1 items-center justify-center md:mt-0"
        >
          <div className="relative w-full max-w-[520px]">
            {/* Main device card */}
            <div className="rounded-[2rem] bg-white p-2 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.08)]">
              <img
                src="https://picsum.photos/seed/hdrrepair/520/380"
                alt="Device repair bench in Hailey, Idaho"
                className="h-auto w-full rounded-[1.5rem] object-cover"
                loading="eager"
              />
            </div>

            {/* Floating status card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-4 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.1)]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d1fae5]">
                  <span className="text-lg font-bold text-[#059669]">47</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0f172a]">Devices fixed</p>
                  <p className="text-xs text-[#64748b]">this month in Hailey</p>
                </div>
              </div>
            </motion.div>

            {/* Floating time card */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -right-4 top-8 rounded-2xl bg-[#0f172a] p-4 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.2)]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#059669]/20">
                  <span className="text-sm font-bold text-[#059669]">30m</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Avg. turnaround</p>
                  <p className="text-xs text-[#94a3b8]">for screen replacements</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
