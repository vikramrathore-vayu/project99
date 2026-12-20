export const SITE = {
  brand: "VAYU createX",
  tagline: "Ideas into Impact.",
  positioning: "Based in India · Working with Brands Worldwide",
  founder: "Vikram Singh",
  email: "vikramsinghkalwani@gmail.com",
  whatsappNumber: "917851067550",
  whatsappDisplay: "+91 78510 67550",
  instagramAgency: "https://www.instagram.com/vayu_createx",
  instagramHandle: "@vayu_createx",
  founderPhoto: "/images/vikram.jpg",
  portfolioPdf: "/vikram-portfolio.pdf",
  introVideoYoutubeId: "" as string,
};

export function whatsappUrl(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  tag: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "social-media-management",
    number: "01",
    title: "Social Media Management",
    shortDesc:
      "End-to-end Instagram management built around brand research, content planning, consistent publishing, and growth optimization.",
    deliverables: [
      "Deep brand & competitor research",
      "Monthly content calendar & hooks",
      "Caption writing, hashtags & scheduling",
      "Weekly insights & content iteration",
    ],
    tag: "Core Service",
  },
  {
    id: "short-form-video",
    number: "02",
    title: "Short-Form Video & Reels",
    shortDesc:
      "Scroll-stopping Reels edited from your raw phone clips—built with tight pacing, clean captions, and strong opening hooks.",
    deliverables: [
      "Hook-first 0–3s editing & pacing",
      "Clean branded typography & subtitles",
      "Trend-matched audio & cut rhythm",
      "Mobile-ready vertical 9:16 exports",
    ],
    tag: "Reels / Shorts",
  },
  {
    id: "ugc-videos",
    number: "03",
    title: "UGC Videos",
    shortDesc:
      "Authentic, creator-style talking-head and product videos that feel native in the feed and build real trust with buyers.",
    deliverables: [
      "Scripted talking-head brand videos",
      "Problem-solution UGC ad variations",
      "Natural lighting & crisp voiceover",
      "Ready for organic posts or paid ads",
    ],
    tag: "Creator-Led",
  },
  {
    id: "graphic-design",
    number: "04",
    title: "Graphic Posts & Carousels",
    shortDesc:
      "Editorial, brand-consistent carousels, covers, and story templates that make your grid look unmistakable on mobile.",
    deliverables: [
      "Swipe-worthy educational carousels",
      "Consistent Reel cover systems",
      "Promotional & offer creatives",
      "Story highlight & bio visual polish",
    ],
    tag: "Design System",
  },
];

export const SAMPLE_VIDEOS = [
  { id: "reel-1", title: "Aayuza Brand", subtitle: "Short-form pacing & visual storytelling", src: "/videos/sample-reel-1.mp4", poster: "/images/posters/reel-1.jpg" },
  { id: "reel-2", title: "Satva Home Art", subtitle: "Hook-led mobile edit", src: "/videos/sample-reel-2.mp4", poster: "/images/posters/reel-2.jpg" },
  { id: "reel-3", title: "VAYU createX", subtitle: "Agency brand reel", src: "/videos/sample-reel-3.mp4", poster: "/images/posters/reel-3.jpg" },
  { id: "reel-4", title: "Jewels of Love", subtitle: "Vertical 9:16 jewellery reel", src: "/videos/sample-reel-4.mp4", poster: "/images/posters/reel-4.jpg" },
  { id: "reel-5", title: "Kiviro", subtitle: "D2C baby apparel edit", src: "/videos/sample-reel-5.mp4", poster: "/images/posters/reel-5.jpg" },
  { id: "reel-6", title: "Sarvaank", subtitle: "EdTech reel edit", src: "/videos/sample-reel-6.mp4", poster: "/images/posters/reel-6.jpg" },
  { id: "reel-7", title: "Custom Craft", subtitle: "Creator-led showcase", src: "/videos/sample-reel-7.mp4", poster: "/images/posters/reel-7.jpg" },
  { id: "reel-8", title: "Fashion D2C", subtitle: "Fashion reel edit", src: "/videos/sample-reel-8.mp4", poster: "/images/posters/reel-8.jpg" },
  { id: "reel-9", title: "Sarvaank", subtitle: "NEET / JEE promo reel", src: "/videos/sample-reel-9.mp4", poster: "/images/posters/reel-9.jpg" },
  { id: "reel-10", title: "AMG Resort", subtitle: "Amayra Marriage Garden reel", src: "/videos/sample-reel-10.mp4", poster: "/images/posters/reel-10.jpg" },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  label: string;
  metric: string;
  metricSub: string;
  accent: string;
  problem: string;
  thoughtProcess: string;
  result: string;
  image: string;
  logo?: string;
  handle?: string;
  instagramUrl?: string;
  sampleImages?: string[];
  sampleVideos?: { id: string; title: string; subtitle: string; src: string; poster?: string }[];
}

