import Image from "next/image";

const services = [
  {
    title: "Interior Painting",
    description:
      "Walls, ceilings, trim, and cabinetry — every surface finished with precision and care.",
    image:
      "https://images.unsplash.com/photo-1753943803304-8cf8b01bde9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MTk2NTh8&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Exterior Painting",
    description:
      "Weather-resistant coatings applied with expert preparation for lasting curb appeal.",
    image:
      "https://images.unsplash.com/photo-1564862291551-9f32e9d48fa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MTk2NjF8&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Commercial",
    description:
      "Offices, retail spaces, and commercial properties painted to elevate your brand environment.",
    image:
      "https://images.unsplash.com/photo-1771918050103-57b5de00d960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MTk2Njd8&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Color Consultation",
    description:
      "Expert guidance on palettes, finishes, and trends to bring your vision to life.",
    image:
      "https://images.unsplash.com/photo-1721274503578-80116d19ce9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MTk2NzB8&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export default function Services() {
  return (
    <section id="services" className="w-full bg-cream-bg">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[32px] px-6 py-[56px] md:gap-[48px] md:px-[56px] md:py-[80px]">
        {/* Header */}
        <div className="flex flex-col gap-[12px]">
          <span className="font-heading text-[11px] font-semibold tracking-[2px] text-primary">
            WHAT WE DO
          </span>
          <h2 className="font-heading text-[32px] font-bold text-dark-bg sm:text-[40px] md:text-[48px]">
            Our Services
          </h2>
          <p className="max-w-[600px] font-body text-[15px] font-normal leading-[1.6] text-dark-gray md:text-[16px]">
            From single rooms to entire commercial buildings, we deliver
            flawless results every time.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 sm:gap-[20px] lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="flex flex-col overflow-hidden bg-card-bg"
            >
              <div className="relative h-[180px] w-full sm:h-[200px]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-[12px] p-[20px] sm:p-[24px]">
                <h3 className="font-heading text-[18px] font-bold text-dark-bg sm:text-[20px]">
                  {service.title}
                </h3>
                <p className="font-body text-[14px] font-normal leading-[1.6] text-dark-gray">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
