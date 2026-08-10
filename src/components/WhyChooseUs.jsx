import {
  ArrowUpRight,
  Clock3,
  Headphones,
  ShieldCheck,
  Truck,
} from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      number: "01",
      icon: ShieldCheck,
      title: "Safety First",
      description: "Responsible handling from pickup to destination.",
    },
    {
      number: "02",
      icon: Clock3,
      title: "Timely Delivery",
      description: "Planned routes focused on reliable delivery timelines.",
    },
    {
      number: "03",
      icon: Truck,
      title: "Reliable Fleet",
      description: "Flexible fleet support for different cargo requirements.",
    },
    {
      number: "04",
      icon: Headphones,
      title: "Responsive Support",
      description: "Quick communication whenever transportation support is needed.",
    },
  ];

  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-[#F8F7F4] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F97316]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F97316]">
                Why Ganesh Roadlines
              </span>
            </div>

            <h2 className="max-w-[700px] text-[38px] font-semibold leading-[0.98] tracking-[-0.055em] text-[#171717] sm:text-[48px] lg:text-[60px]">
              Built around
              <br />
              <span className="text-[#F97316]">
                trust & reliability.
              </span>
            </h2>
          </div>

          <p className="max-w-[350px] text-[12px] leading-5 text-[#777] lg:pb-1">
            Reliable transportation built around safety, timing,
            communication, and responsible cargo handling.
          </p>

        </div>


        {/* MAIN CARD */}
        <div className="mt-10 grid overflow-hidden rounded-[28px] bg-[#171717] lg:grid-cols-[0.7fr_1.3fr]">

          {/* LEFT */}
          <div className="relative overflow-hidden p-7 sm:p-9">

            <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full border border-white/[0.06]" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-[#F97316]/10 blur-[60px]" />

            <div className="relative z-10">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F97316] text-white">
                <ShieldCheck size={19} />
              </div>

              <p className="mt-8 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F97316]">
                Our Promise
              </p>

              <h3 className="mt-3 max-w-[360px] text-[28px] font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:text-[34px]">
                Your cargo.
                <br />
                <span className="text-[#F97316]">
                  Our responsibility.
                </span>
              </h3>

              <p className="mt-4 max-w-[350px] text-[11px] leading-5 text-white/40">
                We focus on making every movement simple, dependable,
                and transparent.
              </p>

              <div className="mt-7 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />

                <span className="text-[9px] uppercase tracking-[0.16em] text-white/35">
                  Ganesh Roadlines
                </span>
              </div>

            </div>
          </div>


          {/* RIGHT — REASONS */}
          <div className="border-t border-white/10 lg:border-l lg:border-t-0">

            {reasons.map((reason, index) => {
              const Icon = reason.icon;

              return (
                <div
                  key={reason.number}
                  className={`group grid grid-cols-[35px_42px_1fr_auto] items-center gap-3 px-5 py-5 sm:px-7 ${
                    index !== reasons.length - 1
                      ? "border-b border-white/10"
                      : ""
                  }`}
                >

                  {/* NUMBER */}
                  <span className="text-[9px] font-semibold tracking-[0.15em] text-white/20 group-hover:text-[#F97316]">
                    {reason.number}
                  </span>

                  {/* ICON */}
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06] text-[#F97316] transition-all duration-300 group-hover:bg-[#F97316] group-hover:text-white">
                    <Icon size={16} />
                  </div>

                  {/* CONTENT */}
                  <div className="min-w-0">

                    <h3 className="text-[14px] font-semibold text-white/90">
                      {reason.title}
                    </h3>

                    <p className="mt-1 max-w-[430px] text-[10px] leading-4 text-white/35">
                      {reason.description}
                    </p>

                  </div>

                  {/* ARROW */}
                  <ArrowUpRight
                    size={14}
                    className="text-white/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F97316]"
                  />

                </div>
              );
            })}

          </div>

        </div>


     

    

      </div>
    </section>
  );
};

export default WhyChooseUs;