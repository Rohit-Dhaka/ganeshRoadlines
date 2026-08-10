import {
  ArrowUpRight,
  CheckCircle2,
  Quote,
  Truck,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

import galleryImages from "../data/gallery";

import "swiper/css";

const Clients = () => {
  const trustPoints = [
    "Long-term relationships",
    "Business-focused logistics",
    "Reliable transportation",
  ];

  return (
    <section
      id="clients"
      className="relative overflow-hidden bg-[#171717] py-20 sm:py-24 lg:py-32"
    >
      {/* =========================================================
          BACKGROUND
      ========================================================= */}

      <div className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-[#F97316]/[0.07] blur-[120px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-[380px] w-[380px] rounded-full bg-[#F97316]/[0.04] blur-[100px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.025]" />

      {/* =========================================================
          CONTENT
      ========================================================= */}

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">

        {/* =======================================================
            HEADER
        ======================================================= */}

        <div className="grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">

          {/* LEFT */}

          <div>
            <div className="mb-5 flex items-center gap-2">

              <span className="h-2 w-2 rounded-full bg-[#F97316]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                Our Network
              </span>

            </div>

            <h2 className="max-w-[760px] text-[40px] font-semibold leading-[0.98] tracking-[-0.06em] text-white sm:text-[54px] lg:text-[70px]">
              Trusted by businesses
              <br />

              <span className="text-[#F97316]">
                that keep moving.
              </span>
            </h2>
          </div>

          {/* RIGHT */}

          <div className="max-w-[400px] lg:pb-1">

            <p className="text-sm leading-6 text-white/45">
              From industrial cargo to everyday transportation requirements,
              Ganesh Roadlines helps businesses move goods with dependable
              logistics support.
            </p>

          </div>

        </div>

        {/* =======================================================
            TRUST POINTS
        ======================================================= */}

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">

          {trustPoints.map((point, index) => (
            <div
              key={point}
              className="flex items-center gap-2"
            >

              <CheckCircle2
                size={14}
                className="text-[#F97316]"
              />

              <span className="text-[10px] text-white/45">
                {point}
              </span>

              {index !== trustPoints.length - 1 && (
                <span className="ml-4 hidden h-3 w-px bg-white/10 sm:block" />
              )}

            </div>
          ))}

        </div>

        {/* =======================================================
            IMAGE MARQUEE
        ======================================================= */}

        <div className="relative mt-12 lg:mt-16">

          {/* Top fade */}
          <div className="pointer-events-none absolute -left-1 top-0 z-20 h-full w-16 bg-gradient-to-r from-[#171717] to-transparent" />

          {/* Right fade */}
          <div className="pointer-events-none absolute -right-1 top-0 z-20 h-full w-16 bg-gradient-to-l from-[#171717] to-transparent" />

          <Swiper
            modules={[Autoplay, FreeMode]}
            spaceBetween={14}
            slidesPerView={1.25}
            loop={true}
            speed={6000}
            freeMode={{
              enabled: true,
              momentum: false,
            }}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              480: {
                slidesPerView: 1.6,
                spaceBetween: 14,
              },

              640: {
                slidesPerView: 2.2,
                spaceBetween: 16,
              },

              768: {
                slidesPerView: 2.8,
                spaceBetween: 16,
              },

              1024: {
                slidesPerView: 3.5,
                spaceBetween: 18,
              },

              1280: {
                slidesPerView: 4.5,
                spaceBetween: 20,
              },
            }}
            className="ganesh-gallery-swiper"
          >

            {galleryImages.map((image, index) => (
              <SwiperSlide key={image.id || index}>

                <div className="group relative aspect-[1.45/1] ]">

                  {/* IMAGE */}

                  <img
                    src={image.src}
                    alt={
                      image.title ||
                      `Ganesh Roadlines transportation ${index + 1}`
                    }
                    loading="lazy"
                    decoding="async"
                    className="absolute     transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                 
                 

                </div>

              </SwiperSlide>
            ))}

          </Swiper>

        </div>

        {/* =======================================================
            BOTTOM CONTENT
        ======================================================= */}

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">

          {/* =====================================================
              QUOTE CARD
          ===================================================== */}

          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-7 sm:p-9">

            {/* Decorative */}

            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full border border-white/[0.04]" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-[#F97316]/[0.05] blur-3xl" />

            <div className="relative z-10">

              <div className="flex items-center justify-between">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F97316]/10 text-[#F97316]">
                  <Quote size={19} />
                </div>

                <Truck
                  size={20}
                  className="text-white/10"
                />

              </div>

              <p className="mt-7 max-w-[800px] text-[20px] font-medium leading-8 tracking-[-0.025em] text-white sm:text-[25px] sm:leading-9">
                Reliable transportation is not just about reaching the
                destination. It is about making sure your business can keep
                moving without unnecessary interruptions.
              </p>

              <div className="mt-7 flex items-center gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F97316] text-[9px] font-bold text-white">
                  GR
                </div>

                <div>

                  <p className="text-xs font-semibold text-white">
                    Ganesh Roadlines
                  </p>

                  <p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-white/30">
                    Transportation Partner
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* =====================================================
              CTA CARD
          ===================================================== */}

          <div className="group relative overflow-hidden rounded-[28px] bg-[#F97316] p-7 sm:p-9">

            {/* Decorative circles */}

            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full border border-white/15 transition-transform duration-700 group-hover:scale-110" />

            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full border border-white/10" />

            <div className="relative z-10 flex h-full flex-col justify-between">

              <div className="flex items-center justify-between">

                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/60">
                  Partner With Us
                </span>

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#F97316] transition-transform duration-300 group-hover:rotate-12">
                  <ArrowUpRight size={15} />
                </div>

              </div>

              <div className="mt-12 lg:mt-0">

                <h3 className="max-w-[300px] text-[27px] font-semibold leading-[1.05] tracking-[-0.045em] text-white sm:text-[30px]">
                  Ready to move your next shipment?
                </h3>

                <p className="mt-3 max-w-[300px] text-[11px] leading-5 text-white/65">
                  Tell us what you need to move and our team will help plan
                  the right transportation solution.
                </p>

                <a
                  href="#contact"
                  className="group/button mt-6 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3.5 text-[11px] font-semibold text-[#171717] transition-all duration-300 hover:bg-[#171717] hover:text-white"
                >
                  Get a Transport Quote

                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
                  />
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* =========================================================
          SWIPER SMOOTH MOVEMENT
      ========================================================= */}

      <style>{`
        .ganesh-gallery-swiper .swiper-wrapper {
          transition-timing-function: linear !important;
        }

        .ganesh-gallery-swiper .swiper-slide {
          height: auto;
        }
      `}</style>

    </section>
  );
};

export default Clients;