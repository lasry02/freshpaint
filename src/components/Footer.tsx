export default function Footer() {
  return (
    <footer className="w-full bg-dark-bg">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[32px] px-6 py-[40px] md:gap-[48px] md:p-[56px]">
        {/* Top Row */}
        <div className="grid grid-cols-2 gap-[32px] sm:grid-cols-2 md:flex md:justify-between">
          {/* Brand — full width on mobile */}
          <div className="col-span-2 flex flex-col gap-[16px] sm:col-span-2 md:w-[320px]">
            <div className="flex items-center gap-[12px]">
              <div className="h-[24px] w-[24px] rounded-sm bg-primary" />
              <span className="font-heading text-[14px] font-bold tracking-[2px] text-white-text">
                FRESH START PAINT CO.
              </span>
            </div>
            <p className="font-body text-[13px] font-normal leading-[1.7] text-gray-text">
              Luxury residential and commercial painting
              <br className="hidden sm:inline" />
              services. Transforming spaces with precision
              <br className="hidden sm:inline" />
              and care since 2009.
            </p>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-[12px] md:gap-[16px]">
            <span className="font-heading text-[11px] font-semibold tracking-[1px] text-white-text">
              SERVICES
            </span>
            <a
              href="#"
              className="font-body text-[13px] font-normal text-gray-text transition-colors hover:text-white-text"
            >
              Interior Painting
            </a>
            <a
              href="#"
              className="font-body text-[13px] font-normal text-gray-text transition-colors hover:text-white-text"
            >
              Exterior Painting
            </a>
            <a
              href="#"
              className="font-body text-[13px] font-normal text-gray-text transition-colors hover:text-white-text"
            >
              Commercial
            </a>
            <a
              href="#"
              className="font-body text-[13px] font-normal text-gray-text transition-colors hover:text-white-text"
            >
              Color Consultation
            </a>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-[12px] md:gap-[16px]">
            <span className="font-heading text-[11px] font-semibold tracking-[1px] text-white-text">
              COMPANY
            </span>
            <a
              href="#"
              className="font-body text-[13px] font-normal text-gray-text transition-colors hover:text-white-text"
            >
              About Us
            </a>
            <a
              href="#"
              className="font-body text-[13px] font-normal text-gray-text transition-colors hover:text-white-text"
            >
              Portfolio
            </a>
            <a
              href="#"
              className="font-body text-[13px] font-normal text-gray-text transition-colors hover:text-white-text"
            >
              Careers
            </a>
            <a
              href="#"
              className="font-body text-[13px] font-normal text-gray-text transition-colors hover:text-white-text"
            >
              Contact
            </a>
          </div>

          {/* Contact — full width on mobile */}
          <div className="col-span-2 flex flex-col gap-[12px] sm:col-span-1 md:gap-[16px]">
            <span className="font-heading text-[11px] font-semibold tracking-[1px] text-white-text">
              CONTACT
            </span>
            <span className="font-body text-[13px] font-normal text-gray-text">
              (555) 123-4567
            </span>
            <span className="font-body text-[13px] font-normal text-gray-text">
              hello@freshstartpaintco.com
            </span>
            <span className="font-body text-[13px] font-normal text-gray-text">
              123 Main Street
            </span>
            <a
              href="#"
              className="font-body text-[13px] font-normal text-primary transition-colors hover:text-primary-dark"
            >
              @freshstartpaintingco
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-divider" />

        {/* Bottom Row */}
        <div className="flex flex-col items-center justify-between gap-[12px] md:flex-row">
          <span className="font-body text-[12px] font-normal text-[#666666]">
            &copy; 2026 Fresh Start Painting Co. All rights reserved.
          </span>
          <div className="flex gap-[24px]">
            <a
              href="#"
              className="font-body text-[12px] font-normal text-[#666666] transition-colors hover:text-gray-text"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="font-body text-[12px] font-normal text-[#666666] transition-colors hover:text-gray-text"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
