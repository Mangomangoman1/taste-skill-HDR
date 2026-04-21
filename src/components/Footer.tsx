"use client";

import { Wrench, MapPin, Phone, Envelope } from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer className="border-t border-[#e2e8f0] bg-white py-16">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-3">
          {/* Brand */}
          <div>
            <a
              href="#"
              className="mb-4 flex items-center gap-2.5 text-[#0f172a]"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#059669]">
                <Wrench weight="fill" className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-sm font-semibold tracking-tight">
                Hailey Device Repair
              </span>
            </a>
            <p className="max-w-[30ch] text-sm leading-relaxed text-[#64748b]">
              Fast, honest device repair in Hailey, Idaho. Walk-ins welcome.
              Statewide mail-in service available.
            </p>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#94a3b8]">
              Contact
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+12087205822"
                className="flex items-center gap-2.5 text-sm text-[#475569] transition-colors hover:text-[#0f172a]"
              >
                <Phone weight="bold" className="h-4 w-4 text-[#059669]" />
                (208) 720-5822
              </a>
              <a
                href="mailto:repair@haileyrepair.com"
                className="flex items-center gap-2.5 text-sm text-[#475569] transition-colors hover:text-[#0f172a]"
              >
                <Envelope weight="bold" className="h-4 w-4 text-[#059669]" />
                repair@haileyrepair.com
              </a>
              <p className="flex items-center gap-2.5 text-sm text-[#475569]">
                <MapPin weight="fill" className="h-4 w-4 text-[#059669]" />
                Hailey, Idaho 83333
              </p>
            </div>
          </div>

          {/* Legal */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#94a3b8]">
              Legal
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="#"
                className="text-sm text-[#475569] transition-colors hover:text-[#0f172a]"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-sm text-[#475569] transition-colors hover:text-[#0f172a]"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-sm text-[#475569] transition-colors hover:text-[#0f172a]"
              >
                Warranty & Returns
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[#f1f5f9] pt-8 text-center text-xs text-[#94a3b8]">
          &copy; {new Date().getFullYear()} Hailey Device Repair. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
