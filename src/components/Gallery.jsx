import {  
    ArrowUpRight,
  Camera,
  Maximize2,
  MoveUpRight,
} from "lucide-react";

const Gallery = () => {
const gallery = [
  {
    id: "01",
    title: "On The Highway",
    category: "Truck Transportation",
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1800&q=90",
    className: "lg:col-span-2 lg:row-span-2",
  },

{
  id: "02",
  title: "Heavy Duty Fleet",
  category: "Truck Fleet",
  image:
    "https://images.unsplash.com/photo-1485575301924-6891ef935dcd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHJ1Y2slMjBpbiUyMG5pZ2h0fGVufDB8fDB8fHww",
  className: "",
},

{
  id: "03",
  title: "Long Distance",
  category: "Long Haul",
  image:
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=90",
  className: "",
},


  {
    id: "04",
    title: "Moving India",
    category: "Road Logistics",
    image:
      "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=1200&q=90",
    className: "",
  },
];

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#F8F7F4] py-20 sm:py-24 lg:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[400px] w-[400px] rounded-full bg-[#F97316]/[0.06] blur-[120px]" />

      <div className="pointer-events-none absolute -left-40 bottom-20 h-[350px] w-[350px] rounded-full bg-orange-500/[0.04] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">

          <div>
            <div className="mb-5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F97316]" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F97316]">
                Our Gallery
              </span>
            </div>

            <h2 className="max-w-[760px] text-[40px] font-semibold leading-[0.98] tracking-[-0.055em] text-[#171717] sm:text-[52px] lg:text-[68px]">
              Built for the
              <br />
              <span className="text-[#F97316]">
                road ahead.
              </span>
            </h2>
          </div>

          <div className="max-w-[410px] lg:pb-2">

            <p className="text-sm leading-6 text-[#707070]">
              From long-haul transportation to cargo handling, get a closer
              look at the operations that keep Ganesh Roadlines moving.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <Camera
                size={15}
                className="text-[#F97316]"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#555]">
                Ganesh Roadlines in motion
              </span>
            </div>

          </div>
        </div>

        {/* =====================================================
            GALLERY
        ===================================================== */}

   <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:grid-rows-2 lg:auto-rows-[220px] h-[60vh]">

  {gallery.map((item, index) => (
    <div
      key={item.id}
      className={`group relative min-h-[280px] overflow-hidden rounded-[28px] bg-[#171717] sm:min-h-[300px] lg:min-h-0 ${
        index === 0
          ? "lg:col-span-2 lg:row-span-2"
          : index === 1
          ? "lg:col-span-2"
          : "lg:col-span-1"
      }`}
    >

      {/* IMAGE */}
      <img
        src={item.image}
        alt={`${item.title} - Ganesh Roadlines`}
        loading={index === 0 ? "eager" : "lazy"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent transition-opacity duration-500 group-hover:from-black/90" />

      {/* TOP CATEGORY */}
      <div className="absolute left-5 right-5 top-5 z-10 flex items-center justify-between">

        <span className="rounded-full border border-white/20 bg-black/25 px-3 py-2 text-[9px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
          {item.category}
        </span>

        <button
          type="button"
          aria-label={`View ${item.title}`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 hover:bg-[#F97316] hover:border-[#F97316]"
        >
          <Maximize2 size={14} />
        </button>

      </div>

      {/* LARGE NUMBER */}
      <span
        className={`absolute right-5 top-14 z-10 font-bold leading-none tracking-[-0.08em] text-white/[0.08] ${
          index === 0
            ? "text-[110px] sm:text-[140px]"
            : "text-[70px]"
        }`}
      >
        {item.id}
      </span>

      {/* CONTENT */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-5 sm:p-6">

        <div className="flex items-end justify-between gap-4">

          <div>
            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F97316]">
              Ganesh Roadlines
            </p>

            <h3
              className={`font-semibold tracking-[-0.035em] text-white ${
                index === 0
                  ? "text-[26px] sm:text-[34px]"
                  : "text-[18px]"
              }`}
            >
              {item.title}
            </h3>
          </div>

          {/* ARROW */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#171717] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#F97316] group-hover:text-white">
            <ArrowUpRight size={15} />
            
          </div>

        </div>

      </div>

      {/* BORDER */}
      <div className="pointer-events-none absolute inset-0 rounded-[28px] border border-transparent transition-colors duration-500 group-hover:border-[#F97316]/40" />

    </div>
  ))}

</div>

        {/* =====================================================
            FEATURE STRIP
        ===================================================== */}

        <div className="mt-5 grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">

          {/* LEFT */}

          <div className="relative overflow-hidden rounded-[26px] bg-[#171717] p-7 sm:p-9">

            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/[0.06]" />

            <div className="relative z-10 flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F97316] text-white">
                  <TruckIcon />
                </div>

                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F97316]">
                    Always Moving
                  </p>

                  <h3 className="mt-1 text-[19px] font-semibold tracking-[-0.03em] text-white">
                    Every journey starts with a commitment.
                  </h3>
                </div>

              </div>

              <p className="max-w-[360px] text-[11px] leading-5 text-white/40">
                Reliable transportation, coordinated movement and logistics
                support across destinations.
              </p>

            </div>

          </div>

          {/* RIGHT CTA */}

          <a
            href="#contact"
            className="group flex items-center justify-between rounded-[26px] bg-[#F97316] p-7 text-white transition-all duration-300 hover:bg-[#171717] sm:p-9"
          >

            <div>
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/60">
                Work With Us
              </span>

              <p className="mt-2 text-[20px] font-semibold tracking-[-0.03em]">
                Move your cargo.
              </p>

              <p className="mt-1 text-[10px] text-white/60">
                Let's discuss your requirement.
              </p>
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#F97316] transition-transform duration-300 group-hover:rotate-45">
              <MoveUpRight size={17} />
            </div>

          </a>

        </div>

      </div>
    </section>
  );
};

/* Small custom truck icon */
const TruckIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 7h11v10H3z" />
    <path d="M14 10h4l3 3v4h-7z" />
    <circle cx="7" cy="18" r="2" />
    <circle cx="18" cy="18" r="2" />
  </svg>
);

export default Gallery;