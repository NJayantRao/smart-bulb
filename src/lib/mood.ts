type Mood = {
  name: string;
  colors: [number, number, number][];
  dimming: [number, number]; // min, max brightness
  interval: number; // time between color changes
};

export const moods: Record<string, Mood> = {
  romantic: {
    name: "Romantic",
    colors: [
      [255, 20, 60], // Deep Rose
      [255, 60, 90], // Blush Pink
      [255, 80, 10], // Candle Amber
      [180, 20, 70], // Wine Red
      [255, 105, 180], // Soft Pink
      [255, 40, 40], // Warm Red
    ],
    dimming: [25, 50],
    interval: 3000,
  },

  horror: {
    name: "Horror",
    colors: [
      [40, 120, 20], // Sickly Green
      [120, 0, 0], // Dark Blood Red
      [70, 0, 100], // Dark Purple
      [255, 0, 0], // Sudden Red
      [10, 30, 10], // Almost Black Green
      [100, 0, 0], // Crimson
    ],
    dimming: [5, 35],
    interval: 1200,
  },

  feelGood: {
    name: "Feel Good",
    colors: [
      [255, 180, 50], // Sunshine Yellow
      [255, 100, 150], // Happy Pink
      [50, 220, 130], // Fresh Green
      [0, 200, 255], // Sky Blue
      [180, 100, 255], // Lavender
      [255, 130, 50], // Warm Orange
    ],
    dimming: [65, 90],
    interval: 2500,
  },

  party: {
    name: "Party",
    colors: [
      [255, 0, 80], // Hot Pink
      [0, 0, 255], // Electric Blue
      [0, 255, 100], // Neon Green
      [255, 0, 255], // Magenta
      [255, 180, 0], // Gold
      [0, 255, 255], // Cyan
      [150, 0, 255], // Electric Purple
    ],
    dimming: [70, 100],
    interval: 500,
  },

  focus: {
    name: "Focus",
    colors: [
      [255, 190, 110], // Warm White
      [255, 210, 160], // Soft Warm
      [180, 210, 255], // Cool Blue
      [150, 190, 255], // Soft Blue
    ],
    dimming: [65, 85],
    interval: 10000,
  },

  gaming: {
    name: "Gaming",
    colors: [
      [0, 255, 255], // Cyber Cyan
      [120, 0, 255], // Neon Purple
      [255, 0, 80], // Neon Red
      [0, 80, 255], // Deep Blue
      [255, 0, 200], // Neon Magenta
      [0, 255, 120], // Toxic Green
    ],
    dimming: [50, 90],
    interval: 1000,
  },

  sunset: {
    name: "Sunset",
    colors: [
      [255, 80, 0], // Deep Orange
      [255, 120, 30], // Sunset Orange
      [255, 70, 90], // Coral
      [180, 40, 100], // Dusk Pink
      [100, 30, 120], // Twilight Purple
      [255, 160, 60], // Golden Hour
    ],
    dimming: [35, 65],
    interval: 4000,
  },

  ocean: {
    name: "Ocean",
    colors: [
      [0, 30, 100], // Deep Ocean
      [0, 100, 200], // Ocean Blue
      [0, 180, 220], // Aqua
      [0, 220, 180], // Turquoise
      [30, 100, 180], // Sea Blue
      [0, 60, 130], // Deep Sea
    ],
    dimming: [40, 70],
    interval: 3500,
  },

  cozy: {
    name: "Cozy",
    colors: [
      [255, 140, 50], // Warm Amber
      [255, 170, 90], // Soft Orange
      [255, 120, 60], // Fireplace
      [200, 90, 40], // Wooden Brown
      [255, 190, 120], // Warm Candle
    ],
    dimming: [20, 45],
    interval: 5000,
  },

  energetic: {
    name: "Energetic",
    colors: [
      [255, 220, 0], // Bright Yellow
      [255, 70, 0], // Fiery Orange
      [0, 255, 100], // Vivid Green
      [0, 180, 255], // Bright Blue
      [255, 0, 100], // Vibrant Pink
    ],
    dimming: [75, 100],
    interval: 1500,
  },
  happy: {
    name: "Happy",
    colors: [
      [255, 220, 0], // Sunshine Yellow
      [255, 120, 50], // Bright Orange
      [255, 80, 150], // Cheerful Pink
      [100, 255, 100], // Fresh Green
      [0, 220, 255], // Sky Blue
    ],
    dimming: [75, 100],
    interval: 2200,
  },

  sad: {
    name: "Sad",
    colors: [
      [20, 40, 100], // Deep Blue
      [45, 60, 130], // Melancholic Blue
      [90, 70, 130], // Muted Violet
      [50, 80, 110], // Rainy Blue
      [100, 80, 120], // Faded Purple
    ],
    dimming: [15, 35],
    interval: 5000,
  },

  angry: {
    name: "Angry",
    colors: [
      [255, 0, 0], // Intense Red
      [180, 0, 0], // Deep Red
      [255, 50, 0], // Fiery Orange
      [120, 0, 30], // Dark Crimson
      [255, 20, 20], // Bright Scarlet
    ],
    dimming: [60, 100],
    interval: 1000,
  },

  calm: {
    name: "Calm",
    colors: [
      [100, 180, 220], // Soft Sky Blue
      [120, 200, 190], // Sea Green
      [150, 170, 220], // Soft Periwinkle
      [100, 190, 180], // Muted Teal
    ],
    dimming: [35, 55],
    interval: 5000,
  },

  anxious: {
    name: "Anxious",
    colors: [
      [100, 80, 150], // Muted Purple
      [60, 100, 120], // Grey Blue
      [120, 100, 70], // Muted Amber
      [80, 60, 110], // Dark Lavender
    ],
    dimming: [20, 40],
    interval: 3500,
  },

  excited: {
    name: "Excited",
    colors: [
      [255, 0, 100], // Hot Pink
      [255, 200, 0], // Bright Yellow
      [0, 255, 150], // Neon Green
      [0, 150, 255], // Electric Blue
      [255, 70, 0], // Orange
    ],
    dimming: [85, 100],
    interval: 700,
  },

  peaceful: {
    name: "Peaceful",
    colors: [
      [170, 210, 255], // Pale Blue
      [180, 220, 190], // Mint
      [210, 190, 255], // Lavender
      [160, 210, 210], // Soft Aqua
    ],
    dimming: [30, 50],
    interval: 6000,
  },

  lonely: {
    name: "Lonely",
    colors: [
      [20, 30, 80], // Midnight Blue
      [60, 40, 100], // Deep Violet
      [80, 50, 90], // Muted Purple
      [30, 60, 90], // Cold Blue
    ],
    dimming: [10, 25],
    interval: 6000,
  },

  nostalgic: {
    name: "Nostalgic",
    colors: [
      [255, 150, 70], // Vintage Amber
      [200, 100, 70], // Faded Terracotta
      [180, 120, 100], // Sepia
      [230, 160, 100], // Old Photograph
      [150, 90, 110], // Dusty Rose
    ],
    dimming: [30, 50],
    interval: 5000,
  },

  sleepy: {
    name: "Sleepy",
    colors: [
      [255, 100, 30], // Dim Amber
      [180, 60, 20], // Deep Warm Orange
      [120, 40, 30], // Soft Terracotta
      [100, 30, 20], // Dark Red
    ],
    dimming: [5, 20],
    interval: 8000,
  },

  stressed: {
    name: "Stressed",
    colors: [
      [80, 100, 130], // Muted Blue
      [100, 130, 120], // Desaturated Teal
      [90, 80, 130], // Soft Purple
      [120, 110, 90], // Muted Warm Grey
    ],
    dimming: [20, 40],
    interval: 6000,
  },

  confident: {
    name: "Confident",
    colors: [
      [255, 170, 0], // Royal Gold
      [255, 80, 20], // Bold Orange
      [180, 0, 100], // Rich Magenta
      [100, 0, 180], // Royal Purple
    ],
    dimming: [65, 90],
    interval: 2500,
  },

  curious: {
    name: "Curious",
    colors: [
      [0, 180, 255], // Electric Blue
      [100, 0, 255], // Violet
      [0, 255, 180], // Turquoise
      [255, 180, 0], // Amber
      [180, 0, 255], // Purple
    ],
    dimming: [50, 80],
    interval: 2000,
  },

  grateful: {
    name: "Grateful",
    colors: [
      [255, 190, 100], // Warm Gold
      [255, 160, 120], // Peach
      [255, 210, 150], // Soft Golden Light
      [200, 160, 120], // Warm Beige
    ],
    dimming: [45, 65],
    interval: 5000,
  },
};
