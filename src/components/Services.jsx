import {
  ArrowUpRight,
  Boxes,
  Building2,
  CheckCircle2,
  
  Container,
  Factory,
  FileCheck2,
  Forklift,
  MapPin,
  PackageCheck,
  PackageOpen,
  Route,
  ShipWheel,
  Truck,
  Warehouse,
} from "lucide-react";
import TrackImg from '../assets/Track.png'

const Services = () => {
  const services = [
    {
      number: "01",
      icon: Truck,
      title: "Full Truck Load / Part Truck Load",
      description:
        "Flexible truckload solutions for full and part-load consignments, planned around cargo requirements and delivery schedules.",
    },
    {
      number: "02",
      icon: Route,
      title: "Intercity Transportation",
      description:
        "Reliable movement of commercial cargo between cities through planned routes and coordinated transportation.",
    },
    {
      number: "03",
      icon: Truck,
      title: "Specialty Transportation",
      description:
        "Specialized transportation for cargo requiring additional planning, equipment, or handling conditions.",
    },
    {
      number: "04",
      icon: Container,
      title: "Container Movement",
      description:
        "Efficient movement of containers between terminals, warehouses, industrial locations, and destinations.",
    },
    {
      number: "05",
      icon: ShipWheel,
      title: "IMPEX Cargo",
      description:
        "Transportation support for import and export cargo through coordinated logistics operations.",
    },
    {
      number: "06",
      icon: Boxes,
      title: "Project Cargo",
      description:
        "Planned transportation for large, heavy, and complex project cargo requiring route coordination.",
    },
    {
      number: "07",
      icon: MapPin,
      title: "Intercity / Local Cargo Movement",
      description:
        "Flexible local and intercity cargo movement for businesses across multiple destinations.",
    },
    {
      number: "08",
      icon: PackageOpen,
      title: "ODC / OWC Transportation",
      description:
        "Transportation solutions for over-dimensional and over-weight cargo with appropriate planning.",
    },
    {
      number: "09",
      icon: Warehouse,
      title: "Warehousing",
      description:
        "Organized storage and warehousing support to keep goods secure and ready for movement.",
    },
    {
      number: "10",
      icon: Boxes,
      title: "Supply Chain Management",
      description:
        "Integrated logistics support designed to coordinate cargo movement and improve supply chain efficiency.",
    },
    {
      number: "11",
      icon: Factory,
      title: "Intra-factory Transportation",
      description:
        "Material and cargo movement within manufacturing and industrial facilities.",
    },
    {
      number: "12",
      icon: PackageCheck,
      title: "Railway Rack Clearing",
      description:
        "Coordinated clearing and transportation support for railway rack operations.",
    },
    {
      number: "13",
      icon: Forklift,
      title: "Loading & Unloading",
      description:
        "Manual and crane-assisted loading and unloading based on cargo requirements.",
    },
    {
      number: "14",
      icon: FileCheck2,
      title: "Custom Clearance",
      description:
        "Logistics coordination and support for customs clearance associated with cargo movement.",
    },
  ];



  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F8F7F4] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-end">

          <div>

            <div className="mb-5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F97316]" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F97316]">
                What We Move
              </span>
            </div>

            <h2 className="max-w-[800px] text-[42px] font-semibold leading-[0.96] tracking-[-0.06em] text-[#171717] sm:text-[56px] lg:text-[72px]">
              Logistics built
              <br />
              <span className="text-[#F97316]">
                around your cargo.
              </span>
            </h2>

          </div>

          <div className="max-w-[440px] lg:ml-auto lg:pb-1">

            <p className="text-sm leading-6 text-[#707070]">
              From everyday transportation to complex industrial movement,
              Ganesh Roadlines provides dependable logistics support across
              local, intercity, statewide, and national routes.
            </p>

            <a
              href="#contact"
              className="group mt-6 inline-flex items-center gap-3 text-[12px] font-semibold text-[#171717]"
            >
              Talk to our logistics team

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#171717] text-white transition-all duration-300 group-hover:bg-[#F97316]">
                <ArrowUpRight size={14} />
              </span>
            </a>

          </div>

        </div>


        {/* =====================================================
            FEATURED INTRO
        ===================================================== */}

        <div className="mt-14 grid overflow-hidden rounded-[32px] bg-[#171717] lg:grid-cols-[0.85fr_1.15fr]">

          {/* LEFT */}

          <div className="relative flex min-h-[430px] flex-col justify-between overflow-hidden p-7 sm:p-10 lg:p-12">

            <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full border border-white/[0.06]" />

            <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#F97316]/10 blur-[90px]" />

            <div className="relative z-10">

              <div className="flex items-center justify-between">

                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/30">
                  Our Logistics Capability
                </span>

                <span className="text-[10px] font-medium text-[#F97316]">
                  14 SERVICES
                </span>

              </div>


              <div className="mt-16">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F97316] text-white">
                  <Route size={21} />
                </div>

                <h3 className="mt-7 max-w-[500px] text-[34px] font-semibold leading-[1] tracking-[-0.05em] text-white sm:text-[46px]">
                  One network.
                  <br />
                  <span className="text-[#F97316]">
                    Multiple solutions.
                  </span>
                </h3>

                <p className="mt-5 max-w-[470px] text-sm leading-6 text-white/40">
                  Every shipment has different requirements. Our services
                  are designed to give businesses the flexibility to choose
                  the right transportation and logistics solution.
                </p>

              </div>

            </div>


            {/* Bottom information */}

            <div className="relative z-10 mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/10 pt-5">

              <div className="flex items-center gap-2">
                <CheckCircle2
                  size={13}
                  className="text-[#F97316]"
                />

                <span className="text-[10px] text-white/45">
                  Local movement
                </span>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2
                  size={13}
                  className="text-[#F97316]"
                />

                <span className="text-[10px] text-white/45">
                  Intercity routes
                </span>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2
                  size={13}
                  className="text-[#F97316]"
                />

                <span className="text-[10px] text-white/45">
                  Industrial cargo
                </span>
              </div>

            </div>

          </div>


          {/* RIGHT IMAGE */}

          <div className="relative min-h-[380px] overflow-hidden lg:min-h-[520px]">

            <img
            //   src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=85"
              src={TrackImg}
              alt="Ganesh Roadlines logistics transportation"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-black/20 to-transparent" />


            {/* Image label */}

            <div className="absolute bottom-7 left-7">

              <div className="rounded-2xl border border-white/20 bg-black/35 px-5 py-4 backdrop-blur-md">

                <p className="text-[8px] uppercase tracking-[0.18em] text-white/40">
                  Transportation Network
                </p>

                <div className="mt-1.5 flex items-center gap-2">

                  <span className="h-2 w-2 rounded-full bg-[#F97316]" />

                  <span className="text-sm font-medium text-white">
                    Moving business forward
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* =====================================================
            SERVICES LIST
        ===================================================== */}

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.35fr_1fr]">

          {/* SIDE TITLE */}

          <div className="lg:sticky lg:top-24 lg:self-start">

            <div className="flex items-center gap-2">

              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />

              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F97316]">
                Services
              </span>

            </div>

            <h3 className="mt-4 max-w-[260px] text-[32px] font-semibold leading-[1] tracking-[-0.05em] text-[#171717] sm:text-[38px]">
              Everything your
              <span className="text-[#F97316]">
                {" "}cargo needs.
              </span>
            </h3>

            <p className="mt-5 max-w-[270px] text-[12px] leading-5 text-[#777]">
              Explore our complete range of transportation and logistics
              services.
            </p>

            <div className="mt-8 hidden lg:block">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#F97316] shadow-sm">
                  <Building2 size={17} />
                </div>

                <div>
                  <p className="text-[11px] font-semibold text-[#222]">
                    Business Logistics
                  </p>

                  <p className="mt-0.5 text-[9px] text-[#999]">
                    Built around your requirements
                  </p>
                </div>

              </div>

            </div>

          </div>


          {/* SERVICE ROWS */}

          <div className="border-t border-black/10">

            {services.map((service) => {

              const Icon = service.icon;

              return (
                <a
                  href="#contact"
                  key={service.number}
                  className="group relative grid gap-5 border-b border-black/10 py-6 transition-all duration-300 sm:grid-cols-[60px_48px_1fr_auto] sm:items-center sm:py-7"
                >

                  {/* Number */}

                  <div className="flex items-center">

                    <span className="text-[11px] font-semibold tracking-[0.12em] text-[#B7B7B7] transition-colors duration-300 group-hover:text-[#F97316]">
                      {service.number}
                    </span>

                  </div>


                  {/* Icon */}

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#F97316] shadow-[0_5px_20px_rgba(0,0,0,0.04)] transition-all duration-300 group-hover:bg-[#F97316] group-hover:text-white group-hover:shadow-[0_10px_25px_rgba(249,115,22,0.2)]">
                    <Icon size={18} />
                  </div>


                  {/* Content */}

                  <div>

                    <h4 className="text-[17px] font-semibold tracking-[-0.03em] text-[#222] transition-colors duration-300 group-hover:text-[#F97316]">
                      {service.title}
                    </h4>

                    <p className="mt-1.5 max-w-[620px] text-[11px] leading-5 text-[#888]">
                      {service.description}
                    </p>

                  </div>


                  {/* Arrow */}

                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#999] transition-all duration-300 group-hover:border-[#F97316] group-hover:bg-[#F97316] group-hover:text-white">

                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />

                  </div>

                </a>
              );

            })}

          </div>

        </div>


   


   
      </div>
    </section>
  );
};

export default Services;