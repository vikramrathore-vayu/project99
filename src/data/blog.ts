export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  sections: { heading: string; body: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-social-media-management-brings-clients",
    title: "How Social Media Management Actually Brings Clients (Not Just Likes)",
    excerpt:
      "Most brands post randomly and wonder why inquiries never arrive. Here is the exact 4-part system that turns Instagram attention into real messages and bookings.",
    category: "Strategy",
    readTime: "4 min read",
    date: "2026-12-20",
    sections: [
      {
        heading: "1. Likes don't pay bills — trust does",
        body: "A viral meme gets views from people who will never buy from you. Real social media management focuses on showing prospective buyers what you do, how you work, and why they can trust you before they ever send a DM.",
      },
      {
        heading: "2. Research before posting",
        body: "Before creating a single graphic or Reel, we study competitor gaps, real customer objections, and the exact words buyers use when they ask for a quote. Every post answers a real buying question.",
      },
      {
        heading: "3. Consistent short-form proof",
        body: "Posting 2–4 strong, hook-first Reels and clean editorial carousels every week keeps your brand top-of-mind. People rarely buy on the first view—they buy after seeing consistent proof 4–6 times.",
      },
      {
        heading: "4. Friction-free call to action",
        body: "Every profile needs one clear next step: a direct WhatsApp link, simple inquiry form, or DM keyword. When someone is ready to buy, making it effortless to message you is what converts attention into clients.",
      },
    ],
  },
  {
    slug: "how-to-edit-talking-head-reels-that-hold-attention",
    title: "How to Edit Talking-Head Reels That Actually Hold Attention",
    excerpt:
      "Great lighting helps, but retention is won in the editing timeline. Five practical rules VAYU createX uses on every short-form edit.",
    category: "Video Editing",
    readTime: "3 min read",
    date: "2026-12-20",
    sections: [
      {
        heading: "1. Cut the dead air in the first 2 seconds",
        body: "Never start with 'Hey guys, welcome back.' Start straight on the strongest claim, question, or visual result. Viewers decide whether to keep watching in under two seconds.",
      },
      {
        heading: "2. Keep captions readable on small phones",
        body: "Use high-contrast, clean sans-serif captions centered in the safe zone (above Instagram's caption overlay and below the top edge). Highlight only 1–2 power words per line.",
      },
      {
        heading: "3. Change something visually every 3–4 seconds",
        body: "A subtle zoom-in, clean text pop, or B-roll cutaway resets viewer attention without feeling chaotic or over-edited.",
      },
      {
        heading: "4. Clean audio beats expensive cameras",
        body: "People forgive average phone footage immediately—they swipe away from echoing or muffled audio instantly. Always tighten voice clarity and balance background music well below speech.",
      },
    ],
  },
];

export const FAQS = [
  {
    q: "What is Vayu Createx?",
    a: "Vayu Createx is a remote social media marketing and creative agency based in Jaipur, Rajasthan, India. It helps brands worldwide grow online through organic Instagram management, short-form Reels production, authentic UGC videos, content calendars, branding, and graphic design.",
  },
  {
    q: "Who founded Vayu Createx?",
    a: "Vayu Createx was founded by Vikram Singh, a social media strategist and content creator based in Jaipur, India. Clients work directly with the founder on strategy, scripting, editing, and publishing.",
  },
  {
    q: "What services does Vayu Createx offer?",
    a: "Our core focus is Social Media Management (brand research, strategy, content calendars, captions, and scheduling), supported by Short-Form Video & Reels editing, UGC videos, and editorial Graphic Posts & Carousels.",
  },
  {
    q: "Do you work with international clients outside India?",
    a: "Yes. VAYU createX operates 100% remotely and works with brands worldwide. Everything runs smoothly through shared Google Drive folders, WhatsApp, and safe platform access.",
  },
  {
    q: "Do I need to share my Instagram password?",
    a: "No. We use safe Meta Business Suite / Partner access for scheduling and publishing so you always keep full ownership and control of your account.",
  },
  {
    q: "How do I send raw videos or photos to your team?",
    a: "Simply drop your raw phone clips or photos into a shared Google Drive folder or WhatsApp group. We handle editing, hook scripting, captions, design, and formatting.",
  },
  {
    q: "How do I get started or get a custom quote?",
    a: "Message us directly on WhatsApp (+91 78510 67550) or submit the quick brief on our Contact page with your Instagram handle and goals. We reply with a clear, tailored monthly scope.",
  },
];
