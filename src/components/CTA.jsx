import {
  ArrowUpRight,
  Check,
  MapPin,
  Phone,
  Route,
  Truck,
} from "lucide-react";

const CTA = () => {
  const benefits = [
    "Fast response",
    "Flexible transportation",
    "Pan India movement",
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">

        <div className="relative overflow-hidden rounded-[34px] bg-[#F97316]">

          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-white/15" />

          <div className="pointer-events-none absolute -right-12 -top-12 h-[260px] w-[260px] rounded-full border border-white/15" />

          <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-black/[0.05] blur-[80px]" />

          {/* Route decoration */}
          <div className="pointer-events-none absolute right-[18%] top-[30%] hidden opacity-20 lg:block">
            <div className="flex items-center gap-3">

              <span className="h-3 w-3 rounded-full border-2 border-white" />

              <div className="h-px w-28 border-t border-dashed border-white" />

              <span className="h-2 w-2 rounded-full bg-white" />

              <div className="h-px w-20 border-t border-dashed border-white" />

              <span className="h-3 w-3 rounded-full border-2 border-white" />

            </div>
          </div>

          <div className="relative z-10 grid gap-12 p-7 sm:p-10 lg:grid-cols-[1fr_0.7fr] lg:p-14 xl:p-16">

            {/* LEFT */}
            <div>

              {/* Eyebrow */}
              <div className="flex items-center gap-2">

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white">
                  <Truck size={15} />
                </span>

                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
                  Start Your Journey
                </span>

              </div>

              {/* Heading */}
              <h2 className="mt-7 max-w-[760px] text-[42px] font-semibold leading-[0.98] tracking-[-0.06em] text-white sm:text-[56px] lg:text-[72px] xl:text-[82px]">
                Ready to move
                <br />
                your business
                <br />
                <span className="text-[#171717]">
                  forward?
                </span>
              </h2>

              {/* Description */}
              <p className="mt-7 max-w-[570px] text-sm leading-6 text-white/70 sm:text-[15px]">
                Tell us what you need to move, where it needs to go, and when
                you need it there. Our team will help you find the right
                transportation solution.
              </p>

              {/* Benefits */}
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">

                {benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-2"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#F97316]">
                      <Check size={11} />
                    </span>

                    <span className="text-[11px] font-medium text-white/80">
                      {benefit}
                    </span>
                  </div>
                ))}

              </div>

              {/* Buttons */}
              <div className="mt-9 flex flex-wrap gap-3">

                <a
                  href="tel:+919876543210"
                  className="group flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-[12px] font-semibold text-[#171717] transition-all duration-300 hover:-translate-y-1 hover:bg-[#171717] hover:text-white"
                >
                  <Phone size={15} />

                  Call Us

                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

                <a
                  href="mailto:info@ganeshroadlines.com"
                  className="group flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-[12px] font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-[#171717]"
                >
                  Request a Quote

                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

              </div>

            </div>

            {/* RIGHT — JOURNEY CARD */}
            <div className="flex items-end lg:justify-end">

              <div className="w-full max-w-[420px] rounded-[28px] border border-white/15 bg-black/[0.08] p-6 backdrop-blur-sm sm:p-7">

                {/* Card Header */}
                <div className="flex items-center justify-between">

                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50">
                    Your Shipment
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#F97316]">
                    <Route size={15} />
                  </div>

                </div>

                {/* Route */}
                <div className="mt-8">

                  <div className="relative">

                    {/* Line */}
                    <div className="absolute left-[9px] top-5 h-[82px] border-l border-dashed border-white/30" />

                    {/* Pickup */}
                    <div className="relative flex gap-4">

                      <div className="relative z-10 mt-1 h-[19px] w-[19px] rounded-full border-[5px] border-white/30 bg-[#F97316]" />

                      <div>
                        <p className="text-[9px] uppercase tracking-[0.15em] text-white/40">
                          Pickup
                        </p>

                        <p className="mt-1 text-sm font-semibold text-white">
                          Your Location
                        </p>

                        <p className="mt-1 text-[10px] text-white/40">
                          We'll collect your shipment
                        </p>
                      </div>

                    </div>

                    {/* Destination */}
                    <div className="relative mt-10 flex gap-4">

                      <div className="relative z-10 mt-1 flex h-[19px] w-[19px] items-center justify-center rounded-full bg-white">
                        <MapPin
                          size={10}
                          className="text-[#F97316]"
                        />
                      </div>

                      <div>
                        <p className="text-[9px] uppercase tracking-[0.15em] text-white/40">
                          Destination
                        </p>

                        <p className="mt-1 text-sm font-semibold text-white">
                          Your Destination
                        </p>

                        <p className="mt-1 text-[10px] text-white/40">
                          We'll help plan the movement
                        </p>
                      </div>

                    </div>

                  </div>

                </div>

                {/* Divider */}
                <div className="my-7 border-t border-white/10" />

                {/* Bottom */}
                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.15em] text-white/35">
                      Transportation
                    </p>

                    <p className="mt-1 text-sm font-medium text-white">
                      Let's plan your route
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
                    <Truck size={17} />
                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* Bottom strip */}
          <div className="relative z-10 border-t border-white/15 px-7 py-5 sm:px-10 lg:px-14">

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/50">
                Ganesh Roadlines — Reliable transportation across India
              </p>

              <div className="flex items-center gap-2">

                <span className="h-2 w-2 rounded-full bg-white" />

                <span className="text-[10px] text-white/50">
                  Let's move
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default CTA;