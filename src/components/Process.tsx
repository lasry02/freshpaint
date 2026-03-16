const steps = [
  {
    number: "01",
    title: "Free Consultation",
    description:
      "We visit your space, discuss your vision, and provide a detailed, no-obligation estimate.",
  },
  {
    number: "02",
    title: "Prep & Protect",
    description:
      "Thorough surface preparation, masking, and protection of your furnishings and floors.",
  },
  {
    number: "03",
    title: "Expert Application",
    description:
      "Our skilled painters apply premium paints with precision, ensuring clean lines and even coverage.",
  },
  {
    number: "04",
    title: "Final Walkthrough",
    description:
      "We clean up completely and walk through every detail together. You only pay when you're thrilled.",
  },
];

export default function Process() {
  return (
    <section className="w-full bg-cream-bg">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[36px] px-6 py-[56px] md:gap-[56px] md:px-[56px] md:py-[80px]">
        {/* Header */}
        <div className="flex flex-col items-center gap-[12px]">
          <span className="font-heading text-[11px] font-semibold tracking-[2px] text-primary">
            HOW IT WORKS
          </span>
          <h2 className="text-center font-heading text-[32px] font-bold text-dark-bg sm:text-[40px] md:text-[48px]">
            Our Process
          </h2>
          <p className="text-center font-body text-[15px] font-normal text-dark-gray md:text-[16px]">
            A seamless experience from first call to final walkthrough.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 sm:gap-[24px] lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col gap-[16px] bg-card-bg p-[24px] sm:gap-[20px] sm:p-[32px]"
            >
              <span className="font-heading text-[36px] font-bold text-primary sm:text-[48px]">
                {step.number}
              </span>
              <h3 className="font-heading text-[18px] font-bold text-dark-bg sm:text-[20px]">
                {step.title}
              </h3>
              <p className="font-body text-[14px] font-normal leading-[1.6] text-dark-gray">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
