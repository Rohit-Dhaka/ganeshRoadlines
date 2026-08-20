import {
  ArrowUpRight,
  ArrowDownRight,
  MapPin,
  MoveRight,
  ShieldCheck,
  Truck,
} from "lucide-react";
import HeroImg from '../assets/Track.png'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F7F4] pt-32"
    >
      {/* Background Decorative Elements */}
      <div className="pointer-events-none absolute left-[-120px] top-[180px] h-[300px] w-[300px] rounded-full bg-orange-200/20 blur-[100px]" />

      <div className="pointer-events-none absolute right-[-100px] top-[100px] h-[350px] w-[350px] rounded-full bg-orange-300/20 blur-[120px]" />

      <div className="container pb-16  lg:pb-20">

        {/* Top Content */}
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">

          {/* LEFT CONTENT */}
          <div className="relative z-10">

            {/* Eyebrow */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-3 py-2 shadow-sm">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-primary">
                <Truck size={13} />
              </span>

              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#555]">
                Reliable Road Transportation
              </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-[720px] font-Outfit text-[48px] font-semibold leading-[0.98] tracking-[-0.055em] text-[#171717] sm:text-[62px] lg:text-[76px] xl:text-[84px]">

              Moving Your
              <br />

              <span className="relative inline-block text-primary">
                Business Forward
                <svg
                  className="absolute -bottom-3 left-0 w-full"
                  viewBox="0 0 500 20"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 14C100 5 220 5 496 10"
                    stroke="#F97316"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>

              <br />

              <span className="text-[#171717]">
                Across India.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-8 font-Poppins max-w-[560px] text-[15px] leading-7 text-[#666] sm:text-[16px]">
              Ganesh Roadlines delivers dependable and efficient transportation
              solutions with a focus on safety, timely delivery, and
              exceptional service across India.
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-3">

              <a
                href="#contact"
                className="group flex items-center font-Poppins gap-3 rounded-xl bg-primary px-6 py-3.5 text-[13px] font-semibold text-white shadow-[0_12px_30px_rgba(249,115,22,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EA580C]"
              >
                Get a Transport Quote

                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15">
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </a>

              <a
                href="#services"
                className="group flex font-Poppins items-center gap-2 rounded-xl border border-black/10 bg-white px-6 py-3.5 text-[13px] font-semibold text-[#222] transition-all duration-300 hover:border-orange-200 hover:bg-orange-50"
              >
                Explore Services

                <MoveRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

            </div>

            {/* Trust Indicators */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">

              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-primary">
                  <ShieldCheck size={15} />
                </div>

                <span className="text-xs font-medium text-[#555]">
                  Safe & Secure
                </span>
              </div>

              <div className="h-4 w-px bg-black/10" />

              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-primary">
                  <Truck size={14} />
                </div>

                <span className="text-xs font-medium text-[#555]">
                  Reliable Fleet
                </span>
              </div>

              <div className="h-4 w-px bg-black/10" />

              <span className="text-xs font-medium text-[#555]">
                Pan India Service
              </span>

            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative min-h-[480px] lg:min-h-[620px]">

            {/* Main Image Card */}
            <div className="absolute right-0 top-5 h-[390px] w-[92%] overflow-hidden rounded-[34px] sm:h-[500px] lg:h-[580px] lg:w-[88%]">

              <img
                src={HeroImg}
                alt="Ganesh Roadlines transportation truck"
                className="h-full w-full object-cover"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

              {/* Image Label */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">

                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
                    Ganesh Roadlines
                  </p>

                  <p className="mt-1 text-xl font-medium tracking-[-0.03em] text-white">
                    Connecting India
                  </p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#171717]">
                  <ArrowUpRight size={19} />
                </div>

              </div>
            </div>

            {/* ORANGE ROTATED CARD */}
            <div className="absolute -left-2 top-16 z-20 hidden h-[145px] w-[145px] rotate-[-7deg] rounded-[26px] bg-primary p-5 shadow-[0_20px_40px_rgba(249,115,22,0.25)] sm:block">

              <div className="flex h-full flex-col justify-between">

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white">
                  <MapPin size={17} />
                </div>

                <div>
                  <p className="text-[10px] font-medium uppercase tracking-widest text-white/70">
                    Coverage
                  </p>

                  <p className="mt-1 text-2xl font-semibold tracking-[-0.05em] text-white">
                    Pan India
                  </p>
                </div>

              </div>
            </div>

            {/* FLOATING ROUTE CARD */}
            <div className="absolute bottom-12 left-0 z-20 w-[230px] rounded-2xl border border-black/5 bg-white p-4 shadow-[0_20px_50px_rgba(0,0,0,0.12)] sm:left-[-20px]">

              <div className="mb-4 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#888]">
                  Active Route
                </span>

                <span className="flex items-center gap-1 text-[10px] font-semibold text-green-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  On Route
                </span>
              </div>

              <div className="relative">

                {/* Route Line */}
                <div className="absolute left-[7px] top-4 h-[52px] border-l border-dashed border-orange-300" />

                <div className="flex items-start gap-3">
                  <div className="relative z-10 mt-1 h-3.5 w-3.5 rounded-full border-[3px] border-orange-500 bg-white" />

                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-[#999]">
                      Pickup
                    </p>

                    <p className="mt-0.5 text-sm font-semibold text-[#222]">
                      Hisar
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-3">
                  <div className="relative z-10 mt-1 h-3.5 w-3.5 rounded-full bg-primary" />

                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-[#999]">
                      Destination
                    </p>

                    <p className="mt-0.5 text-sm font-semibold text-[#222]">
                      Mumbai
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* 360 BADGE */}
            <div className="absolute bottom-[-5px] right-[-5px] z-20 flex h-[82px] w-[82px] items-center justify-center rounded-full border-[8px] border-[#F8F7F4] bg-[#171717] sm:right-[-10px]">

              <div className="text-center">
                <ArrowDownRight
                  size={15}
                  className="mx-auto text-primary"
                />

                <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-white">
                  360°
                </p>

                <p className="text-[8px] text-white/50">
                  Logistics
                </p>
              </div>

            </div>

          </div>
        </div>

      

      </div>
    </section>
  );
};

export default Hero;