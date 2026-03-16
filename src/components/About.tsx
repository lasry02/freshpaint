import Image from "next/image";

const stats = [
  { value: "500+", label: "PROJECTS COMPLETED" },
  { value: "15+", label: "YEARS EXPERIENCE" },
  { value: "100%", label: "SATISFACTION RATE" },
];

export default function About() {
  return (
    <section id="about" className="w-full bg-dark-bg">
      <div className="mx-auto flex max-w-[1440px] flex-col md:h-[600px] md:flex-row">
        {/* Left - Image */}
        <div className="relative h-[280px] w-full overflow-hidden sm:h-[350px] md:h-full md:w-1/2">
          <Image
            src="https://images.unsplash.com/photo-1762786907524-2bbe38439878?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MTk2ODF8&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Professional painting craftsmanship"
            fill
            className="object-cover"
          />
        </div>

        {/* Right - Content */}
        <div className="flex w-full flex-col justify-center gap-[24px] px-6 py-[48px] md:w-1/2 md:gap-[32px] md:px-[56px] md:py-[64px]">
          <span className="font-heading text-[11px] font-semibold tracking-[2px] text-primary">
            WHY FRESH START
          </span>

          <h2 className="font-heading text-[32px] font-bold leading-[1.1] text-white-text sm:text-[36px] md:text-[44px]">
            Craftsmanship
            <br />
            You Can Trust
          </h2>

          <p className="font-body text-[15px] font-normal leading-[1.7] text-gray-text md:text-[16px]">
            We believe every project deserves the same level of care and
            precision — whether it&apos;s a single accent wall or an entire
            commercial build-out. Our team of experienced painters brings
            decades of combined expertise to every brush stroke.
          </p>

          <div className="flex flex-wrap gap-[24px] sm:gap-[32px] md:gap-[40px]">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-[4px]">
                <span className="font-heading text-[28px] font-bold text-primary sm:text-[32px] md:text-[36px]">
                  {stat.value}
                </span>
                <span className="font-heading text-[9px] font-semibold tracking-[1px] text-gray-text md:text-[10px]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
