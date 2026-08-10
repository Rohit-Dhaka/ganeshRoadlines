import {
  ArrowUpRight,
  CheckCircle2,  
  Route,
  Truck,
} from "lucide-react";

const CompanyStats = () => {
  const stats = [
    {
      value: "800+",
      label: "Employees in Team",
      description: "Experienced professionals",
    },
    {
      value: "530+",
      label: "Company Vehicles",
      description: "Dedicated transportation fleet",
    },
    {
      value: "30+",
      label: "Branches in India",
      description: "Growing nationwide network",
    },
    {
      value: "28+",
      label: "Years Experience",
      description: "Industry experience",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">

        {/* MAIN DARK CARD */}
        <div className="relative overflow-hidden rounded-[32px] bg-[#171717]">

          {/* Decorative Circles */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-white/[0.06]" />

          <div className="pointer-events-none absolute -right-16 -top-16 h-[290px] w-[290px] rounded-full border border-white/[0.06]" />

          <div className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-[#F97316]/[0.06] blur-[80px]" />

          {/* TOP CONTENT */}
          <div className="relative z-10 grid gap-10 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:p-14">

            {/* LEFT */}
            <div>

              {/* Eyebrow */}
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F97316]">
                  Our Numbers
                </span>
              </div>

              {/* Heading */}
              <h2 className="mt-5 max-w-[520px] text-[38px] font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-[48px] lg:text-[58px]">
                28 years of
                <br />

                <span className="text-[#F97316]">
                  moving forward.
                </span>
              </h2>

              {/* Description */}
              <p className="mt-6 max-w-[450px] text-sm leading-6 text-white/45">
                With an experienced team, a large fleet, and a growing
                network of branches, Ganesh Roadlines continues to build
                reliable transportation solutions for businesses across India.
              </p>

              {/* Mini Network */}
              <div className="mt-8 flex max-w-[400px] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F97316]/10 text-[#F97316]">
                  <Route size={18} />
                </div>

                <div className="min-w-0 flex-1">

                  <div className="flex items-center justify-between">
                    <span className="text-[9px] uppercase tracking-[0.16em] text-white/30">
                      Network
                    </span>

                    <span className="text-[9px] font-medium text-[#F97316]">
                      30+ Branches
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-2">

                    <span className="text-xs font-medium text-white/80">
                      Local
                    </span>

                    <div className="relative h-px flex-1 bg-white/10">

                      <span className="absolute left-[25%] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#F97316]" />

                      <span className="absolute left-[50%] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#F97316]" />

                      <span className="absolute left-[75%] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#F97316]" />

                    </div>

                    <span className="text-xs font-medium text-white/80">
                      India
                    </span>

                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT — STATS */}
            <div className="grid grid-cols-2 overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.03]">

              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`group p-6 transition-colors duration-300 hover:bg-white/[0.04] sm:p-8 ${
                    index < 2 ? "border-b border-white/10" : ""
                  } ${
                    index % 2 === 0 ? "border-r border-white/10" : ""
                  }`}
                >

                  {/* Number + Arrow */}
                  <div className="flex items-start justify-between">

                    <span className="text-[10px] font-medium text-white/30">
                      0{index + 1}
                    </span>

                    <ArrowUpRight
                      size={15}
                      className="text-white/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F97316]"
                    />

                  </div>

                  {/* Big Number */}
                  <p className="mt-7 text-[42px] font-semibold tracking-[-0.06em] text-white sm:text-[52px]">
                    {stat.value}
                  </p>

                  {/* Label */}
                  <p className="mt-2 text-sm font-medium text-white/80">
                    {stat.label}
                  </p>

                  {/* Description */}
                  <p className="mt-1 text-[10px] text-white/30">
                    {stat.description}
                  </p>

                </div>
              ))}

            </div>
          </div>

          {/* BOTTOM STRIP */}
          <div className="relative z-10 border-t border-white/10 px-7 py-5 sm:px-10 lg:px-14">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">

                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={15}
                    className="text-[#F97316]"
                  />

                  <span className="text-[11px] text-white/50">
                    800+ Team Members
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={15}
                    className="text-[#F97316]"
                  />

                  <span className="text-[11px] text-white/50">
                    530+ Vehicles
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={15}
                    className="text-[#F97316]"
                  />

                  <span className="text-[11px] text-white/50">
                    30+ Branches
                  </span>
                </div>

              </div>

              <div className="flex items-center gap-3">

                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F97316]/10 text-[#F97316]">
                  <Truck size={14} />
                </div>

                <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/40">
                  28+ Years of Experience
                </span>

              </div>

            </div>
          </div>

        </div>

    

      </div>
    </section>
  );
};

export default CompanyStats;