"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  {
    quote:
      '"Fresh Start transformed our entire home. The attention to detail was extraordinary — every trim line was perfect, every surface flawless. We couldn\'t be happier."',
    name: "Sarah & James Mitchell",
    role: "Homeowners, Westchester",
  },
  {
    quote:
      '"We hired Fresh Start for our entire office renovation. Professional, on schedule, and the finish quality speaks for itself. Our clients always comment on the space."',
    name: "David Park",
    role: "Managing Director, Park & Associates",
  },
  {
    quote:
      '"The team went above and beyond. They helped us choose the perfect palette for our Victorian restoration. The results are museum-quality — we\'re in awe."',
    name: "Margaret O'Brien",
    role: "Historic Home Restoration, Greenwich",
  },
];

export default function Testimonials() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ rootMargin: "0px 0px -40px 0px" });

  return (
    <section className="w-full bg-dark-bg">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[36px] px-6 py-[56px] md:gap-[56px] md:px-[56px] md:py-[80px]">
        {/* Header */}
        <div
          ref={headerRef}
          className="flex flex-col items-center gap-[12px]"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 600ms var(--ease-out-expo), transform 600ms var(--ease-out-expo)",
          }}
        >
          <span className="font-heading text-[11px] font-semibold tracking-[2px] text-primary">
            TESTIMONIALS
          </span>
          <h2 className="text-center font-heading text-[32px] font-bold text-white-text sm:text-[40px] md:text-[48px]">
            What Our Clients Say
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 sm:gap-[24px] md:grid-cols-3"
        >
          {testimonials.map((testimonial, i) => (
            <div
              key={testimonial.name}
              className="flex flex-col gap-[20px] bg-dark-card p-[24px] sm:gap-[24px] sm:p-[32px]"
              style={{
                opacity: gridVisible ? 1 : 0,
                transform: gridVisible ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 500ms var(--ease-out-expo) ${i * 120}ms, transform 500ms var(--ease-out-expo) ${i * 120}ms`,
              }}
            >
              <p className="font-body text-[14px] font-normal leading-[1.7] text-light-text sm:text-[15px]">
                {testimonial.quote}
              </p>
              <div className="h-[2px] w-[40px] bg-primary" />
              <div className="flex flex-col gap-[4px]">
                <span className="font-heading text-[14px] font-semibold text-white-text">
                  {testimonial.name}
                </span>
                <span className="font-body text-[12px] font-normal text-gray-text">
                  {testimonial.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
