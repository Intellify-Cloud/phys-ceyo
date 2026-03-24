/**
 * Centralized site text configuration.
 *
 * Every user-facing string lives here so copy can be updated in one place.
 * Import anywhere with:
 *
 *   import { sitetext } from "@/lib/sitetext";
 *
 * Then reference values with dot notation, e.g. {sitetext.nav.brand}
 */

export const sitetext = {
  /* ───────── Metadata ───────── */
  meta: {
    title: "Ceyoni Physio | Physiotherapy Westville",
    description: "Expert treatment for neck & back pain, headaches, orthopaedic conditions & post-operative rehabilitation.",
  },

  /* ───────── Navigation ───────── */
  nav: {
    brand: "Ceyoni Physio",
    links: {
      services: "Services",
      team: "Our Team",
    },
    cta: "Book Appointment",
  },

  /* ───────── Hero ───────── */
  hero: {
    tagline: "Evidence-Based Care • Restorative Results",
    titleLine1: "Restore Your",
    titleLine2: "Movement",
    description:
      "Professional physiotherapy services specializing in neck and back pain, headaches, orthopaedic conditions and post-operative rehabilitation. Located in Westville North, Durban.",
    ctaPrimary: "Start Your Recovery",
    ctaSecondary: "View Services",
  },

  /* ───────── Specialized Care (Bento) ───────── */
  specializedCare: {
    heading: "Our Services",
    learnMore: "Learn more",
    cards: {
      manualTherapy: {
        title: "Neck & Back Pain",
        description:
          "Targeted treatment for acute and chronic spinal pain, including disc issues, muscle strains and postural problems.",
      },
      sportsRehab: {
        title: "Headaches & Migraines",
        description:
          "Effective relief from tension headaches, cervicogenic headaches and associated neck dysfunction.",
      },
      pelvicHealth: {
        title: "Orthopaedic Conditions",
        description:
          "Comprehensive management of joint, muscle and tendon injuries including shoulders, knees, hips and ankles.",
      },
    },
  },

  /* ───────── Seniors Strip ───────── */
  seniors: {
    title: "Wednesday Pensioners’ Day",
    description:
      "Special discounted rate for senior citizens every Wednesday.",
    offer: "R200 per session (cash only)",
    schedule: "Every Wednesday",
    cta: "Book Now",
  },

  /* ───────── Team Section ───────── */
  team: {
    heading: "Clinical Expertise",
    subheading:
      "Dedicated physiotherapist providing personalised, hands-on care to help you move better and feel stronger.",
    /* Add or remove members here — Team.tsx loops over this array automatically */
    members: [
      {
        name: "Ceyoni Valaitham",
        role: "Principal Physiotherapist",
        bio: "Experienced physiotherapist specialising in musculoskeletal conditions, neck & back pain, headaches and post-operative rehabilitation.",
        photo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxB2obgiZx2HR8zTZ39QJqV52L2mXYjOsDz4tFD9ufT9KwzgY_imPioBUapTLYhf7MR-gXIkyaRrk8N49J8hhP6U-4TghnpXSAUeuWOshJ97QKTZTnTa0MZNzC5aix9JFq5gnnDPxSHZjV2PKHxqhhtxw2PG7XUbgapsuxoOTrVZjxemP6huOm3LTIXnnFAANlzfbkKzVL8zOOgDFM41BCQaR7lJ00_aTMU7q8VLOP5xZBYAsqAeXaHaR-2gHsq2X2LmPePXSuOAs",
      },
      /* Add more team members here — they'll appear automatically */
    ],
  },

  /* ───────── Testimonials ───────── */
  testimonials: {
    heading: "What Our Patients Say",
    subheading: "Real experiences from the people we care for.",
    googleReviewsUrl: "https://www.google.com/maps/search/Ceyoni+Valaitham+Physiotherapy",
    googleReviewsText: "See all reviews on Google",
    /* Add or remove reviews here — Testimonials.tsx loops and cycles automatically */
    reviews: [
      {
        name: "Samista Jugwanth",
        rating: 5,
        date: "2 months ago",
        text: "I had an injury which left me not being able to walk for almost two years. Ceyoni was the physio that started working with me when I couldn't stand straight until I could walk again. I still remember the first time I walked a full lap — it was an incredible milestone. Highly recommend!",
      },
      {
        name: "TK",
        rating: 5,
        date: "2 months ago",
        text: "Honestly the best physiotherapist I've ever seen! Highly recommended.",
      },
      {
        name: "Hlengiwe Mthembu",
        rating: 5,
        date: "3 years ago",
        text: "Thank you so much for the excellent service. I was in pain when I first met her. She did an amazing job on me and I have started exercising again after being in agonising pain for a few weeks. Her tips, demonstrated exercises and positive feedback has encouraged me to deal with my dilemma with great attitude.",
      },
      {
        name: "Raj Pillay",
        rating: 5,
        date: "4 years ago",
        text: "Brilliant physio session today. Attention to detail and just around the corner from me. She's passionate about her craft and informs you of the process. 👏👏👏",
      },
      {
        name: "Ashona Rajbally",
        rating: 5,
        date: "3 years ago",
        text: "Thank u so much for the excellent treatment. Very accommodating, understanding and go the extra mile.. Highly recommended.",
      },
    ],
  },

  /* ───────── Contact Section ───────── */
  contact: {
    heading: "Get In Touch",
    map: {
      query: "Ceyoni Valaitham Physiotherapy, 159A Rodger Sishi Road, Westville, Durban, 3630",
      zoom: 16,
      directionsText: "Get Directions",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Ceyoni+Valaitham+Physiotherapy,+159A+Rodger+Sishi+Road,+Westville,+Durban,+3630",
    },
    form: {
      fullName: "Full Name",
      fullNamePlaceholder: "John Doe",
      email: "Email Address",
      emailPlaceholder: "john@example.com",
      reason: "Reason for Visit",
      reasonOptions: [
        "Neck or Back Pain",
        "Headaches",
        "Orthopaedic Condition",
        "Post-Operative Rehabilitation",
        "General Assessment",
        "Other",
      ],
      message: "Your Message",
      messagePlaceholder: "How can we help you?",
      submit: "Send Inquiry",
    },
  },

  /* ───────── Practice Info ───────── */
  practiceInfo: {
    heading: "Practice Information",
    groups: [
      {
        icon: "accessible",
        title: "Accessibility",
        items: [
          "Wheelchair-accessible car park",
          "Wheelchair-accessible entrance",
          "Wheelchair-accessible toilet",
        ],
      },
      {
        icon: "wc",
        title: "Amenities",
        items: ["Toilet"],
      },
      {
        icon: "calendar_month",
        title: "Planning",
        items: ["Appointments recommended"],
      },
      {
        icon: "payments",
        title: "Payments",
        items: ["Credit cards", "Debit cards", "NFC mobile payments"],
      },
    ],
  },

  /* ───────── Footer ───────── */
  footer: {
    brand: "Ceyoni Physio",
    tagline:
      "Professional physiotherapy in Westville North • Helping you recover, move better and live pain-free.",
    connect: {
      heading: "Connect",
      links: {
        contact: "Contact Us",
        instagram: "Instagram",
        linkedin: "LinkedIn",
      },
    },
    legal: {
      heading: "Legal",
      links: {
        privacy: "Privacy Policy",
        terms: "Terms of Service",
        accessibility: "Accessibility",
      },
    },
    location: {
      heading: "Location",
      address: "Suite 7, Lan Health Centre",
      suite: "159A Rodger Sishi Road",
      city: "Westville North, Durban",
      extra: "(Next to the Quick Spar complex)",
    },
    contactInfo: {
      phone: "064 029 5603",
      practiceNo: "Practice no.: 0731323",
    },
    copyright:
      "© 2026 Ceyoni Valaitham Physiotherapy. All rights reserved. | Appointment only",
  },
} as const;