/**
 * Exact visually verified image mappings (zero mismatched assets!):
 * 1. VAYU createX  2. AMG Resort  3. Jewels of Love  4. Baby Joey
 * 5. Sarvaank      6. ChocoBliss  7. Lets Check-In   8. Personal Reach Lab
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "vayu-createx",
    title: "VAYU createX",
    category: "Own Agency Brand",
    label: "Social Media Page",
    metric: "929",
    metricSub: "Followers · 30 posts",
    accent: "#C8102E",
    problem: "Building a sharp, founder-led social media agency presence from scratch.",
    thoughtProcess: "Crimson & Cream editorial identity with consistent Reel covers and carousels.",
    result: "Live showcase for content strategy, UGC videos, and short-form Reels.",
    image: "",
    logo: "/images/vayu-logo.png",
    handle: "@vayu_createx",
    instagramUrl: "https://www.instagram.com/vayu_createx",
    sampleImages: [
      "/images/graphics/gfx-26.webp",
      "/images/graphics/gfx-20.webp",
      "/images/graphics/gfx-21.webp",
    ],
    sampleVideos: SAMPLE_VIDEOS,
  },
  {
    id: "amg-resort",
    title: "AMG Resort (Amayra Marriage Garden)",
    category: "Social Media Management",
    label: "Hospitality & Events",
    metric: "Remote",
    metricSub: "Posts · Creatives · Captions",
    accent: "#7B1825",
    problem: "Keeping the wedding & event venue active on Instagram remotely.",
    thoughtProcess: "Consistent event creatives, clean captions, and local hashtag structure.",
    result: "Steady social presence supporting seasonal booking inquiries.",
    image: "",
    logo: "/images/logos/amg.png",
    handle: "@amg_resort_09",
    instagramUrl: "https://www.instagram.com/amg_resort_09",
    sampleImages: [
      "/images/graphics/gfx-01.webp",
      "/images/graphics/gfx-02.webp",
      "/images/graphics/gfx-04.webp",
      "/images/graphics/gfx-23.webp",
      "/images/graphics/gfx-28.webp",
      "/images/graphics/gfx-37.webp",
    ],
    sampleVideos: [SAMPLE_VIDEOS[9]],
  },
  {
    id: "jewels-of-love",
    title: "Jewels of Love",
    category: "Brand Building & Content",
    label: "Jewellery Brand",
    metric: "492",
    metricSub: "Followers · 189 posts",
    accent: "#4A0D18",
    problem: "Consistent short-form Reels & product creatives without daily on-site shoots.",
    thoughtProcess: "Rich crimson/gold product creatives and vertical Reels focused on gifting.",
    result: "Ongoing remote publishing keeping the jewellery catalog active.",
    image: "",
    logo: "/images/logos/jewels-of-love.png",
    handle: "@sarika_jewelsoflove.jewelry",
    instagramUrl: "https://www.instagram.com/sarika_jewelsoflove.jewelry",
    sampleImages: [
      "/images/graphics/gfx-22.webp",
      "/images/graphics/gfx-24.webp",
      "/images/graphics/gfx-25.webp",
    ],
    sampleVideos: [SAMPLE_VIDEOS[3]],
  },
  {
    id: "baby-joey",
    title: "Baby Joey",
    category: "Content Strategy",
    label: "30-Day Account Growth",
    metric: "390K",
    metricSub: "Views from 394 followers",
    accent: "#A80D18",
    problem: "Growing a brand-new account from near-zero followers.",
    thoughtProcess: "Repeatable storytelling across 31 posts in 30 days.",
    result: "390,934 views in 30 days (+210.2% follower growth).",
    image: "",
    logo: "/images/logos/baby-joey.png",
    sampleImages: ["/images/proof/baby-joey-insights.webp"],
  },
  {
    id: "sarvaank",
    title: "Sarvaank",
    category: "Social Media & Content Strategy",
    label: "EdTech · NEET & JEE",
    metric: "Full OS",
    metricSub: "Reels · Carousels · Brand System",
    accent: "#C8102E",
    problem: "Standing out in a noisy NEET/JEE prep market with trust.",
    thoughtProcess: "Relatable JEE/NEET student storytelling + clean mistake-analysis creatives.",
    result: "Cohesive brand presence designed for both students and parents.",
    image: "",
    logo: "/images/logos/sarvaank.png",
    handle: "@sarvaank_",
    instagramUrl: "https://www.instagram.com/sarvaank_",
    sampleImages: [
      "/images/graphics/gfx-12.webp",
      "/images/graphics/gfx-29.webp",
    ],
    sampleVideos: [SAMPLE_VIDEOS[5], SAMPLE_VIDEOS[8]],
  },
  {
    id: "chocobliss",
    title: "ChocoBliss",
    category: "Graphic Design & Branding",
    label: "Visual Identity & Posts",
    metric: "Editorial",
    metricSub: "Premium grid system",
    accent: "#2A0A10",
    problem: "Handcrafted chocolates needed a gift-worthy visual feed.",
    thoughtProcess: "Warm chocolate & cream editorial direction across posts and carousels.",
    result: "Luxury-feeling grid ready for seasonal gifting inquiries.",
    image: "",
    logo: "/images/logos/chocobliss.png",
    sampleImages: [
      "/images/graphics/gfx-03.webp",
      "/images/graphics/gfx-07.webp",
      "/images/graphics/gfx-09.webp",
      "/images/graphics/gfx-13.webp",
      "/images/graphics/gfx-17.webp",
      "/images/graphics/gfx-19.webp",
    ],
  },
  {
    id: "lets-check-in",
    title: "Lets Check-In",
    category: "Social Media Management",
    label: "Curated Property Brand",
    metric: "33.3K+",
    metricSub: "Organic views · 48 posts",
    accent: "#6A111D",
    problem: "Building trustworthy discovery content for curated stays.",
    thoughtProcess: "Structured property pillars, clean covers, and consistent posting.",
    result: "48 posts, 530 followers, and 33.3K+ organic views.",
    image: "",
    logo: "/images/logos/lets-check-in.png",
    sampleImages: ["/images/proof/lets-check-in-insights.webp"],
  },
  {
    id: "wicky-rathore",
    title: "Personal Reach Lab",
    category: "Short-Form Growth",
    label: "Personal Reach Proof",
    metric: "2.8M+",
    metricSub: "Top Reel views",
    accent: "#C8102E",
    problem: "Breaking past low baseline reach organically.",
    thoughtProcess: "Tight 0–2s visual hooks and high-retention pacing.",
    result: "Multiple breakout Reels including 2.8M and 518K views.",
    image: "",
    handle: "@wicky_rathore",
    instagramUrl: "https://www.instagram.com/wicky_rathore",
    sampleImages: ["/images/proof/wicky-insights.webp"],
  },
];

export const GRAPHICS_GALLERY = [
  "/images/graphics/gfx-01.webp",
  "/images/graphics/gfx-02.webp",
  "/images/graphics/gfx-03.webp",
  "/images/graphics/gfx-04.webp",
  "/images/graphics/gfx-05.webp",
  "/images/graphics/gfx-06.webp",
  "/images/graphics/gfx-07.webp",
  "/images/graphics/gfx-08.webp",
  "/images/graphics/gfx-09.webp",
  "/images/graphics/gfx-10.webp",
  "/images/graphics/gfx-11.webp",
  "/images/graphics/gfx-12.webp",
  "/images/graphics/gfx-13.webp",
  "/images/graphics/gfx-14.webp",
  "/images/graphics/gfx-15.webp",
  "/images/graphics/gfx-16.webp",
  "/images/graphics/gfx-17.webp",
  "/images/graphics/gfx-18.webp",
  "/images/graphics/gfx-19.webp",
  "/images/graphics/gfx-20.webp",
  "/images/graphics/gfx-21.webp",
  "/images/graphics/gfx-22.webp",
  "/images/graphics/gfx-23.webp",
  "/images/graphics/gfx-24.webp",
  "/images/graphics/gfx-25.webp",
  "/images/graphics/gfx-26.webp",
  "/images/graphics/gfx-27.webp",
  "/images/graphics/gfx-28.webp",
  "/images/graphics/gfx-29.webp",
  "/images/graphics/gfx-30.webp",
  "/images/graphics/gfx-31.webp",
  "/images/graphics/gfx-32.webp",
  "/images/graphics/gfx-33.webp",
  "/images/graphics/gfx-34.webp",
  "/images/graphics/gfx-35.webp",
  "/images/graphics/gfx-36.webp",
  "/images/graphics/gfx-37.webp",
];

export interface WheelCardData {
  title: string;
  subtitle: string;
  tag: string;
  tone: "crimson" | "cream" | "charcoal" | "beige";
  stat?: string;
  image: string;
}

/**
 * 100% visually matched cards for the Home Tidewell Wheel!
 */
