"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-dark-bg">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-[16px] md:px-[56px] md:py-[20px]">
        {/* Logo */}
        <div className="flex items-center gap-[8px] md:gap-[12px]">
          <div className="h-[28px] w-[28px] rounded-sm bg-primary md:h-[32px] md:w-[32px]" />
          <span className="font-heading text-[14px] font-bold tracking-[2px] text-white-text md:text-[18px]">
            FRESH START
          </span>
          <span className="hidden font-heading text-[14px] font-normal tracking-[2px] text-gray-text sm:inline md:text-[18px]">
            PAINT CO.
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-[32px] lg:flex">
          <a
            href="#services"
            className="font-heading text-[12px] font-semibold tracking-[1px] text-white-text transition-colors duration-200 ease-[var(--ease-out-quart)] hover:text-primary"
          >
            SERVICES
          </a>
          <a
            href="#about"
            className="font-heading text-[12px] font-semibold tracking-[1px] text-gray-text transition-colors duration-200 ease-[var(--ease-out-quart)] hover:text-primary"
          >
            ABOUT
          </a>
          <a
            href="#portfolio"
            className="font-heading text-[12px] font-semibold tracking-[1px] text-gray-text transition-colors duration-200 ease-[var(--ease-out-quart)] hover:text-primary"
          >
            PORTFOLIO
          </a>
          <a
            href="#contact"
            className="font-heading text-[12px] font-semibold tracking-[1px] text-gray-text transition-colors duration-200 ease-[var(--ease-out-quart)] hover:text-primary"
          >
            CONTACT
          </a>
          <a
            href="#quote"
            className="bg-primary px-[20px] py-[12px] font-heading text-[11px] font-semibold tracking-[1px] text-white-text transition-all duration-300 ease-[var(--ease-out-quart)] hover:bg-primary-dark hover:shadow-[0_4px_16px_rgba(192,90,60,0.25)]"
          >
            GET A QUOTE
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="flex flex-col gap-[5px] lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-[2px] w-[20px] bg-white-text transition-transform duration-300 ease-[var(--ease-out-quart)] ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`block h-[2px] w-[20px] bg-white-text transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-[2px] w-[20px] bg-white-text transition-transform duration-300 ease-[var(--ease-out-quart)] ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className="grid lg:hidden"
        style={{
          gridTemplateRows: menuOpen ? "1fr" : "0fr",
          transition: "grid-template-rows 400ms var(--ease-out-expo)",
        }}
      >
        <div className="overflow-hidden">
          <nav className="flex flex-col gap-[20px] bg-dark-bg px-6 pb-[28px] md:px-[56px]">
            {["SERVICES", "ABOUT", "PORTFOLIO", "CONTACT"].map((item, i) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-heading text-[14px] font-semibold tracking-[1px] text-gray-text transition-colors duration-200 hover:text-primary"
                style={{
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? "translateX(0)" : "translateX(-12px)",
                  transition: `opacity 300ms var(--ease-out-expo) ${menuOpen ? 100 + i * 60 : 0}ms, transform 300ms var(--ease-out-expo) ${menuOpen ? 100 + i * 60 : 0}ms, color 200ms`,
                }}
              >
                {item}
              </a>
            ))}
            <a
              href="#quote"
              className="inline-block bg-primary px-[20px] py-[14px] text-center font-heading text-[13px] font-semibold tracking-[1px] text-white-text transition-colors duration-300 hover:bg-primary-dark"
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateX(0)" : "translateX(-12px)",
                transition: `opacity 300ms var(--ease-out-expo) ${menuOpen ? 340 : 0}ms, transform 300ms var(--ease-out-expo) ${menuOpen ? 340 : 0}ms, background-color 300ms`,
              }}
            >
              GET A QUOTE
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
