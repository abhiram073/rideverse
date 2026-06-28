export const bikeData = {
  name: "2026 Triumph Street Triple RS 765",
  shortName: "STREET TRIPLE RS 765",
  tagline: "Pure Performance. Untamed.",
  description: "The pinnacle of the Street Triple range. Built for riders who demand more. Unrivalled performance, aggressive styling, and track-ready technology.",
  price: "$12,595",
  priceNote: "* MSRP varies by market. Excludes taxes and destination charges.",
  
  engine: {
    type: "Liquid-cooled, 12 valve, DOHC, inline 3-cylinder",
    capacity: "765 cc",
    power: {
      ps: 130,
      hp: 128,
      kw: 95.6,
      rpm: 12000,
    },
    torque: {
      nm: 80,
      rpm: 9500,
    },
    weight: {
      wet: 188,
      unit: "kg",
    },
    fuelCapacity: "15 litres",
    seatHeight: "836 mm",
  },

  electronics: {
    display: "5-inch Full Color TFT, Angle adjustable",
    features: [
      "Lap timer",
      "Bluetooth ready",
      "My Triumph Connectivity",
      "Ride By Wire",
      "Slip Assist Clutch",
      "Cornering ABS",
      "Cornering Traction Control",
      "Front Wheel Lift Control",
      "IMU (Inertial Measurement Unit)"
    ]
  },

  rideModes: [
    { name: "Rain", description: "Reduced power (100PS) with maximum ABS and Traction Control intervention." },
    { name: "Road", description: "Full power with optimal ABS and Traction Control for daily riding." },
    { name: "Sport", description: "Full power, sharper throttle response, reduced Traction Control intervention." },
    { name: "Track", description: "Track-focused throttle map, minimal Traction Control, track-specific ABS." },
  ],

  brakes: {
    front: "Twin 310 mm floating discs, Brembo Stylema radial monobloc calipers, Brembo MCS radial master cylinder",
    rear: "220 mm disc, Cornering ABS"
  },

  suspension: {
    front: "Showa 41 mm USD Big Piston Fork, Fully Adjustable",
    rear: "Öhlins STX40 piggyback monoshock, Fully Adjustable"
  },

  quickShifter: "Triumph Shift Assist (Up and Down)",

  colors: [
    { name: "Phantom Black", hex: "#1A1A1A" },
    { name: "Carnival Red", hex: "#B30000" },
    { name: "Cosmic Yellow", hex: "#F6B400" },
  ],
};
