import Image from "next/image";

export default function Hero() {
  return (
    <section className="flex min-h-[500px] w-full flex-col bg-dark-bg md:h-[700px] md:flex-row">
      {/* Left - Text */}
      <div className="flex w-full flex-col justify-center gap-[24px] px-6 py-[48px] md:w-1/2 md:gap-[32px] md:px-[56px] md:py-[80px] lg:pl-[max(56px,calc((100vw-1440px)/2+56px))]">
        <span className="hero-animate hero-animate-delay-1 inline-block w-fit bg-dark-card px-[14px] py-[6px] font-heading text-[9px] font-semibold tracking-[2px] text-primary md:text-[10px]">
          LUXURY RESIDENTIAL &amp; COMMERCIAL PAINTERS
        </span>

        <h1 className="hero-animate hero-animate-delay-2 font-heading text-[40px] font-bold leading-[1.05] text-white-text sm:text-[52px] md:text-[64px] lg:text-[72px]">
          Your Space
          <br />
          Deserves A
          <br />
          Fresh Start.
        </h1>

        <p className="hero-animate hero-animate-delay-3 font-body text-[15px] font-normal leading-[1.7] text-gray-text md:text-[17px]">
          Premium painting services that transform homes and
          <br className="hidden lg:inline" />
          businesses with meticulous craftsmanship and an
          <br className="hidden lg:inline" />
          unwavering attention to detail.
        </p>

        <div className="hero-animate hero-animate-delay-4 flex flex-col gap-[12px] sm:flex-row sm:items-center sm:gap-[16px]">
          <a
            href="#quote"
            className="bg-primary px-[24px] py-[14px] text-center font-heading text-[12px] font-semibold tracking-[1px] text-white-text transition-all duration-300 ease-[var(--ease-out-quart)] hover:bg-primary-dark hover:shadow-[0_4px_20px_rgba(192,90,60,0.3)] sm:px-[32px] sm:py-[16px]"
          >
            SCHEDULE ESTIMATE
          </a>
          <a
            href="#portfolio"
            className="border border-[#555555] bg-transparent px-[24px] py-[14px] text-center font-heading text-[12px] font-semibold tracking-[1px] text-white-text transition-all duration-300 ease-[var(--ease-out-quart)] hover:border-[#888888] hover:bg-white/10 sm:px-[32px] sm:py-[16px]"
          >
            VIEW PORTFOLIO
          </a>
        </div>
      </div>

      {/* Right - Image */}
      <div className="hero-image-animate relative h-[300px] w-full overflow-hidden sm:h-[400px] md:h-auto md:w-1/2">
        <Image
          src="https://images.unsplash.com/photo-1616137148650-4aa14651e02b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MTk2NDJ8&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Modern interior with fresh paint"
          fill
          className="object-cover"
          priority
        />
      </div>
    </section>
  );
}
