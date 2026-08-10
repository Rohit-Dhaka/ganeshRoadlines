import { useMemo, useState } from "react";

import {
  ArrowUpRight,
  Check,
  
  MapPin,
  Navigation,
  
  Search,  
  X,
} from "lucide-react";

import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";

/* =========================================================
   CUSTOM MARKER
========================================================= */

const createMarkerIcon = (active = false) => {
  return L.divIcon({
    className: "ganesh-map-marker",
    html: `
      <div class="ganesh-marker ${active ? "active" : ""}">
        <div class="ganesh-marker-inner">
          <svg
            width="24"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
            <circle cx="12" cy="10" r="2.5"/>
          </svg>
        </div>
      </div>
    `,
    iconSize: [38, 48],
    iconAnchor: [19, 48],
    popupAnchor: [0, -48],
  });
};

/* =========================================================
   CITY DATA
========================================================= */

/*
  IMPORTANT:
  Replace these example cities with Ganesh Roadlines'
  ACTUAL branch / service locations before publishing.
*/

const cities = [
  // 01
  {
    id: "hisar-head-office",
    name: "Hisar Head Office",
    state: "Haryana",
    coordinates: [29.1492, 75.7217],
    branch: true,
    type: "Head Office",
  },

  // 02
  {
    id: "mumbai",
    name: "Mumbai Regional Office",
    state: "Maharashtra",
    coordinates: [19.076, 72.8777],
    branch: true,
    type: "Regional Office",
  },

  // 03
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    state: "Gujarat",
    coordinates: [23.0225, 72.5714],
    branch: true,
    type: "Branch",
  },

  // 04
  {
    id: "aurangabad",
    name: "Aurangabad",
    state: "Maharashtra",
    coordinates: [19.8762, 75.3433],
    branch: true,
    type: "Branch",
  },

  // 05
  {
    id: "bawal",
    name: "Bawal",
    state: "Haryana",
    coordinates: [28.0718, 76.5836],
    branch: true,
    type: "Branch",
  },

  // 06
  {
    id: "bhiwadi",
    name: "Bhiwadi",
    state: "Rajasthan",
    coordinates: [28.2088, 76.8628],
    branch: true,
    type: "Branch",
  },

  // 07
  {
    id: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    coordinates: [13.0827, 80.2707],
    branch: true,
    type: "Branch",
  },

  // 08
  {
    id: "faridabad",
    name: "Faridabad",
    state: "Haryana",
    coordinates: [28.4089, 77.3178],
    branch: true,
    type: "Branch",
  },

  // 09
  {
    id: "gandhidham",
    name: "Gandhidham",
    state: "Gujarat",
    coordinates: [23.0753, 70.1337],
    branch: true,
    type: "Branch",
  },

  // 10
  {
    id: "gurugram",
    name: "Gurugram",
    state: "Haryana",
    coordinates: [28.4595, 77.0266],
    branch: true,
    type: "Branch",
  },

  // 11
  {
    id: "haridwar",
    name: "Haridwar",
    state: "Uttarakhand",
    coordinates: [29.9457, 78.1642],
    branch: true,
    type: "Branch",
  },

  // 12
  {
    id: "hisar-cantt",
    name: "Hisar Cantt",
    state: "Haryana",
    coordinates: [29.1667, 75.7167],
    branch: true,
    type: "Branch",
  },

  // 13
  {
    id: "hisar-industrial-area",
    name: "Hisar Industrial Area",
    state: "Haryana",
    coordinates: [29.135, 75.735],
    branch: true,
    type: "Industrial Location",
  },

  // 14
  {
    id: "jajpur",
    name: "Jajpur",
    state: "Odisha",
    coordinates: [20.8523, 86.3386],
    branch: true,
    type: "Branch",
  },

  // 15
  {
    id: "jhansi",
    name: "Jhansi",
    state: "Uttar Pradesh",
    coordinates: [25.4484, 78.5685],
    branch: true,
    type: "Branch",
  },

  // 16
  {
    id: "ludhiana",
    name: "Ludhiana",
    state: "Punjab",
    coordinates: [30.901, 75.8573],
    branch: true,
    type: "Branch",
  },

  // 17
  {
    id: "mandideep",
    name: "Mandideep",
    state: "Madhya Pradesh",
    coordinates: [23.0951, 77.5118],
    branch: true,
    type: "Branch",
  },

  // 18
  {
    id: "mundka",
    name: "Mundka",
    state: "Delhi",
    coordinates: [28.6825, 76.9882],
    branch: true,
    type: "Branch",
  },

  // 19
  {
    id: "nagpur",
    name: "Nagpur",
    state: "Maharashtra",
    coordinates: [21.1458, 79.0882],
    branch: true,
    type: "Branch",
  },

  // 20
  {
    id: "neemrana",
    name: "Neemrana",
    state: "Rajasthan",
    coordinates: [27.9919, 76.3872],
    branch: true,
    type: "Branch",
  },

  // 21
  {
    id: "panipat",
    name: "Panipat",
    state: "Haryana",
    coordinates: [29.3909, 76.9635],
    branch: true,
    type: "Branch",
  },

  // 22
  {
    id: "pune",
    name: "Pune",
    state: "Maharashtra",
    coordinates: [18.5204, 73.8567],
    branch: true,
    type: "Branch",
  },

  // 23
  {
    id: "raigarh",
    name: "Raigarh",
    state: "Chhattisgarh",
    coordinates: [21.8974, 83.395],
    branch: true,
    type: "Branch",
  },

  // 24
  {
    id: "rangapara",
    name: "Rangapara",
    state: "Assam",
    coordinates: [26.8178, 92.6862],
    branch: true,
    type: "Branch",
  },

  // 25
  {
    id: "rudrapur",
    name: "Rudrapur",
    state: "Uttarakhand",
    coordinates: [28.9784, 79.4606],
    branch: true,
    type: "Branch",
  },

  // 26
  {
    id: "salav",
    name: "Salav",
    state: "Maharashtra",
    coordinates: [18.9, 73.0],
    branch: true,
    type: "Branch",
  },

  // 27
  {
    id: "sojat",
    name: "Sojat",
    state: "Rajasthan",
    coordinates: [25.7725, 73.6667],
    branch: true,
    type: "Branch",
  },

  // 28
  {
    id: "surat",
    name: "Surat",
    state: "Gujarat",
    coordinates: [21.1702, 72.8311],
    branch: true,
    type: "Branch",
  },

  // 29
  {
    id: "talcher",
    name: "Talcher",
    state: "Odisha",
    coordinates: [20.9493, 85.2335],
    branch: true,
    type: "Branch",
  },

  // 30
  {
    id: "vadodara",
    name: "Vadodara",
    state: "Gujarat",
    coordinates: [22.3072, 73.1812],
    branch: true,
    type: "Branch",
  },

  // 31
  {
    id: "vapi",
    name: "Vapi",
    state: "Gujarat",
    coordinates: [20.3893, 72.9106],
    branch: true,
    type: "Branch",
  },
];

