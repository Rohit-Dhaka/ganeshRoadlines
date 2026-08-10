import {
  ArrowUpRight,
  Check,
  Clock3,
  ShieldCheck,
  Truck,
} from "lucide-react";
import GImg from '../assets/G.png'

const About = () => {
  const highlights = [
    {
      icon: ShieldCheck,
      title: "Safe & Secure",
      text: "Carefully handled shipments with a strong focus on cargo safety.",
    },
    {
      icon: Clock3,
      title: "On-Time Delivery",
      text: "Reliable transportation planned around your delivery timelines.",
    },
    {
      icon: Truck,
      title: "Reliable Fleet",
      text: "Well-maintained vehicles ready for different transportation needs.",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col gap-5 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">

          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F97316]" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F97316]">
                About Ganesh Roadlines
              </span>
            </div>

            <h2 className="max-w-[700px] text-[38px] font-semibold leading-[1.03] tracking-[-0.05em] text-[#171717] sm:text-[50px] lg:text-[64px]">
              Built to move your
              <span className="text-[#F97316]"> business forward.</span>
            </h2>
          </div>

          <p className="max-w-[390px] text-sm leading-6 text-[#707070] lg:pb-2">
            More than transportation. We help businesses move goods with
            confidence, consistency, and dependable logistics support.
          </p>
        </div>

        {/* Main About Grid */}
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Experience Card */}
          <div className="relative min-h-[470px] overflow-hidden rounded-[30px] bg-[#171717] p-7 sm:p-9 lg:min-h-[590px] lg:p-10">

            {/* Decorative Circle */}
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/10" />

            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />

            {/* Top */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
                Our Journey
              </span>

              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#F97316]">
                <Truck size={17} />
              </div>
            </div>

            {/* Big Number */}
            <div className="relative z-10 mt-20">
              <div className="flex items-start">
                <span className="text-[120px] font-semibold leading-none tracking-[-0.08em] text-white sm:text-[150px]">
                  28    
                </span>

                <span className="mt-3 text-4xl font-medium text-[#F97316]">
                  +
                </span>
              </div>

              <p className="mt-3 text-xl font-medium tracking-[-0.03em] text-white">
                Years of moving forward.
              </p>

              <p className="mt-4 max-w-[320px] text-sm leading-6 text-white/50">
                Experience that helps us understand the road, the cargo, and
                the importance of every delivery.
              </p>
            </div>

            {/* Bottom Route */}
            <div className="absolute bottom-7 left-7 right-7 border-t border-white/10 pt-5 sm:bottom-9 sm:left-9 sm:right-9 sm:pt-6 lg:bottom-10 lg:left-10 lg:right-10">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-[9px] uppercase tracking-[0.18em] text-white/35">
                    Coverage
                  </p>

                  <p className="mt-1 text-sm font-medium text-white">
                    Across India
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-[#F97316]" />

                  <div className="h-px w-14 bg-white/20 sm:w-20" />

                  <div className="h-2 w-2 rounded-full bg-white/60" />
                </div>

              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="grid gap-5">

            {/* Story + Image */}
            <div className="grid overflow-hidden rounded-[30px] border border-black/5 bg-[#F8F7F4] md:grid-cols-[1fr_0.9fr]">

              {/* Story */}
              <div className="p-7 sm:p-9 lg:p-10">

                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#999]">
                  Who We Are
                </span>

                <h3 className="mt-4 max-w-[450px] text-[28px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#171717] sm:text-[34px]">
                  A transportation partner you can count on.
                </h3>

                <p className="mt-5 text-sm leading-6 text-[#666]">
                  Ganesh Roadlines is focused on providing dependable road
                  transportation solutions for businesses that need their
                  goods to reach the right destination safely and on time.
                </p>

                <p className="mt-4 text-sm leading-6 text-[#666]">
                  From individual consignments to regular commercial
                  transportation, our approach is simple — understand the
                  requirement, plan the movement, and deliver responsibly.
                </p>

                <a
                  href="#contact"
                  className="group mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-[#171717]"
                >
                  Talk to our team

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F97316] text-white transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowUpRight size={15} />
                  </span>
                </a>
              </div>

              {/* Image */}
              <div className="relative min-h-[300px] overflow-hidden md:min-h-full">

                <img
                //   src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d8?auto=format&fit=crop&w=1000&q=85"
                  src={GImg}
                  alt="Commercial transportation truck"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                {/* Image Badge */}
                <div className="absolute bottom-5 left-5 rounded-xl bg-white/90 px-4 py-3 backdrop-blur-md">
                  <p className="text-[9px] uppercase tracking-[0.15em] text-[#888]">
                    Road Transportation
                  </p>

                  <p className="mt-1 text-sm font-semibold text-[#171717]">
                    Built for the journey
                  </p>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="grid gap-3 sm:grid-cols-3">

              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group rounded-[24px] border border-black/5 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_15px_40px_rgba(0,0,0,0.06)]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#F97316] transition-colors duration-300 group-hover:bg-[#F97316] group-hover:text-white">
                        <Icon size={18} />
                      </div>

                      <Check
                        size={15}
                        className="text-[#F97316]"
                      />
                    </div>

                    <h4 className="mt-5 text-sm font-semibold text-[#222]">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-[11px] leading-5 text-[#777]">
                      {item.text}
                    </p>
                  </div>
                );
              })}

            </div>
          </div>
        </div>

     

      </div>
    </section>
  );
};

export default About;