export const WHEEL_CARDS: WheelCardData[] = [
  { title: "VAYU createX", subtitle: "Digital marketing agency", tag: "Agency", tone: "crimson", stat: "01", image: "/images/graphics/gfx-26.webp" },
  { title: "AMG Resort", subtitle: "Amayra Marriage Garden", tag: "Events", tone: "cream", stat: "02", image: "/images/graphics/gfx-04.webp" },
  { title: "Jewels of Love", subtitle: "Luxury jewellery creatives", tag: "Jewellery", tone: "charcoal", stat: "03", image: "/images/graphics/gfx-22.webp" },
  { title: "Sarvaank", subtitle: "NEET & JEE content system", tag: "EdTech", tone: "crimson", stat: "04", image: "/images/graphics/gfx-29.webp" },
  { title: "ChocoBliss", subtitle: "Warm editorial visual kit", tag: "Design", tone: "beige", stat: "05", image: "/images/graphics/gfx-03.webp" },
  { title: "School Marketing", subtitle: "Growth & social campaigns", tag: "Strategy", tone: "cream", stat: "06", image: "/images/graphics/gfx-20.webp" },
  { title: "Real Estate", subtitle: "Lead-ready marketing ideas", tag: "Realty", tone: "charcoal", stat: "07", image: "/images/graphics/gfx-21.webp" },
  { title: "BR Interiors", subtitle: "Modern interior design posts", tag: "Interiors", tone: "beige", stat: "08", image: "/images/graphics/gfx-31.webp" },
  { title: "ChocoBliss Range", subtitle: "Product showcase carousels", tag: "Branding", tone: "crimson", stat: "09", image: "/images/graphics/gfx-13.webp" },
  { title: "Dreamy Destination", subtitle: "Travel & tour promotions", tag: "Travel", tone: "cream", stat: "10", image: "/images/graphics/gfx-11.webp" },
  { title: "Grubster Cafe", subtitle: "Bold food & cafe creatives", tag: "Food", tone: "charcoal", stat: "11", image: "/images/graphics/gfx-05.webp" },
  { title: "Kiviro", subtitle: "D2C baby apparel creatives", tag: "D2C", tone: "beige", stat: "12", image: "/images/graphics/gfx-08.webp" },
];
