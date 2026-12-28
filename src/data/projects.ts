import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "drive-hub",
    index: "01",
    title: "Drive Hub",
    category: "Automotive / Car Rental",
    tagline: "A modern Pakistan car rental platform built around verified fleets.",
    summary:
      "Discover rental fleets by city, compare vehicle categories and manage bookings across a multi-tenant car rental platform.",
    overview:
      "Drive Hub helps people discover verified rental fleets in Pakistan. Browse vehicles by city and category, compare pricing and use the booking experience, with Firebase Authentication and Cloud Firestore supporting its multi-tenant architecture.",
    technologies: ["Firebase Authentication", "Cloud Firestore"],
    goals: [
      "Bring city-based vehicle discovery, rental fleet browsing, pricing and booking management together in one platform.",
    ],
    features: [
      "Vehicle categories",
      "City-based search",
      "Rental fleet discovery",
      "Booking functionality",
      "Multi-tenant architecture",
      "Firebase Authentication and Cloud Firestore",
    ],
    highlights: [],
    visual: "dashboard",
    accent: "#B91C1C",
    liveUrl: "https://drive-hub-xrw3.vercel.app/",
    alternateUrls: ["https://drive-hub-2p95.vercel.app/"],
    githubUrl: null,
    coverImage: "/projects/drive-hub.png",
    featured: true,
  },
  {
    slug: "sign-in-page",
    index: "02",
    title: "Sign In Page",
    category: "Authentication / UI Design",
    tagline: "A social-inspired welcome and account creation experience.",
    summary:
      "A responsive authentication interface centered on a social-style welcome, registration and sign-in experience.",
    overview:
      "Sign In Page presents account creation and sign-in in a social-inspired interface. Its split-screen composition pairs a welcoming introduction with a focused, responsive account form.",
    technologies: [],
    goals: [
      "Make account registration, password confirmation and the welcome experience accessible in a responsive authentication layout.",
    ],
    features: [
      "User registration",
      "Sign-in interface",
      "Password confirmation",
      "Welcome experience",
      "Responsive authentication layout",
    ],
    highlights: [],
    visual: "dashboard",
    accent: "#8B5CF6",
    liveUrl: "https://sign-in-page-three-green.vercel.app/",
    githubUrl: null,
    coverImage: "/projects/sign-in-page.png",
  },
  {
    slug: "weather-today",
    index: "03",
    title: "Weather Today",
    category: "Weather Application",
    tagline: "A live weather companion with city search and flexible units.",
    summary:
      "Look up a city, explore current weather information and switch between Celsius and Fahrenheit, powered by Open-Meteo.",
    overview:
      "Weather Today is a weather application powered by Open-Meteo. Visitors can search for a city, review weather information and choose Celsius or Fahrenheit.",
    technologies: ["Open-Meteo"],
    goals: [
      "Make city weather lookups easy to scan and let visitors choose their preferred temperature unit.",
    ],
    features: [
      "City search",
      "Weather information",
      "Celsius/Fahrenheit switching",
      "Open-Meteo API integration",
    ],
    highlights: [],
    visual: "time",
    accent: "#0EA5E9",
    liveUrl: "https://weather-today-tan.vercel.app/",
    githubUrl: null,
    coverImage: "/projects/weather-today.png",
  },
  {
    slug: "knowledge-quiz",
    index: "04",
    title: "Knowledge Quiz",
    category: "Education / Interactive Application",
    tagline: "A 1,197-question challenge across eight categories and three levels.",
    summary:
      "Choose a category and difficulty, race the timer, and see your score in an interactive knowledge-testing platform.",
    overview:
      "Knowledge Quiz is an interactive knowledge-testing platform with 1,197 questions across eight categories. Visitors can choose Beginner, Intermediate or Advanced difficulty, answer timed questions and review their quiz results.",
    technologies: [],
    goals: [
      "Give visitors a clear way to choose a category and difficulty, play a timed quiz and review the result.",
    ],
    features: [
      "1,197 questions",
      "Eight categories",
      "Beginner, Intermediate and Advanced levels",
      "Timed questions",
      "Scoring system",
      "Quiz results",
    ],
    highlights: [],
    visual: "quiz",
    accent: "#06D6F5",
    liveUrl: "https://knowledge-quiz-seven.vercel.app/",
    githubUrl: null,
    coverImage: "/projects/knowledge-quiz.png",
  },
  {
    slug: "formulaforge",
    index: "05",
    title: "FormulaForge",
    category: "Productivity / Scientific Calculator",
    tagline: "An offline-first calculator and formula reference for everyday study.",
    summary:
      "Switch between calculator, math, physics and chemistry modes, with calculation history, memory functions and 45 formula references.",
    overview:
      "FormulaForge brings calculator tools and a formula reference together in an offline-first application. It includes normal calculator, math, physics and chemistry modes, calculation history, memory functions, 45 formula references, theme switching and PWA offline support.",
    technologies: [],
    goals: [
      "Bring calculation tools and a multi-subject formula reference together in an application that supports offline use.",
    ],
    features: [
      "Normal calculator",
      "Math mode",
      "Physics mode",
      "Chemistry mode",
      "Calculation history",
      "Memory functions",
      "45 formula references",
      "Dark/light theme",
      "PWA offline support",
    ],
    highlights: [],
    visual: "calculator",
    accent: "#10B981",
    liveUrl: "https://formula-forge-taupe.vercel.app/",
    githubUrl: null,
    coverImage: "/projects/formulaforge.png",
  },
  {
    slug: "watch-house",
    index: "06",
    title: "Watch House",
    category: "E-commerce / Luxury Watches",
    tagline: "A considered storefront for discovering premium watches.",
    summary:
      "Explore watch collections, browse featured pieces and narrow the catalog by product category, brand and search.",
    overview:
      "Watch House is a watch discovery and shopping experience built around curated collections, product categories, search and filtering, featured watches and brand discovery. It also includes an admin interface.",
    technologies: [],
    goals: [
      "Help shoppers discover watches through collections, product categories, search and brand browsing.",
    ],
    features: [
      "Watch collections",
      "Product categories",
      "Search and filtering",
      "Featured watches",
      "Brand discovery",
      "Admin interface",
    ],
    highlights: [],
    visual: "time",
    accent: "#B77932",
    liveUrl: "https://watch-house-hal7.vercel.app/",
    githubUrl: null,
    coverImage: "/projects/watch-house.png",
  },
  {
    slug: "mobilestore",
    index: "07",
    title: "MobileStore",
    category: "E-commerce / Smartphone Comparison",
    tagline: "Compare smartphone specifications and market rates in one place.",
    summary:
      "Search phones, filter by brand and budget, compare specifications, cameras and benchmarks, and switch between six currencies.",
    overview:
      "MobileStore is a smartphone specification and market-rate comparison platform. Visitors can search and filter phones, view technical specifications and benchmark information, compare cameras side by side and browse rates in six international currencies. The platform also includes an admin dashboard.",
    technologies: [],
    goals: [
      "Make smartphone research easier by bringing market rates, technical specifications and side-by-side comparison together.",
    ],
    features: [
      "Smartphone search",
      "Brand filters",
      "Six international currencies",
      "Budget filtering",
      "Technical specifications",
      "Benchmark information",
      "Camera comparisons",
      "Side-by-side product comparison",
      "Admin dashboard",
    ],
    highlights: [],
    visual: "dashboard",
    accent: "#38BDF8",
    liveUrl: "https://mobile-store-2.vercel.app/",
    githubUrl: null,
    coverImage: "/projects/mobilestore.png",
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  return projects.find((project) => project.slug === slug);
}

export function getProjectNeighbours(slug: string): {
  previous: Project;
  next: Project;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  const length = projects.length;
  const previous = projects[(index - 1 + length) % length];
  const next = projects[(index + 1) % length];
  return { previous, next };
}