/* =========================================================
   MAP CONTROLLER
========================================================= */

const MapController = ({ selectedCity }) => {
  const map = useMap();

  if (selectedCity) {
    map.flyTo(selectedCity.coordinates, 7, {
      duration: 1.2,
    });
  }

  return null;
};

/* =========================================================
   LOCATION COMPONENT
========================================================= */

const Location = () => {


  /* Multiple selected cities */
  const [selectedCities, setSelectedCities] = useState(["hisar"]);

  const [search, setSearch] = useState("");

  const [focusedCity, setFocusedCity] = useState(cities[0]);

  /* =========================================================
     FILTER
  ========================================================= */

  const filteredCities = useMemo(() => {
    return cities.filter((city) =>
      `${city.name} ${city.state}`.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  /* =========================================================
     SELECT CITY
  ========================================================= */

  const toggleCity = (city) => {
    setSelectedCities((current) => {
      if (current.includes(city.id)) {
        const next = current.filter((id) => id !== city.id);

        /*
          Keep at least one selected city.
        */
        return next.length ? next : [city.id];
      }

      return [...current, city.id];
    });

    setFocusedCity(city);
  };

  /* =========================================================
     CLEAR
  ========================================================= */

  const clearCities = () => {
    setSelectedCities(["hisar"]);
    setFocusedCity(cities[0]);
  };

  return (
    <>
      {/* =====================================================
          CUSTOM MAP STYLES
      ===================================================== */}

 <style>{`
  .ganesh-map-marker {
    background: transparent;
    border: 0;
  }

  .ganesh-marker {
    width: 26px;
    height: 32px;
    position: relative;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    filter: drop-shadow(0 3px 6px rgba(0,0,0,0.15));
  }

  .ganesh-marker::after {
    content: "";
    position: absolute;
    bottom: 1px;
    left: 50%;
    width: 6px;
    height: 6px;
    background: #f97316;
    transform: translateX(-50%) rotate(45deg);
    border-radius: 1px;
  }

  .ganesh-marker-inner {
    position: relative;
    z-index: 2;
    width: 22px;
    height: 22px;
    border-radius: 999px;
    background: #fff;
    border: 2px solid #f97316;
    color: #f97316;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .ganesh-marker.active .ganesh-marker-inner {
    width: 26px;
    height: 26px;
    margin-top: -2px;
    background: #f97316;
    color: #fff;
    border-color: #fff;
    box-shadow: 0 0 0 3px rgba(249,115,22,0.12);
  }

  .leaflet-container {
    font-family: inherit;
    background: #eef0ec;
  }

  .leaflet-control-zoom {
    border: 0 !important;
    box-shadow: 0 5px 18px rgba(0,0,0,0.08) !important;
    border-radius: 10px !important;
    overflow: hidden;
  }

  .leaflet-control-zoom a {
    width: 30px !important;
    height: 30px !important;
    line-height: 30px !important;
    color: #171717 !important;
    border: 0 !important;
    background: #fff !important;
    font-size: 16px !important;
  }

  .leaflet-control-zoom a:hover {
    color: #f97316 !important;
  }

  .leaflet-popup-content-wrapper {
    border-radius: 14px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.12);
  }

  .leaflet-popup-content {
    margin: 11px 13px;
  }

  .leaflet-popup-tip {
    box-shadow: none;
  }
`}</style>

      <section
        id="location"
        className="relative overflow-hidden bg-[#F8F7F4] py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          {/* =================================================
              HEADER
          ================================================= */}

          <div className="grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />

                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F97316]">
                  Our Network
                </span>
              </div>

              <h2 className="max-w-[750px] text-[40px] font-semibold leading-[1] tracking-[-0.055em] text-[#171717] sm:text-[52px] lg:text-[68px]">
                Moving across
                <br />
                <span className="text-[#F97316]">India.</span>
              </h2>
            </div>

            <p className="max-w-[410px] text-sm leading-6 text-[#707070] lg:pb-2">
              Explore our branch and service locations. Select one or more
              cities to see where Ganesh Roadlines operates and connects
              businesses through its transportation network.
            </p>
          </div>

          {/* =================================================
              NETWORK CARD
          ================================================= */}

          {/* =========================================================
    NETWORK MAP CARD
========================================================= */}

<div className="mt-12 overflow-hidden rounded-[32px] border border-black/5 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.05)] lg:mt-16">

  {/* =======================================================
      TOP — MAP
  ======================================================= */}

  <div className="relative h-[430px] sm:h-[520px] lg:h-[650px]">

    <MapContainer
      center={[22.5, 79]}
      zoom={5}
      minZoom={4}
      maxZoom={12}
      scrollWheelZoom={true}
      className="absolute inset-0 h-full w-full"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />

      <MapController selectedCity={focusedCity} />

      {/* ===================================================
          MARKERS
      =================================================== */}

      {cities.map((city) => {
        const selected = selectedCities.includes(city.id);

        return (
          <Marker
            key={city.id}
            position={city.coordinates}
            icon={createMarkerIcon(selected)}
            eventHandlers={{
              click: () => {
                toggleCity(city);
              },
            }}
          >
            <Popup>
              <div className="min-w-[150px]">

                <p className="text-[8px] font-semibold uppercase tracking-[0.15em] text-[#F97316]">
                  Ganesh Roadlines
                </p>

                <p className="mt-1 text-sm font-semibold text-[#171717]">
                  {city.name}
                </p>

                <p className="mt-0.5 text-[10px] text-[#777]">
                  {city.state}
                </p>

                <div className="mt-2 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />

                  <span className="text-[9px] text-[#666]">
                    {city.type}
                  </span>
                </div>

              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>


    {/* =====================================================
        MAP TOP — LEFT
    ===================================================== */}

    <div className="pointer-events-none absolute left-5 top-5 z-[1000]">

      <div className="rounded-2xl border border-black/5 bg-white/95 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.1)] backdrop-blur-md">

        <div className="flex items-center gap-3">

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F97316] text-white">
            <Navigation size={15} />
          </div>

          <div>
            <p className="text-[8px] uppercase tracking-[0.15em] text-[#999]">
              Network Coverage
            </p>

            <p className="mt-0.5 text-xs font-semibold text-[#222]">
              Pan India
            </p>
          </div>

        </div>

      </div>

    </div>


    {/* =====================================================
        MAP TOP — RIGHT
    ===================================================== */}

    <div className="pointer-events-none absolute right-5 top-5 z-[1000]">

      <div className="rounded-full border border-black/5 bg-white/95 px-4 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.1)] backdrop-blur-md">

        <span className="text-[10px] font-semibold text-[#222]">
          31
        </span>

        <span className="ml-1 text-[10px] text-[#888]">
          locations
        </span>

      </div>

    </div>


    {/* =====================================================
        MAP BOTTOM LABEL
    ===================================================== */}

    <div className="absolute bottom-5 left-5 z-[1000]">

      <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/95 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.1)] backdrop-blur-md">

        <span className="h-2 w-2 rounded-full bg-[#F97316]" />

        <span className="text-[10px] font-medium text-[#333]">
          Ganesh Roadlines Network
        </span>

      </div>

    </div>

  </div>


  {/* =======================================================
      BOTTOM — LOCATION SELECTOR
  ======================================================= */}

  <div className="border-t border-black/5 bg-[#171717] px-5 py-6 sm:px-7 lg:px-8">

    {/* =====================================================
        HEADER
    ===================================================== */}

    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

      {/* LEFT */}

      <div className="flex items-center gap-3">

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F97316] text-white">
          <MapPin size={15} />
        </div>

        <div>

          <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-white/30">
            Explore Network
          </p>

          <p className="mt-0.5 text-sm font-semibold text-white">
            Find a location
          </p>

        </div>

      </div>


      {/* SEARCH */}

      <div className="relative w-full lg:max-w-[300px]">

        <Search
          size={14}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search city..."
          className="h-10 w-full rounded-xl border border-white/10 bg-white/[0.05] pl-10 pr-4 text-[11px] text-white outline-none placeholder:text-white/25 transition-colors focus:border-[#F97316]/60"
        />

      </div>

    </div>


    {/* =====================================================
        SELECTED LOCATIONS
    ===================================================== */}

    {selectedCities.length > 0 && (
      <div className="mt-5">

        <div className="mb-2 flex items-center justify-between">

          <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-white/25">
            Selected Locations
          </span>

          <button
            type="button"
            onClick={clearCities}
            className="text-[9px] text-white/30 transition-colors hover:text-[#F97316]"
          >
            Clear
          </button>

        </div>


        <div className="flex max-h-[70px] flex-wrap gap-2 overflow-y-auto">

          {selectedCities.map((id) => {

            const city = cities.find(
              (item) => item.id === id
            );

            if (!city) return null;

            return (
              <button
                key={city.id}
                type="button"
                onClick={() => toggleCity(city)}
                className="group flex items-center gap-2 rounded-full border border-[#F97316]/30 bg-[#F97316]/10 px-3 py-1.5 text-[9px] text-[#F97316] transition-colors hover:bg-[#F97316]/20"
              >

                {city.name}

                <X
                  size={10}
                  className="opacity-50 transition-opacity group-hover:opacity-100"
                />

              </button>
            );

          })}

        </div>

      </div>
    )}


    {/* =====================================================
        CITY LIST
    ===================================================== */}

    <div className="mt-5">

      <div className="flex max-h-[105px] flex-wrap gap-2 overflow-y-auto pr-1">

        {filteredCities.map((city) => {

          const selected =
            selectedCities.includes(city.id);

          return (
            <button
              key={city.id}
              type="button"
              onClick={() => toggleCity(city)}
              className={`group flex items-center gap-2 rounded-full border px-3 py-2 text-[9px] transition-all duration-200 ${
                selected
                  ? "border-[#F97316] bg-[#F97316] text-white"
                  : "border-white/10 bg-white/[0.025] text-white/45 hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
              }`}
            >

              {selected && (
                <Check size={10} />
              )}

              <span>
                {city.name}
              </span>

            </button>
          );

        })}

        {filteredCities.length === 0 && (
          <div className="w-full py-4 text-center">

            <p className="text-[10px] text-white/30">
              No location found
            </p>

          </div>
        )}

      </div>

    </div>


    {/* =====================================================
        FOOTER
    ===================================================== */}

    <div className="mt-5 flex flex-col gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">

      {/* SELECTED COUNT */}

      <div className="flex items-center gap-2">

        <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />

        <span className="text-[10px] text-white/35">
          {selectedCities.length} locations selected
        </span>

      </div>


      {/* CTA */}

      <a
        href="#contact"
        className="group flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[10px] font-semibold text-[#171717] transition-all duration-300 hover:bg-[#F97316] hover:text-white"
      >

        Request Transportation

        <ArrowUpRight
          size={12}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />

      </a>

    </div>

  </div>

</div>

        
        </div>
      </section>
    </>
  );
};

export default Location;
