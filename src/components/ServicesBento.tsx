"use client";

import { motion } from "framer-motion";
import {
  DeviceMobile,
  Desktop,
  BatteryCharging,
  Drop,
  HardDrives,
  CloudArrowUp,
} from "@phosphor-icons/react";

const services = [
  {
    icon: DeviceMobile,
    title: "Phone Repair",
    desc: "Screen replacement, charging ports, buttons, and water damage recovery for iPhone and Android.",
    accent: "from-[#059669]/10 to-transparent",
  },
  {
    icon: Desktop,
    title: "Computer Repair",
    desc: "Laptops and desktops. RAM, SSD upgrades, virus removal, OS troubleshooting. Most done same day.",
    accent: "from-[#0ea5e9]/10 to-transparent",
  },
  {
    icon: BatteryCharging,
    title: "Battery Service",
    desc: "Same-day battery replacements for most phone and laptop models. Genuine and aftermarket options.",
    accent: "from-[#f59e0b]/10 to-transparent",
  },
  {
    icon: Drop,
    title: "Water Damage",
    desc: "Professional cleaning and component-level drying. Honest assessment — if it's not fixable, we'll tell you straight.",
    accent: "from-[#059669]/10 to-transparent",
    wide: true,
  },
  {
    icon: HardDrives,
    title: "Data Recovery",
    desc: "Dead drive? We recover photos, documents, and files. No fix, no fee policy means zero risk.",
    accent: "from-[#8b5cf6]/10 to-transparent",
  },
  {
    icon: CloudArrowUp,
    title: "Mail-In Repair",
    desc: "Statewide Idaho service. Ship it in, we fix it, ship it back. Free return shipping on repairs over $100.",
    accent: "from-[#0ea5e9]/10 to-transparent",
    wide: true,
  },
];

export default function ServicesBento() {
  const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={spring}
          className="mb-14"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#059669]">
            What we fix
          </p>
          <h2 className="max-w-[22ch] text-3xl font-semibold tracking-tight leading-tight text-[#0f172a] md:text-5xl">
            Most repairs done same day
          </h2>
        </motion.div>

        {/* Bento grid — asymmetric, not equal 3-col */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ ...spring, delay: i * 0.06 }}
              className={`group relative overflow-hidden rounded-[2rem] border border-[#e2e8f0]/50 bg-white p-8 transition-shadow duration-300 hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.08)] ${
                service.wide ? "md:col-span-6" : "md:col-span-4"
              }`}
            >
              {/* Subtle gradient accent — top-left corner bleed */}
              <div
                className={`pointer-events-none absolute -top-12 -left-12 h-32 w-32 rounded-full bg-gradient-to-br ${service.accent} blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />

              <div className="relative">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f0fdf4] transition-transform duration-300 group-hover:scale-105">
                  <service.icon
                    weight="duotone"
                    className="h-6 w-6 text-[#059669]"
                  />
                </div>
                <h3 className="mb-2 text-lg font-semibold tracking-tight text-[#0f172a]">
                  {service.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#64748b]">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
