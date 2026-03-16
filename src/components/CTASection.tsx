"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function CTASection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  return (
    <section className="flex min-h-[400px] w-full items-center justify-center bg-gradient-to-b from-primary to-primary-dark py-[56px] md:min-h-[500px] md:py-[80px]">
      <div
        ref={ref}
        className="flex w-full max-w-[1440px] flex-col items-center justify-center gap-[24px] px-6 md:gap-[32px] md:px-[120px]"
      >
        <span
          className="font-heading text-[10px] font-semibold tracking-[2px] text-white-text md:text-[11px]"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 600ms var(--ease-out-expo), transform 600ms var(--ease-out-expo)",
          }}
        >
          READY TO TRANSFORM YOUR SPACE?
        </span>

        <h2
          className="text-center font-heading text-[28px] font-bold text-white sm:text-[36px] md:text-[44px] lg:text-[52px]"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 600ms var(--ease-out-expo) 100ms, transform 600ms var(--ease-out-expo) 100ms",
          }}
        >
          Get Your Free Estimate Today
        </h2>

        <p
          className="max-w-[600px] text-center font-body text-[15px] font-normal leading-[1.7] text-[#F5F3EFCC] md:text-[17px]"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 600ms var(--ease-out-expo) 200ms, transform 600ms var(--ease-out-expo) 200ms",
          }}
        >
          Schedule a complimentary consultation and discover why hundreds of
          homeowners and businesses trust Fresh Start Painting Co.
        </p>

        <div
          className="flex w-full flex-col items-center gap-[12px] sm:w-auto sm:flex-row sm:gap-[16px]"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 600ms var(--ease-out-expo) 300ms, transform 600ms var(--ease-out-expo) 300ms",
          }}
        >
          <a
            href="#quote"
            className="w-full bg-dark-bg px-[32px] py-[16px] text-center font-heading text-[13px] font-semibold tracking-[1px] text-white-text transition-all duration-300 ease-[var(--ease-out-quart)] hover:bg-[#333333] hover:shadow-[0_4px_20px_rgba(0,0,0,0.3)] sm:w-auto sm:px-[40px] sm:py-[18px]"
          >
            SCHEDULE ESTIMATE
          </a>
          <a
            href="tel:5551234567"
            className="w-full border border-white-text bg-transparent px-[32px] py-[16px] text-center font-heading text-[13px] font-semibold tracking-[1px] text-white-text transition-all duration-300 ease-[var(--ease-out-quart)] hover:bg-white/10 sm:w-auto sm:px-[40px] sm:py-[18px]"
          >
            CALL (555) 123-4567
          </a>
        </div>
      </div>
    </section>
  );
}
