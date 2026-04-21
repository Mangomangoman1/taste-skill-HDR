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
    desc: "Screen replacement, charging ports, buttons, and water damage for iPhone and Android.",
    span: "col-span-1 row-span-1",
  },
  {
    icon: Desktop,
    title: "Computer Repair",
    desc: "Laptops and desktops. RAM, SSD upgrades, virus removal, and OS troubleshooting.",
    span: "col-span-1 row-span-1",
  },
  {
    icon: BatteryCharging,
    title: "Battery Service",
    desc: "Same-day battery replacements for most phone and laptop models.",
    span: "col-span-1 row-span-1",
  },
  {
    icon: Drop,
    title: "Water Damage",
    desc: "Professional cleaning and component-level drying. Honest assessment if it's fixable.",
    span: "col-span-1 md:col-span-2 row-span-1",
  },
  {
    icon: HardDrives,
    title: "Data Recovery",
    desc: "Dead drive? We recover photos, documents, and files. No fix, no fee policy.",
    span: "col-span-1 row-span-1",
  },
  {
    icon: CloudArrowUp,
    title: "Mail-In Repair",
    desc: "Statewide Idaho service. Ship it in, we fix it, ship it back. Free return shipping over $100.",
    span: "col-span-1 md:col-span-2 row-span-1",
  },
];

export default function ServicesBento() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="mb-16"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#059669]">
            What we fix
          </p>
          <h2 className="max-w-[20ch] text-3xl font-semibold tracking-tight leading-tight text-[#0f172a] md:text-5xl">
            Most repairs done same day
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: i * 0.08,
              }}
              className={`group ${service.span} rounded-[2rem] bg-white p-8 transition-shadow hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.08)] border border-[#e2e8f0]/50`}
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d1fae5] transition-transform group-hover:scale-105">
                <service.icon weight="duotone" className="h-6 w-6 text-[#059669]" />
              </div>
              <h3 className="mb-2 text-lg font-semibold tracking-tight text-[#0f172a]">
                {service.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#64748b]">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
