import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Truck,
} from "lucide-react";

const Footer = () => {
  const services = [
    "Full Truck Load",
    "Part Load Transport",
    "Warehousing",
    "Cargo Handling",
  ];

  const companyLinks = [
    {
      name: "About Us",
      href: "#about",
    },
    {
      name: "Services",
      href: "#services",
    },
    {
      name: "Why Choose Us",
      href: "#why-us",
    },
    {
      name: "Our Clients",
      href: "#clients",
    },
    {
      name: "Gallery",
      href: "#gallery",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#111111] text-white">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#F97316]/[0.06] blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-orange-500/[0.04] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">

        {/* TOP CTA STRIP */}
        <div className="border-b border-white/10 py-12 lg:py-14">

          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F97316]">
                Ganesh Roadlines
              </p>

              <h2 className="mt-3 max-w-[650px] text-[30px] font-semibold leading-[1.05] tracking-[-0.045em] text-white sm:text-[38px]">
                Reliable roads.
                <span className="text-[#F97316]">
                  {" "}Stronger businesses.
                </span>
              </h2>
            </div>

            <a
              href="#contact"
              className="group flex w-fit items-center gap-3 rounded-xl bg-[#F97316] px-5 py-3.5 text-[12px] font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#EA580C] hover:shadow-[0_15px_35px_rgba(249,115,22,0.2)]"
            >
              Get a Transport Quote

              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15">
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </a>

          </div>
        </div>

        {/* MAIN FOOTER */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.7fr_1fr] lg:py-16">

          {/* BRAND */}
          <div>

            {/* Logo */}
            <a
              href="#home"
              className="group flex w-fit items-center gap-3"
            >

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F97316] text-white transition-transform duration-300 group-hover:rotate-[-5deg]">
                <Truck size={21} strokeWidth={2.2} />
              </div>

              <div className="leading-none">

                <p className="text-[18px] font-bold tracking-[-0.04em] text-white">
                  GANESH
                </p>

                <p className="mt-1 text-[9px] font-semibold tracking-[0.2em] text-[#F97316]">
                  ROADLINES
                </p>

              </div>

            </a>

            <p className="mt-7 max-w-[330px] text-sm leading-6 text-white/40">
              Dependable road transportation solutions designed to help
              businesses move their goods safely, efficiently, and on time.
            </p>

    
         

          </div>

          {/* COMPANY */}
          <div>

            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/30">
              Company
            </p>

            <div className="mt-6 flex flex-col gap-3.5">

              {companyLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group flex w-fit items-center gap-2 text-[12px] text-white/50 transition-colors duration-300 hover:text-white"
                >
                  <span className="h-px w-0 bg-[#F97316] transition-all duration-300 group-hover:w-3" />

                  {link.name}
                </a>
              ))}

            </div>

          </div>

          {/* SERVICES */}
          <div>

            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/30">
              Services
            </p>

            <div className="mt-6 flex flex-col gap-3.5">

              {services.map((service) => (
                <a
                  key={service}
                  href="#services"
                  className="group flex w-fit items-center gap-2 text-[12px] text-white/50 transition-colors duration-300 hover:text-white"
                >
                  <span className="h-px w-0 bg-[#F97316] transition-all duration-300 group-hover:w-3" />

                  {service}
                </a>
              ))}

            </div>

          </div>

          {/* CONTACT */}
          <div>

            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/30">
              Contact
            </p>

            <div className="mt-6 space-y-5">

              {/* Address */}
              <div className="flex gap-3">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-[#F97316]">
                  <MapPin size={14} />
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-[0.14em] text-white/25">
                    Office
                  </p>

                  <p className="mt-1 max-w-[240px] text-[12px] leading-5 text-white/50">
                    Main Road, Industrial Area,
                    <br />
                    Hisar, Haryana, India
                  </p>
                </div>

              </div>

              {/* Phone */}
              <div className="flex gap-3">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-[#F97316]">
                  <Phone size={14} />
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-[0.14em] text-white/25">
                    Phone
                  </p>

                  <a
                    href="tel:+919876543210"
                    className="mt-1 block text-[12px] text-white/50 transition-colors hover:text-[#F97316]"
                  >
                    +91 98765 43210
                  </a>
                </div>

              </div>

              {/* Email */}
              <div className="flex gap-3">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-[#F97316]">
                  <Mail size={14} />
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-[0.14em] text-white/25">
                    Email
                  </p>

                  <a
                    href="mailto:info@ganeshroadlines.com"
                    className="mt-1 block break-all text-[12px] text-white/50 transition-colors hover:text-[#F97316]"
                  >
                    info@ganeshroadlines.com
                  </a>
                </div>

              </div>

            </div>

          </div>

        </div>

    

        {/* BOTTOM BAR */}
        <div className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-[10px] text-white/25">
            © {new Date().getFullYear()} Ganesh Roadlines. All rights reserved.
          </p>

          <div className="flex items-center gap-5">

            <a
              href="#"
              className="text-[10px] text-white/25 transition-colors hover:text-white/60"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-[10px] text-white/25 transition-colors hover:text-white/60"
            >
              Terms & Conditions
            </a>

            <a
              href="#home"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all duration-300 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white"
              aria-label="Back to top"
            >
              <ArrowUpRight
                size={14}
                className="-rotate-45"
              />
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;