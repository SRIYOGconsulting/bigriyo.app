import { ServiceCategory } from "@/types";

export const serviceList: ServiceCategory[] = [
  {
    slug: "electric-items",
    name: "Electric Items",
    description: "Expert repair and maintenance for home electrical appliances and fixtures.",
    image: "/bigriyo/electric/thumb.webp",
    services: [
      {
        slug: "inverter",
        name: "Inverter Repair",
        shortDesc: "Complete battery, PCB, and wiring diagnostic services.",
        description:
          "Professional inverter diagnostic, battery health assessment, and circuit repairs to keep your backup power running reliably. Our certified technicians troubleshoot power outages, charging failures, and erratic inverter behavior with advanced diagnostic tools to ensure seamless performance during emergencies.",
        features: ["Battery status checking", "PCB board repair", "Fuse & wiring replacement"],
        image: "/bigriyo/electric/inverter.webp",
        startingPrice: 800,
        rating: 4.8,
        reviewCount: 42,
        keywords: [
          "inverter",
          "battery",
          "pcb",
          "circuit",
          "wiring",
          "loadshedding",
          "fuse",
          "backup",
          "power",
          "ups",
          "charging",
          "electricity",
          "outage",
          "voltage",
          "electrician",
          "diagnostic",
          "maintenance",
          "technician",
          "troubleshooting"
        ],
        reviews: [
          {
            userName: "Ramesh Shrestha",
            rating: 5,
            comment: "Loadshedding ko bela inverter le kaam gareko thiyenap, daami banaidinubhayo. Fast service!",
            date: "2026-02-15"
          },
          {
            userName: "Sujata Adhikari",
            rating: 4.5,
            comment: "PCB board repair made easy and affordable. Technician was very polite.",
            date: "2026-03-01"
          }
        ]
      },
      {
        slug: "electric-fan",
        name: "Electric Fan Repair",
        shortDesc: "Ceiling, wall fan motor and capacitor service.",
        description:
          "Fast fix for noisy motors, speed regulator issues, and dead fan capacitors. Whether your ceiling fan wobbles or your pedestal fan fails to oscillate, our experts provide prompt servicing, winding restoration, and bearing lubrication to restore cool airflow.",
        features: ["Winding & motor repair", "Capacitor replacement", "Noise reduction"],
        image: "/bigriyo/electric/fan.webp",
        startingPrice: 350,
        rating: 4.6,
        reviewCount: 68,
        keywords: [
          "fan",
          "ceiling",
          "pedestal",
          "wall",
          "motor",
          "capacitor",
          "winding",
          "regulator",
          "wobble",
          "cooling",
          "airflow",
          "bearing",
          "oscillation",
          "noise",
          "blade",
          "speed",
          "lubrication",
          "electric",
          "servicing"
        ],
        reviews: [
          {
            userName: "Bikash Gurung",
            rating: 5,
            comment: "Capacitor feridieko fanko speed ekdamai fast bhayo. Very satisfied.",
            date: "2026-01-20"
          }
        ]
      },
      {
        slug: "exhaust-fan",
        name: "Exhaust Fan Repair",
        shortDesc: "Kitchen and bathroom ventilation fan fixes.",
        description:
          "Resolve suction problems, motor burnouts, and excessive noise in residential exhaust systems. We thoroughly clean grease build-up, align blades, and replace faulty motors to ensure efficient smoke and odor extraction in kitchens and bathrooms.",
        features: ["Blade cleaning & alignment", "Motor re-winding", "Wall mount securing"],
        image: "/bigriyo/electric/exhaust.webp",
        startingPrice: 400,
        rating: 4.5,
        reviewCount: 29,
        keywords: [
          "exhaust",
          "fan",
          "ventilation",
          "kitchen",
          "bathroom",
          "suction",
          "motor",
          "smoke",
          "odor",
          "grease",
          "blades",
          "airflow",
          "noise",
          "extraction",
          "rewinding",
          "mount",
          "burnout",
          "cleaning",
          "duct"
        ],
        reviews: [
          {
            userName: "Pratima Thapa",
            rating: 4,
            comment: "Kitchen ko exhaust noise reduce bhayo, smoke ramro sanga tanirachha.",
            date: "2026-02-28"
          }
        ]
      },
      {
        slug: "room-heater",
        name: "Room Heater Repair",
        shortDesc: "Oil-filled, quartz, and fan heater repairs.",
        description:
          "Comprehensive element replacement, thermostat calibration, and heating system fixes for all types of room heaters. We ensure your heating units operate safely and efficiently during freezing winters, minimizing risks of short circuits or thermal overloads.",
        features: ["Heating coil replacement", "Thermostat fix", "Auto-cut safety verification"],
        image: "/bigriyo/electric/heater.webp",
        startingPrice: 500,
        rating: 4.7,
        reviewCount: 51,
        keywords: [
          "heater",
          "room",
          "heating",
          "winter",
          "warmth",
          "quartz",
          "oil",
          "fan",
          "coil",
          "element",
          "thermostat",
          "temperature",
          "thermal",
          "overload",
          "autocut",
          "safety",
          "radiator",
          "blower",
          "electric"
        ],
        reviews: [
          {
            userName: "Kiran Maharjan",
            rating: 5,
            comment: "Hiundama heater Bigriyera dukha payeko thiye, time ma aayer banaidinubhayo.",
            date: "2026-01-05"
          }
        ]
      },
      {
        slug: "cooler",
        name: "Air Cooler Repair",
        shortDesc: "Pump, motor, and cooling pad service.",
        description:
          "Get your air cooler performing at peak efficiency with fresh pads, pump fixes, and motor tuning. We resolve water leakage, low airflow, and pump failures to ensure a refreshing and cool breeze throughout the summer season.",
        features: ["Water pump replacement", "Cooling pad fitment", "Fan motor service"],
        image: "/bigriyo/electric/cooler.webp",
        startingPrice: 600,
        rating: 4.4,
        reviewCount: 33,
        keywords: [
          "cooler",
          "air",
          "cooling",
          "pump",
          "water",
          "pad",
          "honeycomb",
          "motor",
          "fan",
          "airflow",
          "breeze",
          "summer",
          "leakage",
          "tank",
          "evaporative",
          "humidity",
          "swing",
          "servicing",
          "electric"
        ],
        reviews: [
          {
            userName: "Suresh Chaudhari",
            rating: 4.5,
            comment: "Water pump change garepachhi chill haawa aairachha. Good work.",
            date: "2026-03-10"
          }
        ]
      },
      {
        slug: "electric-socket",
        name: "Electric Socket Repair",
        shortDesc: "Short circuit fixes, socket installs, and board upgrades.",
        description:
          "Safe and swift electrical outlet replacements, board rewiring, and surge fixes. Our licensed electricians fix loose connections, replace burnt-out sockets, and check earthing to protect your home appliances from voltage fluctuations and electrical hazards.",
        features: ["Burnt socket replacement", "Earthing checks", "Heavy-load socket setup"],
        image: "/bigriyo/electric/socket.webp",
        startingPrice: 250,
        rating: 4.9,
        reviewCount: 88,
        keywords: [
          "socket",
          "outlet",
          "plug",
          "switchboard",
          "board",
          "wiring",
          "rewiring",
          "shortcircuit",
          "earthing",
          "grounding",
          "surge",
          "voltage",
          "burnt",
          "spark",
          "power",
          "heavyload",
          "electrician",
          "outlet",
          "installation"
        ],
        reviews: [
          {
            userName: "Anil Giri",
            rating: 5,
            comment: "Short circuit bhaeko thiyo, safe sanga daami kaam garidienubhayo.",
            date: "2026-03-22"
          }
        ]
      }
    ]
  },
  {
    slug: "kitchen-items",
    name: "Kitchen Items",
    description: "Reliable fixes for cooking, refrigeration, and kitchen prep appliances.",
    image: "/bigriyo/kitchen/thumb.webp",
    services: [
      {
        slug: "refrigerator",
        name: "Refrigerator Repair",
        shortDesc: "Gas charging, compressor, and cooling troubleshooting.",
        description:
          "Complete repair for single-door, double-door, and side-by-side refrigerators. We handle complex issues including gas leaks, cooling failures, unusual compressor noises, and thermostat malfunctions to keep your food fresh and hygienic.",
        features: ["Gas leak fix & recharge", "Compressor troubleshooting", "Defrost timer repair"],
        image: "/bigriyo/kitchen/refrigerator.webp",
        startingPrice: 1500,
        rating: 4.8,
        reviewCount: 112,
        keywords: [
          "refrigerator",
          "fridge",
          "cooling",
          "freezer",
          "compressor",
          "gas",
          "refrigerant",
          "leak",
          "thermostat",
          "defrost",
          "ice",
          "temperature",
          "coil",
          "gasket",
          "door",
          "kitchen",
          "appliance",
          "food",
          "servicing"
        ],
        reviews: [
          {
            userName: "Sunita Sharma",
            rating: 5,
            comment: "Fridge cooling nai bhako thiyena, gas refill gare pachhi ekdum chilled bhako chha.",
            date: "2026-02-18"
          },
          {
            userName: "Dipendra Basnet",
            rating: 4.5,
            comment: "Compressor ko issue smoothly resolve bhayo. Reasonable pricing.",
            date: "2026-03-05"
          }
        ]
      },
      {
        slug: "microwave-oven",
        name: "Microwave Oven Repair",
        shortDesc: "Magnetron, door lock, and heating panel fixes.",
        description:
          "Fix non-heating microwaves, sparking issues, and broken keypads. Our technicians restore full functionality to your oven by replacing damaged magnetrons, high-voltage fuses, and faulty control interfaces safely.",
        features: ["Magnetron replacement", "High-voltage diode repair", "Touchpanel replacement"],
        image: "/bigriyo/kitchen/microwave.webp",
        startingPrice: 900,
        rating: 4.6,
        reviewCount: 45,
        keywords: [
          "microwave",
          "oven",
          "magnetron",
          "heating",
          "sparking",
          "keypad",
          "touchpanel",
          "diode",
          "fuse",
          "door",
          "latch",
          "turntable",
          "plate",
          "cooking",
          "baking",
          "grill",
          "convection",
          "kitchen",
          "appliance"
        ],
        reviews: [
          {
            userName: "Manish Joshi",
            rating: 5,
            comment: "Heat nai bhako thiyena, magnetron change gardepachhi perfect cha.",
            date: "2026-01-29"
          }
        ]
      },
      {
        slug: "water-purifier",
        name: "Water Purifier Repair",
        shortDesc: "RO, UV, and UF filter replacement & pump maintenance.",
        description:
          "Ensure clean water with complete filter changes, membrane cleaning, and leak fixes. We service all major water purification systems to eliminate impurities, bad tastes, and TDS imbalances, safeguarding your family's health.",
        features: ["Filter cartridge replacement", "Booster pump service", "TDS tuning"],
        image: "/bigriyo/kitchen/purifier.webp",
        startingPrice: 700,
        rating: 4.9,
        reviewCount: 95,
        keywords: [
          "purifier",
          "water",
          "ro",
          "uv",
          "uf",
          "filter",
          "filtration",
          "membrane",
          "cartridge",
          "pump",
          "booster",
          "tds",
          "drinking",
          "leakage",
          "valve",
          "tank",
          "clean",
          "kitchen",
          "servicing"
        ],
        reviews: [
          {
            userName: "Aarti Tamang",
            rating: 5,
            comment: "Filter change garepachhi pani ko taste ekdum saaf aako chha. Very punctual.",
            date: "2026-03-14"
          }
        ]
      },
      {
        slug: "dishwasher",
        name: "Dishwasher Repair",
        shortDesc: "Drainage, spraying, and door latch repair.",
        description:
          "Fix water drainage failures, uncleaned dish cycles, and control panel errors. We unclog spray arms, replace worn door gaskets, and restore optimal washing performance to make kitchen cleanup effortless.",
        features: ["Drain pump cleaning", "Spray arm replacement", "Seal & gasket fix"],
        image: "/bigriyo/kitchen/dishwasher.webp",
        startingPrice: 1200,
        rating: 4.3,
        reviewCount: 18,
        keywords: [
          "dishwasher",
          "dishes",
          "washing",
          "drainage",
          "drain",
          "pump",
          "spray",
          "arm",
          "nozzle",
          "clog",
          "gasket",
          "seal",
          "door",
          "latch",
          "leakage",
          "detergent",
          "rack",
          "kitchen",
          "appliance"
        ],
        reviews: [
          {
            userName: "Saroj Karki",
            rating: 4,
            comment: "Drainage issue thiyo, clean garera milaidinubhayo. Good service.",
            date: "2026-02-02"
          }
        ]
      },
      {
        slug: "induction-cooktop",
        name: "Induction Cooktop Repair",
        shortDesc: "IGBT, display board, and glass top solutions.",
        description:
          "Overcome error codes, heating drops, and power panel issues with professional component-level repairs. We replace damaged IGBTs, fix cracked glass surfaces, and calibrate touch panels for safe and efficient cooking.",
        features: ["IGBT replacement", "Coil fix", "Touch panel repair"],
        image: "/bigriyo/kitchen/induction.webp",
        startingPrice: 500,
        rating: 4.7,
        reviewCount: 76,
        keywords: [
          "induction",
          "cooktop",
          "stove",
          "igbt",
          "coil",
          "glass",
          "top",
          "touchpanel",
          "display",
          "board",
          "heating",
          "cooking",
          "error",
          "sensor",
          "fan",
          "power",
          "burner",
          "kitchen",
          "appliance"
        ],
        reviews: [
          {
            userName: "Binod Rai",
            rating: 5,
            comment: "Error E0 dekhaira thiyo, ekai ghanta ma aera banaidienu bhayo.",
            date: "2026-03-18"
          }
        ]
      },
      {
        slug: "mixer-grinder",
        name: "Mixer Grinder Repair",
        shortDesc: "Coupler, blade, and motor coupler fixes.",
        description:
          "Restore grinding power, replace worn jar couplers, and fix tripped motors. Our specialists service all major mixer-grinder brands to reduce noise, prevent burning smells, and ensure smooth food processing.",
        features: ["Motor carbon brush change", "Coupler replacement", "Jar blade alignment"],
        image: "/bigriyo/kitchen/mixer.webp",
        startingPrice: 300,
        rating: 4.5,
        reviewCount: 62,
        keywords: [
          "mixer",
          "grinder",
          "juicer",
          "blender",
          "coupler",
          "blade",
          "jar",
          "motor",
          "carbon",
          "brush",
          "overload",
          "trip",
          "grinding",
          "blending",
          "noise",
          "bush",
          "socket",
          "kitchen",
          "appliance"
        ],
        reviews: [
          {
            userName: "Gita Bhandari",
            rating: 4.5,
            comment: "Coupler ra blade change gardinubhayo, aawaj ni kam bhayo.",
            date: "2026-02-12"
          }
        ]
      },
      {
        slug: "electric-kettle",
        name: "Electric Kettle Repair",
        shortDesc: "Base terminal, element, and auto shut-off fixes.",
        description:
          "Solve power connection issues and faulty automatic shut-off switches. We repair base connectors, replace burnt heating elements, and ensure your kettle boils water quickly and safely every time.",
        features: ["Thermostat switch change", "Base connector repair", "Element testing"],
        image: "/bigriyo/kitchen/kettle.webp",
        startingPrice: 250,
        rating: 4.4,
        reviewCount: 38,
        keywords: [
          "kettle",
          "electric",
          "water",
          "boiler",
          "boiling",
          "heating",
          "element",
          "coil",
          "thermostat",
          "shutoff",
          "base",
          "terminal",
          "connector",
          "switch",
          "cord",
          "power",
          "tea",
          "kitchen",
          "appliance"
        ],
        reviews: [
          {
            userName: "Deepak Khadka",
            rating: 4,
            comment: "Auto shut-off bhaka thiyena, switch feridiye pachhi thik bhayo.",
            date: "2026-01-19"
          }
        ]
      },
      {
        slug: "rice-cooker",
        name: "Rice Cooker Repair",
        shortDesc: "Thermal fuse, switch, and plate repairs.",
        description:
          "Keep your rice cooker from burning food or failing to turn on. We replace blown thermal fuses, fix sticky keep-warm switches, and inspect bottom heating plates for reliable meal preparation.",
        features: ["Thermal fuse replacement", "Keep-warm switch repair", "Bottom plate check"],
        image: "/bigriyo/kitchen/ricecooker.webp",
        startingPrice: 300,
        rating: 4.6,
        reviewCount: 54,
        keywords: [
          "rice",
          "cooker",
          "steamer",
          "thermal",
          "fuse",
          "switch",
          "plate",
          "heating",
          "element",
          "thermostat",
          "magnet",
          "spring",
          "pot",
          "lid",
          "power",
          "cord",
          "cooking",
          "kitchen",
          "appliance"
        ],
        reviews: [
          {
            userName: "Nirmala Poudel",
            rating: 5,
            comment: "On nai bhako thiyena, thermal fuse change garesi sabaai milo.",
            date: "2026-02-25"
          }
        ]
      },
      {
        slug: "juicer-and-blender",
        name: "Juicer and Blender Repair",
        shortDesc: "Blade assembly, motor, and gear replacements.",
        description:
          "Fix slow blades, leaking jars, and noisy blender motors. We replace stripped gear teeth, seal leaks with fresh gaskets, and tune up motors for smooth smoothie making and juice extraction.",
        features: ["Gear teeth replacement", "Leak sealing", "Motor tune-up"],
        image: "/bigriyo/kitchen/blender.webp",
        startingPrice: 350,
        rating: 4.5,
        reviewCount: 31,
        keywords: [
          "juicer",
          "blender",
          "smoothie",
          "juice",
          "blade",
          "motor",
          "gear",
          "teeth",
          "coupler",
          "gasket",
          "seal",
          "leak",
          "leakage",
          "jar",
          "pitcher",
          "mesh",
          "noise",
          "kitchen",
          "appliance"
        ],
        reviews: [
          {
            userName: "Rabindra Shakya",
            rating: 4.5,
            comment: "Jar bata leak bhaerokothiyo, gaskeet badlepachhi thik chha.",
            date: "2026-03-08"
          }
        ]
      },
      {
        slug: "gas-stove",
        name: "Gas Stove Repair",
        shortDesc: "Burner, valve, and auto-ignition repairs.",
        description:
          "Safely fix low flame, gas leaks, and broken ignition knobs. Our certified technicians clean clogged burner nozzles, repair pipeline connections, and service auto-ignition systems for safe and hassle-free cooking.",
        features: ["Nozzle cleaning", "Auto-ignition spark plug change", "Pipeline leak test"],
        image: "/bigriyo/kitchen/gasstove.webp",
        startingPrice: 400,
        rating: 4.8,
        reviewCount: 80,
        keywords: [
          "gas",
          "stove",
          "burner",
          "ignition",
          "autoignition",
          "flame",
          "nozzle",
          "valve",
          "knob",
          "leak",
          "leakage",
          "pipeline",
          "spark",
          "lpg",
          "cooktop",
          "clog",
          "cooking",
          "kitchen",
          "appliance"
        ],
        reviews: [
          {
            userName: "Saraswati Bhattarai",
            rating: 5,
            comment: "Low flame problem thiyo, nozzle saaf garesi flame ramro aayo.",
            date: "2026-03-20"
          }
        ]
      },
      {
        slug: "water-filter",
        name: "Water Filter Repair",
        shortDesc: "Candle replacement and gravity filter servicing.",
        description:
          "Quick clean and media change for standard gravity water filters. We sanitize storage chambers, replace dirty filter candles, and fix leaking taps to ensure safe drinking water at all times.",
        features: ["Candle replacement", "Chamber sanitization", "Tap leak fix"],
        image: "/bigriyo/kitchen/filter.webp",
        startingPrice: 300,
        rating: 4.3,
        reviewCount: 22,
        keywords: [
          "filter",
          "water",
          "candle",
          "gravity",
          "tap",
          "leak",
          "leakage",
          "chamber",
          "sanitization",
          "purification",
          "drinking",
          "cartridge",
          "ceramic",
          "carbon",
          "tank",
          "clean",
          "media",
          "kitchen",
          "servicing"
        ],
        reviews: [
          {
            userName: "Hari Prasad Shrestha",
            rating: 4,
            comment: "Filter candle change and tap replacement done quickly.",
            date: "2026-01-30"
          }
        ]
      },
      {
        slug: "chimney",
        name: "Kitchen Chimney Repair",
        shortDesc: "Blower, baffle filter, and auto-clean engine fixes.",
        description:
          "Restore suction power and eliminate heavy grease deposits inside kitchen chimneys through specialized deep cleaning and motor maintenance. We repair touch panels, motion sensors, and noisy blowers to keep your kitchen smoke-free.",
        features: ["Deep degreasing service", "Blower motor repair", "Touch/motion sensor replacement"],
        image: "/bigriyo/kitchen/chimney.webp",
        startingPrice: 1200,
        rating: 4.7,
        reviewCount: 64,
        keywords: [
          "chimney",
          "hood",
          "kitchen",
          "blower",
          "baffle",
          "filter",
          "suction",
          "grease",
          "degreasing",
          "autoclean",
          "motor",
          "touchpanel",
          "sensor",
          "smoke",
          "duct",
          "ventilation",
          "exhaust",
          "cleaning",
          "appliance"
        ],
        reviews: [
          {
            userName: "Laxmi Regmi",
            rating: 5,
            comment: "Chimney deep clean garesi new jastai bhayo! Suction pani dherai badhyo.",
            date: "2026-02-14"
          }
        ]
      },
      {
        slug: "modular-kitchen",
        name: "Modular Kitchen Repair",
        shortDesc: "Hinge adjustments, drawer slides, and cabinet fixes.",
        description:
          "Smooth out sticking drawers, align soft-close hinges, and fix damaged boards. We reinforce structural frames, replace rusted hydraulic channels, and restore your modular kitchen cabinets to like-new condition.",
        features: ["Hydraulic hinge change", "Channel replacement", "Water damage repair"],
        image: "/bigriyo/kitchen/modular.webp",
        startingPrice: 800,
        rating: 4.6,
        reviewCount: 37,
        keywords: [
          "modular",
          "kitchen",
          "cabinet",
          "cupboard",
          "hinge",
          "drawer",
          "slide",
          "channel",
          "hydraulic",
          "softclose",
          "alignment",
          "board",
          "woodwork",
          "carpentry",
          "door",
          "panel",
          "frame",
          "shelving",
          "furniture"
        ],
        reviews: [
          {
            userName: "Aavash Pradhan",
            rating: 5,
            comment: "Hydraulic hinges lose bhako thiyo, bideshi branded hinges halera tight garidienu bhayo.",
            date: "2026-03-11"
          }
        ]
      },
      {
        slug: "coffee-machine",
        name: "Coffee Machine Repair",
        shortDesc: "Descaling, pump pressure, and steam wand fixes.",
        description:
          "Fix espresso extraction issues, leaks, and steam wand pressure drops. We perform professional descaling, replace worn vibration pumps, and renew internal gaskets to keep your morning coffee brewing to perfection.",
        features: ["Professional descaling", "Vibration pump replacement", "Gasket renewal"],
        image: "/bigriyo/kitchen/coffee.webp",
        startingPrice: 1000,
        rating: 4.5,
        reviewCount: 19,
        keywords: [
          "coffee",
          "espresso",
          "machine",
          "maker",
          "brewing",
          "descaling",
          "pump",
          "pressure",
          "steam",
          "wand",
          "frother",
          "extraction",
          "gasket",
          "seal",
          "leak",
          "boiler",
          "portafilter",
          "kitchen",
          "appliance"
        ],
        reviews: [
          {
            userName: "Nirjan Subedi",
            rating: 4.5,
            comment: "Steam wand ma pressure aako thiyena, descaling garera pressure fix bhayo.",
            date: "2026-02-19"
          }
        ]
      },
      {
        slug: "kitchen-sink",
        name: "Kitchen Sink Repair",
        shortDesc: "Drain unclogging, pipe leaks, and sink replacement.",
        description:
          "Professional repair, installation, and maintenance for stainless steel, granite, and ceramic kitchen sinks. We fix slow or clogged drains, leaking P-traps, strainer basket seals, and full sink basin replacements.",
        features: ["Clogged drain & P-trap clearing", "Under-sink pipe & seal leak fix", "New sink basin installation"],
        image: "/bigriyo/kitchen/sink.webp",
        startingPrice: 800,
        rating: 4.8,
        reviewCount: 74,
        keywords: [
          "kitchen",
          "sink",
          "drain",
          "clog",
          "clogged",
          "blocked",
          "leak",
          "leaking",
          "p-trap",
          "pipe",
          "strainer",
          "basin",
          "plumbing",
          "under sink",
          "water leak",
          "kitchen",
          "installation",
          "repair",
          "servicing"
        ],
        reviews: [
          {
            userName: "Ramesh Adhikari",
            rating: 5,
            comment:
              "Kitchen sink ekdum jam bhayera pani najane bhayeko thiyo, P-trap safa garera chhito fix gardinu bhayo.",
            date: "2026-04-12"
          },
          {
            userName: "Anjali Gurung",
            rating: 4.5,
            comment:
              "Sink muni ko pipe bata pani leak bhairako thiyo, strainer seal replace gare pachhi problem solve bhayo.",
            date: "2026-05-19"
          }
        ]
      }
    ]
  },
  {
    slug: "computer-related",
    name: "Computer Related",
    description: "IT support, hardware repair, and networking for home and office.",
    image: "/bigriyo/computer/thumb.webp",
    services: [
      {
        slug: "phone",
        name: "Mobile Phone Repair",
        shortDesc: "Screen replacement, battery swap, and charging port.",
        description:
          "Complete hardware and software diagnostics for modern smartphones. We fix cracked screens, replace failing batteries, repair charging ports, resolve liquid damage, and troubleshoot OS issues for optimal performance.",
        features: ["Display & glass replacement", "Battery & charging port fix", "Software & water damage repair"],
        image: "/bigriyo/computer/phone.webp",
        startingPrice: 800,
        rating: 4.9,
        reviewCount: 168,
        keywords: [
          "mobile",
          "phone",
          "smartphone",
          "screen",
          "display",
          "glass",
          "battery",
          "charging",
          "port",
          "motherboard",
          "water",
          "liquid",
          "damage",
          "software",
          "os",
          "camera",
          "speaker",
          "mic",
          "cracked"
        ],
        reviews: [
          {
            userName: "Aayush Shrestha",
            rating: 5,
            comment: "Display change ra battery swap 2 ghanta mai bhaidiyo. Excellent service!",
            date: "2026-03-05"
          },
          {
            userName: "Pratima Gurung",
            rating: 5,
            comment: "Paani ma khasera on nai bhaako thiyena, sabai data sahit banaidinubhayo.",
            date: "2026-03-24"
          }
        ]
      },
      {
        slug: "laptop",
        name: "Laptop Repair",
        shortDesc: "Screen replacement, hinge fix, and motherboard repair.",
        description:
          "Complete hardware and software diagnostics for modern laptops. We resolve broken screens, replace damaged charging ports, fix stiff or broken hinges, remove malware, and upgrade operating systems for peak performance.",
        features: ["Screen/LCD replacement", "Battery & charging port fix", "OS & malware removal"],
        image: "/bigriyo/computer/laptop.webp",
        startingPrice: 1000,
        rating: 4.9,
        reviewCount: 145,
        keywords: [
          "laptop",
          "notebook",
          "macbook",
          "screen",
          "lcd",
          "display",
          "hinge",
          "battery",
          "charging",
          "port",
          "charger",
          "motherboard",
          "keyboard",
          "trackpad",
          "malware",
          "virus",
          "os",
          "software",
          "computer"
        ],
        reviews: [
          {
            userName: "Sujan Karki",
            rating: 5,
            comment: "Display change ra SSD upgrade ekai din ma bhaidiyo. Highly recommended!",
            date: "2026-03-01"
          },
          {
            userName: "Pooja Neupane",
            rating: 5,
            comment: "Hinge bhaachiyeko thiyo, khataam nadikhiye gari banaidinubhayo.",
            date: "2026-03-21"
          }
        ]
      },
      {
        slug: "desktop-computer",
        name: "Desktop Computer Repair",
        shortDesc: "Custom PC build repairs, PSU, and RAM upgrades.",
        description:
          "Troubleshoot blue screens, slow performance, power failures, and component upgrades for custom and branded desktop PCs. We replace faulty power supply units, reapply thermal paste to prevent overheating, and optimize hardware configurations.",
        features: ["PSU replacement", "Thermal paste re-application", "Hardware upgrades"],
        image: "/bigriyo/computer/desktop.webp",
        startingPrice: 800,
        rating: 4.7,
        reviewCount: 58,
        keywords: [
          "desktop",
          "computer",
          "pc",
          "cpu",
          "tower",
          "psu",
          "ram",
          "memory",
          "motherboard",
          "gpu",
          "graphics",
          "thermal",
          "paste",
          "overheating",
          "upgrade",
          "hardware",
          "bsod",
          "boot",
          "custom"
        ],
        reviews: [
          {
            userName: "Ayush Pokharel",
            rating: 5,
            comment: "PC overheating ra blue screen aawne bhyeko thiyo. Thermal paste change and cleanup is awesome.",
            date: "2026-02-11"
          }
        ]
      },
      {
        slug: "gaming-console",
        name: "Gaming Console Repair",
        shortDesc: "HDMI micro-soldering, overheating, and disc drive fixes.",
        description:
          "Specialized repair and servicing for PlayStation, Xbox, and Nintendo Switch consoles. We handle damaged HDMI ports, overheating and thermal paste or liquid metal reapplication, disc drive faults, power supply issues, and controller stick drift.",
        features: ["HDMI port micro-soldering", "Deep cleaning & thermal fix", "Disc drive & power repair"],
        image: "/bigriyo/computer/console.webp",
        startingPrice: 1200,
        rating: 4.8,
        reviewCount: 64,
        keywords: [
          "gaming console",
          "console",
          "playstation",
          "ps5",
          "ps4",
          "xbox",
          "nintendo switch",
          "hdmi",
          "hdmi port",
          "overheating",
          "thermal",
          "liquid metal",
          "disc drive",
          "power supply",
          "controller",
          "drift",
          "tech",
          "gaming",
          "servicing"
        ],
        reviews: [
          {
            userName: "Sushant Shrestha",
            rating: 5,
            comment: "PS5 ko HDMI port bacheko thiyena, micro-soldering gare pachhi crystal clear display aayo.",
            date: "2026-07-14"
          },
          {
            userName: "Pratiksha Thapa",
            rating: 4.5,
            comment:
              "Console dherai overheat bhayera shut down hunthyo, clean ra thermal fix gare pachhi ekdum smooth chha.",
            date: "2026-09-22"
          }
        ]
      },
      {
        slug: "printer",
        name: "Printer Repair",
        shortDesc: "Paper jam, roller, ink head, and toner fixes.",
        description:
          "Fix ink clogging, paper feed jams, and wireless connectivity errors across inkjet and laser printers. Our technicians declog printheads, clean paper rollers, and reset cartridges for clear, smudge-free printing.",
        features: ["Printhead declogging", "Roller cleaning/change", "Cartridge reset"],
        image: "/bigriyo/computer/printer.webp",
        startingPrice: 600,
        rating: 4.4,
        reviewCount: 41,
        keywords: [
          "printer",
          "printing",
          "inkjet",
          "laser",
          "ink",
          "toner",
          "cartridge",
          "printhead",
          "nozzle",
          "clog",
          "paper",
          "jam",
          "roller",
          "feed",
          "smudge",
          "scanner",
          "wireless",
          "wifi",
          "driver"
        ],
        reviews: [
          {
            userName: "Kamal Gautam",
            rating: 4,
            comment: "Epson printer print head clogged thiyo, saaf garera sharp print aako chha.",
            date: "2026-01-25"
          }
        ]
      },
      {
        slug: "wifi-secondary-router",
        name: "WiFi Secondary Router Repair",
        shortDesc: "Range extension, mesh config, and port setup.",
        description:
          "Extend your home WiFi range and fix dropping connections or slow speeds. We configure access points, set up range extenders and mesh networks, and update firmware for uninterrupted internet connectivity.",
        features: ["Access point configuration", "Range extender setup", "Firmware update"],
        image: "/bigriyo/computer/router.webp",
        startingPrice: 500,
        rating: 4.6,
        reviewCount: 35,
        keywords: [
          "wifi",
          "router",
          "secondary",
          "extender",
          "repeater",
          "mesh",
          "range",
          "extension",
          "network",
          "internet",
          "connectivity",
          "signal",
          "speed",
          "port",
          "lan",
          "wan",
          "firmware",
          "configuration",
          "setup"
        ],
        reviews: [
          {
            userName: "Roshan Tamrakar",
            rating: 5,
            comment: "Maha tola varai WiFi coverage puryaedinubhayo secondary router setup garera.",
            date: "2026-03-04"
          }
        ]
      },
      {
        slug: "cctv-camera",
        name: "CCTV Camera Repair",
        shortDesc: "DVR configuration, night-vision, and wiring fixes.",
        description:
          "Restore video feeds, fix DVR hard drive errors, and re-wire camera units to ensure round-the-clock security surveillance. We replace damaged BNC connectors and fix night-vision infrared failures.",
        features: ["BNC connector replacement", "DVR/NVR HDD setup", "Camera position alignment"],
        image: "/bigriyo/computer/cctv.webp",
        startingPrice: 800,
        rating: 4.8,
        reviewCount: 52,
        keywords: [
          "cctv",
          "camera",
          "surveillance",
          "security",
          "dvr",
          "nvr",
          "hdd",
          "recording",
          "playback",
          "nightvision",
          "infrared",
          "ir",
          "bnc",
          "connector",
          "wiring",
          "cable",
          "feed",
          "video",
          "alignment"
        ],
        reviews: [
          {
            userName: "Santosh आले",
            rating: 5,
            comment: "Shop ko CCTV camera no signal aairathiyo, wiring leak solve bhayo.",
            date: "2026-02-27"
          }
        ]
      },
      {
        slug: "ups",
        name: "UPS Repair",
        shortDesc: "Battery swaps and internal circuit repairs.",
        description:
          "Fix constant beeping, zero battery backup, and power trip issues in computer UPS units. We perform safe lead-acid battery replacements and repair internal inverter circuits for reliable emergency backup.",
        features: ["Lead-acid battery swap", "Inverter circuit fix", "Overload reset"],
        image: "/bigriyo/computer/ups.webp",
        startingPrice: 450,
        rating: 4.5,
        reviewCount: 27,
        keywords: [
          "ups",
          "inverter",
          "backup",
          "battery",
          "leadacid",
          "power",
          "circuit",
          "board",
          "beeping",
          "trip",
          "overload",
          "transformer",
          "fuse",
          "surge",
          "protector",
          "voltage",
          "computer",
          "electrical",
          "appliance"
        ],
        reviews: [
          {
            userName: "Rabin Thapa",
            rating: 4.5,
            comment: "UPS battery change garnubhayo quickly. Backup ramro dirachha.",
            date: "2026-01-14"
          }
        ]
      },
      {
        slug: "intercom-system",
        name: "Intercom System Repair",
        shortDesc: "Audio crackle, line fault, and extension setup.",
        description:
          "Fix apartment and office intercom lines for crystal-clear communication. We test cable lines, replace faulty receivers, and configure PBX extensions to eliminate static interference and connection drops.",
        features: ["Cable line testing", "Receiver replacement", "PBX extension setup"],
        image: "/bigriyo/computer/intercom.webp",
        startingPrice: 700,
        rating: 4.3,
        reviewCount: 16,
        keywords: [
          "intercom",
          "pbx",
          "epabx",
          "extension",
          "receiver",
          "handset",
          "telephone",
          "landline",
          "audio",
          "crackle",
          "static",
          "line",
          "wiring",
          "cable",
          "connection",
          "apartment",
          "office",
          "doorbell",
          "communication"
        ],
        reviews: [
          {
            userName: "Bishal Thapa",
            rating: 4,
            comment: "Office intercom crackling sound repair worked well.",
            date: "2026-03-15"
          }
        ]
      }
    ]
  },
  {
    slug: "electronic-items",
    name: "Electronic Items",
    description: "Entertainment systems, major home appliances, and cooling units.",
    image: "/bigriyo/electronic/thumb.webp",
    services: [
      {
        slug: "television",
        name: "Television Repair",
        shortDesc: "LED backlighting, display panel, and sound fixes.",
        description:
          "Fix black screens, missing audio, line artifacts, and HDMI board failure on LED, LCD, and Smart TVs. We replace burnt LED strips, repair power supply boards, and flash software to restore cinematic home entertainment.",
        features: ["LED strip replacement", "Power board repair", "Software flashing"],
        image: "/bigriyo/electronic/television.webp",
        startingPrice: 1200,
        rating: 4.8,
        reviewCount: 104,
        keywords: [
          "television",
          "tv",
          "smarttv",
          "led",
          "lcd",
          "oled",
          "screen",
          "display",
          "panel",
          "backlight",
          "strip",
          "sound",
          "audio",
          "hdmi",
          "motherboard",
          "power",
          "board",
          "firmware",
          "electronics"
        ],
        reviews: [
          {
            userName: "Ganesh Gurung",
            rating: 5,
            comment: "TV ma sound aawne tara picture naaawne thiyo. Backlight strip change garera daami bhayo.",
            date: "2026-02-08"
          },
          {
            userName: "Srijana Khadka",
            rating: 4.5,
            comment: "Prompt response and great service at home.",
            date: "2026-03-12"
          }
        ]
      },
      {
        slug: "washing-machine",
        name: "Washing Machine Repair",
        shortDesc: "Drum spinning, drainage pump, and board solutions.",
        description:
          "Fix front-load and top-load washers for noise, leaks, or drum rotation failure. We replace worn-out tub bearings, clear blocked drain pumps, and repair control boards to ensure spotless laundry cycles.",
        features: ["Drain pump replacement", "Belt & bearing fix", "Control board repair"],
        image: "/bigriyo/electronic/washing.webp",
        startingPrice: 1000,
        rating: 4.7,
        reviewCount: 89,
        keywords: [
          "washing",
          "machine",
          "washer",
          "laundry",
          "drum",
          "spin",
          "spinning",
          "frontload",
          "topload",
          "drain",
          "pump",
          "bearing",
          "belt",
          "pcb",
          "board",
          "leak",
          "noise",
          "tub",
          "appliance"
        ],
        reviews: [
          {
            userName: "Anju Shrestha",
            rating: 5,
            comment: "Spin cycle ma noise thiyo, bearing change gardepachhi silent bhayo.",
            date: "2026-03-07"
          }
        ]
      },
      {
        slug: "air-conditioner",
        name: "Air Conditioner Repair",
        shortDesc: "Gas refill, compressor start, and deep wet service.",
        description:
          "Complete AC maintenance including foam jet cleaning, refrigerant top-ups, and fan repairs. We troubleshoot cooling inefficiencies, fix refrigerant leaks, and service PCB circuits to ensure chilly indoor comfort during hot days.",
        features: ["Refrigerant leak fix", "PCB circuit repair", "Wet pressure washing"],
        image: "/bigriyo/electronic/ac.webp",
        startingPrice: 1500,
        rating: 4.9,
        reviewCount: 130,
        keywords: [
          "ac",
          "airconditioner",
          "cooling",
          "hvac",
          "compressor",
          "gas",
          "refrigerant",
          "refill",
          "freon",
          "leak",
          "pcb",
          "circuit",
          "fan",
          "blower",
          "coil",
          "jet",
          "cleaning",
          "servicing",
          "split"
        ],
        reviews: [
          {
            userName: "Bibek Subedi",
            rating: 5,
            comment: "AC ko jet wash and gas refilling service super quick. Cooling ekdum chilled chha.",
            date: "2026-03-19"
          }
        ]
      },
      {
        slug: "vacuum-cleaner",
        name: "Vacuum Cleaner Repair",
        shortDesc: "Suction power loss, cord retract, and motor fix.",
        description:
          "Fix overheating vacuum motors, clogged hoses, and broken roller brushes. We replace HEPA filters, overhaul suction motors, and repair automatic cord reels to restore powerful dust-removal capabilities.",
        features: ["HEPA filter change", "Suction motor overhaul", "Cord reel fix"],
        image: "/bigriyo/electronic/vacuum.webp",
        startingPrice: 600,
        rating: 4.5,
        reviewCount: 36,
        keywords: [
          "vacuum",
          "cleaner",
          "suction",
          "motor",
          "hepa",
          "filter",
          "hose",
          "clog",
          "roller",
          "brush",
          "cord",
          "reel",
          "retract",
          "dust",
          "bag",
          "canister",
          "overheating",
          "cleaning",
          "appliance"
        ],
        reviews: [
          {
            userName: "Mamta Maharjan",
            rating: 4.5,
            comment: "Suction low bhaeyko thiyo, motor overhaul garera pressure aayo.",
            date: "2026-01-18"
          }
        ]
      },
      {
        slug: "gas-geyser",
        name: "Gas Geyser Repair",
        shortDesc: "Burner, solenoid valve, and thermostat fixes.",
        description:
          "Ensure safe water heating with thorough gas leak checks, diaphragm changes, and spark repairs. Our professionals tune gas pressures and replace faulty solenoid valves to provide safe and instant hot water supply.",
        features: ["Diaphragm replacement", "Solenoid valve change", "Gas pressure tuning"],
        image: "/bigriyo/electronic/geyser.webp",
        startingPrice: 700,
        rating: 4.8,
        reviewCount: 67,
        keywords: [
          "gas",
          "geyser",
          "waterheater",
          "heater",
          "burner",
          "solenoid",
          "valve",
          "thermostat",
          "diaphragm",
          "ignition",
          "spark",
          "lighter",
          "leak",
          "pressure",
          "coil",
          "pipe",
          "hotwater",
          "lpg",
          "appliance"
        ],
        reviews: [
          {
            userName: "Shyam Sundar Sapkota",
            rating: 5,
            comment: "Gas geyser auto spark thiyo bhee leak test ni gardienu bhayo. Safety first!",
            date: "2026-02-04"
          }
        ]
      },
      {
        slug: "woofer",
        name: "Woofer and Subwoofer Repair",
        shortDesc: "Sound distortion, amplifier, and cone repair.",
        description:
          "Fix distorted bass response, dead subwoofers, and blown amplifier boards. We perform speaker cone re-foaming and repair audio input jacks to deliver deep, clean, and thunderous bass performance.",
        features: ["Speaker cone re-foaming", "Amp board component fix", "Input jack repair"],
        image: "/bigriyo/electronic/woofer.webp",
        startingPrice: 500,
        rating: 4.6,
        reviewCount: 40,
        keywords: [
          "woofer",
          "subwoofer",
          "speaker",
          "bass",
          "sound",
          "audio",
          "amplifier",
          "amp",
          "cone",
          "refoaming",
          "foam",
          "distortion",
          "jack",
          "input",
          "aux",
          "bluetooth",
          "hometheater",
          "board",
          "electronics"
        ],
        reviews: [
          {
            userName: "Subash Thapa",
            rating: 4.5,
            comment: "Woofer cone cracked thiyo, re-foaming paxi heavy bass clean suniyeko chha.",
            date: "2026-03-02"
          }
        ]
      }
    ]
  },
  {
    slug: "other",
    name: "Other Services",
    description: "General home maintenance, carpentry, plumbing, and structural repairs.",
    image: "/bigriyo/other/thumb.webp",
    services: [
      {
        slug: "water-pump",
        name: "Water Pump Repair",
        shortDesc: "Submersible, jet pump, and pressure pump service.",
        description:
          "Resolve priming issues, motor winding failures, and water delivery drops across submersible and centrifugal pumps. We thoroughly troubleshoot electrical faults, replace worn impellers, service bearings, and check capacitors to ensure reliable overhead tank filling and uninterrupted water supply for your home.",
        features: ["Impeller replacement", "Bearing grease & swap", "Capacitor check", "Motor winding inspection"],
        image: "/bigriyo/other/pump.webp",
        startingPrice: 800,
        rating: 4.8,
        reviewCount: 79,
        keywords: [
          "water",
          "pump",
          "submersible",
          "centrifugal",
          "jet",
          "pressure",
          "booster",
          "motor",
          "winding",
          "impeller",
          "bearing",
          "capacitor",
          "priming",
          "seal",
          "leak",
          "suction",
          "tank",
          "plumbing",
          "electrical"
        ],
        reviews: [
          {
            userName: "Nabin KC",
            rating: 5,
            comment: "Tanki ma pani tannai chhina, impeller swap garera pump firta chalidiyo.",
            date: "2026-03-16"
          }
        ]
      },
      {
        slug: "door",
        name: "Door & Lock Repair",
        shortDesc: "Hinge alignment, latch replacement, and wooden repair.",
        description:
          "Fix sagging doors, sticking deadbolts, and broken frame hinges. We plane and align swollen wooden doors, replace worn lock cylinders, and reinforce hinges for enhanced home security and smooth closure. Our carpenters ensure seamless locking mechanisms and noise-free movement.",
        features: ["Lock cylinder swap", "Plane & align edges", "Hinge reinforcement", "Latch & deadbolt fix"],
        image: "/bigriyo/other/door.webp",
        startingPrice: 500,
        rating: 4.6,
        reviewCount: 48,
        keywords: [
          "door",
          "lock",
          "hinge",
          "latch",
          "deadbolt",
          "cylinder",
          "key",
          "handle",
          "knob",
          "wood",
          "wooden",
          "frame",
          "alignment",
          "sagging",
          "sticking",
          "plane",
          "carpenter",
          "carpentry",
          "security"
        ],
        reviews: [
          {
            userName: "Bandana Dahal",
            rating: 4.5,
            comment: "Door lock cylinder change step by step perfectly Done.",
            date: "2026-02-22"
          }
        ]
      },
      {
        slug: "solar-panel",
        name: "Solar Panel Repair",
        shortDesc: "Cleaning, inverter link, and output diagnostics.",
        description:
          "Maximize your solar energy output with deep glass surface cleaning and comprehensive connection inspections. We check DC wiring integrity, test battery charge controllers, and verify inverter synchronization to ensure optimal power generation and long-term system efficiency.",
        features: [
          "Glass surface cleaning",
          "DC wiring inspection",
          "Inverter sync check",
          "Charge controller testing"
        ],
        image: "/bigriyo/other/solar.webp",
        startingPrice: 1000,
        rating: 4.7,
        reviewCount: 34,
        keywords: [
          "solar",
          "panel",
          "photovoltaic",
          "pv",
          "inverter",
          "battery",
          "charge",
          "controller",
          "mppt",
          "pwm",
          "dc",
          "wiring",
          "voltage",
          "output",
          "cleaning",
          "rooftop",
          "offgrid",
          "ongrid",
          "energy"
        ],
        reviews: [
          {
            userName: "Ashish Devkota",
            rating: 5,
            comment: "Solar output fast badyo, system inspect and panel clean pachhi.",
            date: "2026-01-28"
          }
        ]
      },
      {
        slug: "electric-vehicle-charger",
        name: "EV Charger Repair",
        shortDesc: "Wallbox mounting, cabling, and power fault fixes.",
        description:
          "Keep your electric vehicle charging safely with certified high-voltage cable testing, breaker upgrades, and professional wallbox mounting. We verify grounding integrity, fix communication errors between charger and EV, and ensure optimal power delivery to prevent electrical trips during fast sessions.",
        features: ["Earthing verification", "Wallbox mounting", "Breaker upgrade", "High-voltage cable test"],
        image: "/bigriyo/other/evcharger.webp",
        startingPrice: 1200,
        rating: 4.9,
        reviewCount: 21,
        keywords: [
          "ev",
          "charger",
          "electric",
          "vehicle",
          "wallbox",
          "charging",
          "station",
          "cable",
          "connector",
          "type2",
          "ccs",
          "earthing",
          "grounding",
          "breaker",
          "mcb",
          "voltage",
          "power",
          "fault",
          "installation"
        ],
        reviews: [
          {
            userName: "Prajwal Shrestha",
            rating: 5,
            comment: "Home wallbox charger issue trip bhaera basya thiyo, professional earthing fix.",
            date: "2026-03-22"
          }
        ]
      },
      {
        slug: "revolving-chair",
        name: "Revolving Chair Repair",
        shortDesc: "Hydraulic gas lift, wheel castor, and base swap.",
        description:
          "Fix sinking office chairs, broken tilt mechanisms, and squeaky bases. We replace faulty hydraulic gas lift cylinders, install smooth-gliding castor wheels, and repair broken armrests and tilt plates to restore ergonomic comfort and mobility at your workspace.",
        features: ["Hydraulic cylinder swap", "Castor wheel replacement", "Base plate repair", "Tilt mechanism fix"],
        image: "/bigriyo/other/chair.webp",
        startingPrice: 450,
        rating: 4.6,
        reviewCount: 53,
        keywords: [
          "chair",
          "revolving",
          "office",
          "swivel",
          "ergonomic",
          "hydraulic",
          "gaslift",
          "cylinder",
          "wheel",
          "castor",
          "caster",
          "base",
          "tilt",
          "mechanism",
          "armrest",
          "seat",
          "sinking",
          "squeaky",
          "furniture"
        ],
        reviews: [
          {
            userName: "Sujan Maskey",
            rating: 5,
            comment: "Chair gas lift badliya paxi aaba talai jharnai chhodiyo. Great standard.",
            date: "2026-02-17"
          }
        ]
      },
      {
        slug: "sofa",
        name: "Sofa and Couch Repair",
        shortDesc: "Cushion sagging, spring fix, and fabric renewal.",
        description:
          "Restore original comfort and elegance to your living room seating with high-density foam re-padding, webbing and spring tightening, and structural frame joint repairs. We eliminate sagging seat cushions, fix broken wooden supports, and restore firm lumbar support.",
        features: [
          "Foam re-padding",
          "Webbing & spring tightening",
          "Frame joint repair",
          "Cushion firmness adjustment"
        ],
        image: "/bigriyo/other/sofa.webp",
        startingPrice: 1500,
        rating: 4.7,
        reviewCount: 42,
        keywords: [
          "sofa",
          "couch",
          "settee",
          "cushion",
          "foam",
          "padding",
          "spring",
          "webbing",
          "upholstery",
          "fabric",
          "leather",
          "frame",
          "joint",
          "sagging",
          "seat",
          "backrest",
          "recliner",
          "livingroom",
          "furniture"
        ],
        reviews: [
          {
            userName: "Archana Pandey",
            rating: 4.5,
            comment: "Old sofa foam padding garepachhi comfortable new sofa jastai bhayo.",
            date: "2026-02-09"
          }
        ]
      },
      {
        slug: "water-tank",
        name: "Water Tank Repair",
        shortDesc: "Leak patching, sludge removal, and sanitization.",
        description:
          "Hygienic high-pressure cleaning and sludge removal combined with polyurethane leak sealing for plastic and concrete residential water tanks. We sterilize interior surfaces with anti-bacterial treatments and repair structural cracks to ensure clean and safe household water supply.",
        features: ["Vacuum sludge clearance", "UV disinfection", "Polyurethane leak seal", "Anti-bacterial coating"],
        image: "/bigriyo/other/tank.webp",
        startingPrice: 1000,
        rating: 4.8,
        reviewCount: 65,
        keywords: [
          "water",
          "tank",
          "overhead",
          "underground",
          "plastic",
          "concrete",
          "leak",
          "crack",
          "sealing",
          "polyurethane",
          "waterproofing",
          "sludge",
          "cleaning",
          "sanitization",
          "disinfection",
          "uv",
          "antibacterial",
          "hygiene",
          "plumbing"
        ],
        reviews: [
          {
            userName: "Madhav Nepal",
            rating: 5,
            comment: "Water tank cleaning and leak patch nicely done. Clear water now.",
            date: "2026-03-13"
          }
        ]
      },
      {
        slug: "commode",
        name: "Commode Repair",
        shortDesc: "Flush valve, wax ring, and seat cover replacement.",
        description:
          "Stop running toilet water, fix internal flush tank mechanisms, replace leaking wax rings, and secure loose seat hinges. Our plumbers resolve water seepage around the base, replace faulty siphon kits, and ensure clean, odor-free, and trouble-free bathroom facilities.",
        features: ["Flush kit replacement", "Wax ring reseal", "Seat hinge fix", "Base leak repair"],
        image: "/bigriyo/other/commode.webp",
        startingPrice: 500,
        rating: 4.5,
        reviewCount: 50,
        keywords: [
          "commode",
          "toilet",
          "wc",
          "flush",
          "valve",
          "tank",
          "siphon",
          "mechanism",
          "waxring",
          "seal",
          "leak",
          "seepage",
          "seat",
          "hinge",
          "bowl",
          "drain",
          "clog",
          "bathroom",
          "plumbing"
        ],
        reviews: [
          {
            userName: "Rita Silwal",
            rating: 4.5,
            comment: "Flush tank nonstop pani vagira thiyo, internal kit change garera stop bhayo.",
            date: "2026-01-21"
          }
        ]
      },
      {
        slug: "window",
        name: "Window Repair",
        shortDesc: "Sliding track, glass pane, and latch fixes.",
        description:
          "Repair aluminum, UPVC, and wooden windows for smooth sliding and quiet operation. We replace worn track rollers, seal cracked glass panes, install fresh handles and locking latches, and apply weatherstripping to eliminate drafts and rain seepage.",
        features: ["Track roller replacement", "Glass pane sealing", "Handle replacement", "Weatherstrip fitting"],
        image: "/bigriyo/other/window.webp",
        startingPrice: 400,
        rating: 4.4,
        reviewCount: 28,
        keywords: [
          "window",
          "glass",
          "pane",
          "track",
          "roller",
          "sliding",
          "hinge",
          "latch",
          "lock",
          "handle",
          "aluminum",
          "upvc",
          "wooden",
          "frame",
          "seal",
          "weatherstrip",
          "draft",
          "seepage",
          "carpentry"
        ],
        reviews: [
          {
            userName: "Tsering Sherpa",
            rating: 4,
            comment: "Sliding window track roller smooth banaidie, handle pani fresh halo.",
            date: "2026-02-16"
          }
        ]
      },
      {
        slug: "plumbing",
        name: "General Plumbing Repair",
        shortDesc: "Pipe leak fixes, tap changes, and blockage clearance.",
        description:
          "Comprehensive plumbing repairs for kitchens, bathrooms, and outdoor pipework. Our experienced plumbers fix concealed pipe leaks, install modern taps and mixer valves, clear stubborn drain blockages, and check water pressure throughout your property for a leak-free home.",
        features: ["Pipe leak repair", "Tap & mixer fitting", "Drain unblocking", "Pressure check"],
        image: "/bigriyo/other/plumbing.webp",
        startingPrice: 400,
        rating: 4.9,
        reviewCount: 160,
        keywords: [
          "plumbing",
          "pipe",
          "leak",
          "tap",
          "faucet",
          "mixer",
          "valve",
          "drain",
          "clog",
          "blockage",
          "sink",
          "basin",
          "shower",
          "bathroom",
          "kitchen",
          "water",
          "pressure",
          "sealing",
          "plumber"
        ],
        reviews: [
          {
            userName: "Rabin Bista",
            rating: 5,
            comment: "Drainage block and bathroom pipe leak fixed in less than 30 mins. Excellent work!",
            date: "2026-03-17"
          }
        ]
      },
      {
        slug: "false-ceiling",
        name: "False Ceiling Repair",
        shortDesc: "Gypsum sheet fix, crack sealing, and sagging repair.",
        description:
          "Restore damaged false ceilings caused by water leaks, physical impacts, or structural sagging. We seamlessly patch cracked gypsum boards, re-anchor loose metal grid channels, repair POP moldings, and perform precise touch-up painting for an invisible, flawless finish.",
        features: ["Crack patching", "Channel re-anchoring", "Spot painting", "POP molding fix"],
        image: "/bigriyo/other/ceiling.webp",
        startingPrice: 1200,
        rating: 4.6,
        reviewCount: 25,
        keywords: [
          "ceiling",
          "falseceiling",
          "gypsum",
          "board",
          "pop",
          "plaster",
          "sagging",
          "crack",
          "patch",
          "grid",
          "channel",
          "anchor",
          "leak",
          "waterdamage",
          "painting",
          "touchup",
          "drywall",
          "interior",
          "renovation"
        ],
        reviews: [
          {
            userName: "Hemant Thapa",
            rating: 4.5,
            comment: "Pani le false ceiling bigriyeko thiyo, gypsum patch garera daami milaidiyo.",
            date: "2026-02-07"
          }
        ]
      },
      {
        slug: "generator",
        name: "Generator Repair",
        shortDesc: "Diesel & petrol generator servicing & alternator fixes.",
        description:
          "Engine oil changing, spark plug checks, and voltage regulator adjustments for residential and commercial backup generators. We service carburetors, overhaul faulty starter motors, clean fuel injectors, and calibrate AVR units for stable, flicker-free power output.",
        features: ["Oil & filter change", "AVR replacement", "Starter motor overhaul", "Carburetor tuning"],
        image: "/bigriyo/other/generator.webp",
        startingPrice: 1500,
        rating: 4.7,
        reviewCount: 31,
        keywords: [
          "generator",
          "genset",
          "diesel",
          "petrol",
          "engine",
          "alternator",
          "avr",
          "voltage",
          "regulator",
          "carburetor",
          "injector",
          "starter",
          "motor",
          "spark",
          "plug",
          "oil",
          "filter",
          "power",
          "backup"
        ],
        reviews: [
          {
            userName: "Damber Magar",
            rating: 5,
            comment: "Petrol generator start ne bhaeko thiyena, spark plug ra oil filter change garesi smooth chalyo.",
            date: "2026-01-11"
          }
        ]
      },
      {
        slug: "lift-escalator",
        name: "Lift & Escalator Repair",
        shortDesc: "Safety inspection, motor check, and track alignment.",
        description:
          "Commercial and residential elevator and escalator maintenance and repairs. Our certified technicians execute comprehensive safety brake testing, align guide rails, calibrate door sensors, inspect control panels, and lubricate high-tension cables for smooth and safe operation.",
        features: ["Safety brake test", "Door sensor calibration", "Cable lubrication", "Rail alignment"],
        image: "/bigriyo/other/lift.webp",
        startingPrice: 3500,
        rating: 4.8,
        reviewCount: 15,
        keywords: [
          "lift",
          "elevator",
          "escalator",
          "cab",
          "cabin",
          "shaft",
          "rail",
          "guide",
          "brake",
          "sensor",
          "door",
          "cable",
          "rope",
          "pulley",
          "motor",
          "gearbox",
          "control",
          "panel",
          "safety"
        ],
        reviews: [
          {
            userName: "Rakesh Agrawal",
            rating: 5,
            comment: "Building lift door sensor and cable service was prompt and professional.",
            date: "2026-02-24"
          }
        ]
      },
      {
        slug: "treadmill",
        name: "Treadmill Repair",
        shortDesc: "Belt alignment, motor controller, and deck lubrication.",
        description:
          "Fix slipping belts, control panel error codes (E01, E02), and incline motor failures. We lubricate running decks with 100% silicone oil, replace worn drive belts, and repair motor control boards to keep your home or commercial fitness equipment performing smoothly.",
        features: [
          "Belt lubrication & tensioning",
          "Control board fix",
          "Drive belt replacement",
          "Incline motor check"
        ],
        image: "/bigriyo/other/treadmill.webp",
        startingPrice: 1000,
        rating: 4.5,
        reviewCount: 33,
        keywords: [
          "treadmill",
          "fitness",
          "gym",
          "running",
          "machine",
          "belt",
          "deck",
          "lubrication",
          "silicone",
          "tension",
          "motor",
          "incline",
          "control",
          "board",
          "pcb",
          "console",
          "error",
          "slipping",
          "cardio"
        ],
        reviews: [
          {
            userName: "Pratibha Subedi",
            rating: 4.5,
            comment: "E01 error dekhai ra thiyo, control board replace garesi treadmill thik bhayo.",
            date: "2026-03-09"
          }
        ]
      },
      {
        slug: "lawn-mower",
        name: "Lawn Mower Repair",
        shortDesc: "Blade sharpening, starter pull cord, and engine tuning.",
        description:
          "Tune up electric and petrol lawn mowers for clean cutting and peak lawn maintenance. We sharpen and balance dull cutting blades, clean clogged carburetors, replace snapped starter pull cords, and clean spark plugs for reliable engine starts.",
        features: ["Blade sharpening & balancing", "Carburetor cleaning", "Pull cord change", "Spark plug service"],
        image: "/bigriyo/other/lawnmower.webp",
        startingPrice: 700,
        rating: 4.4,
        reviewCount: 14,
        keywords: [
          "lawn",
          "mower",
          "grass",
          "cutter",
          "blade",
          "sharpening",
          "engine",
          "carburetor",
          "cord",
          "pullcord",
          "starter",
          "spark",
          "plug",
          "deck",
          "gasoline",
          "electric",
          "yard",
          "gardening",
          "maintenance"
        ],
        reviews: [
          {
            userName: "Bhola Nath Sharma",
            rating: 4,
            comment: "Lawn mower blade sharpening and carburetor clean done well.",
            date: "2026-02-01"
          }
        ]
      }
    ]
  }
];
