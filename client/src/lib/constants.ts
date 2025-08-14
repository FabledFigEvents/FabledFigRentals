export const BUSINESS_INFO = {
  name: "Fabled Fig Event Rentals",
  phone: "(512) 518-8400",
  email: "fabledfigevents@gmail.com",
  tagline: "Transform Your Special Moments Into Unforgettable Memories",
  subtitle: "Premium event rentals serving Austin and surrounding areas. From intimate gatherings to grand celebrations, we provide everything you need to create the perfect atmosphere.",
};

export const SERVICE_AREAS = [
  "Austin",
  "Round Rock", 
  "Cedar Park",
  "Georgetown",
  "Pflugerville",
  "Lakeway",
  "Leander",
  "Dripping Springs",
  "Bee Cave",
  "Kyle",
  "Buda",
  "& More!"
];

export const RENTAL_CATEGORIES = {
  tables: {
    title: "Tables",
    description: "Round, rectangular, and cocktail tables in various sizes. Perfect for dining, displays, or gathering spaces.",
    image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    items: [
      { name: "60\" Round Tables", price: 12 },
      { name: "8' Rectangular Tables", price: 10 },
      { name: "Cocktail Tables", price: 15 }
    ]
  },
  chairs: {
    title: "Chairs",
    description: "Chiavari chairs, cross-back chairs, and lounge seating. Comfortable and stylish options for every occasion.",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    items: [
      { name: "Chiavari Chairs", price: 3.50 },
      { name: "Cross-Back Chairs", price: 4 },
      { name: "Lounge Furniture", price: 25 }
    ]
  },
  tents: {
    title: "Tents & Canopies",
    description: "Frame tents, pole tents, and market umbrellas. Weather protection that doesn't compromise on style.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    items: [
      { name: "20x30 Frame Tent", price: 350 },
      { name: "40x60 Pole Tent", price: 750 },
      { name: "Market Umbrellas", price: 35 }
    ]
  },
  photoBooths: {
    title: "Photo Booths", 
    description: "Professional photo booth setups with backdrops and props. Create lasting memories for your guests.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    items: [
      { name: "Standard Photo Booth", price: 200 },
      { name: "Premium Package", price: 350 },
      { name: "Backdrop Options", price: 75 }
    ]
  },
  decor: {
    title: "Décor & Arches",
    description: "Ceremony arches, chuppahs, and decorative elements. Beautiful focal points for your special moments.",
    image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    items: [
      { name: "Wedding Arches", price: 150 },
      { name: "Chuppah Frames", price: 125 },
      { name: "Decorative Columns", price: 45 }
    ]
  },
  lighting: {
    title: "Lighting",
    description: "String lights, uplighting, and dance lighting. Set the perfect mood and ambiance for your event.",
    image: "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    items: [
      { name: "String Light Canopies", price: 200 },
      { name: "LED Uplighting", price: 15, unit: "per light" },
      { name: "Dance Floor Lighting", price: 300 }
    ]
  }
};

export const FAQ_ITEMS = [
  {
    question: "How far in advance should I book?",
    answer: "We recommend booking 2-4 weeks in advance, especially for peak season events (spring and fall)."
  },
  {
    question: "Do you include delivery and setup?",
    answer: "Yes! All rentals include professional delivery, setup, and post-event breakdown within our service area."
  },
  {
    question: "What's included in the rental price?",
    answer: "Rental prices include cleaning, delivery, setup, and breakdown. Additional fees may apply for locations outside our standard service area."
  }
];

export const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
    alt: "Garden wedding reception",
    title: "Garden Wedding",
    description: "Round tables • Chiavari chairs • String lights"
  },
  {
    src: "https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
    alt: "Rustic outdoor reception",
    title: "Rustic Reception", 
    description: "Farm tables • Cross-back chairs • Market lights"
  },
  {
    src: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
    alt: "Ballroom wedding setup",
    title: "Ballroom Elegance",
    description: "Round tables • Gold chairs • Uplighting"
  },
  {
    src: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
    alt: "Wedding ceremony arch",
    title: "Ceremony Arch",
    description: "Wooden arch • Floral arrangements • Aisle decor"
  },
  {
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
    alt: "Tent reception setup",
    title: "Tented Reception",
    description: "Frame tent • Mixed seating • Ambient lighting"
  },
  {
    src: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
    alt: "Corporate event setup",
    title: "Corporate Event",
    description: "Cocktail tables • Lounge furniture • Modern styling"
  }
];
