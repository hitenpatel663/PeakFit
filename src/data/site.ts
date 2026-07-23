import type {
  BlogPost,
  FAQItem,
  GalleryItem,
  MembershipPlan,
  NavLink,
  Program,
  Stat,
  Testimonial,
  Trainer,
  Transformation,
} from "@/types";

export const SITE = {
  name: "PeakFit",
  tagline: "Reach Your Peak.",
  description:
    "PeakFit helps you achieve your fitness goals with expert coaching, modern equipment, and personalized training programs in a motivating environment.",
  url: "https://peakfit.fitness",
  email: "hello@peakfit.fitness",
  phone: "+1 (555) 234-7890",
  address: "420 Summit Avenue, Downtown District",
  city: "Los Angeles, CA 90012",
} as const;

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/trainers", label: "Trainers" },
  { href: "/membership", label: "Membership" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const stats: Stat[] = [
  { id: "members", value: 5000, suffix: "+", label: "Members" },
  { id: "trainers", value: 20, suffix: "+", label: "Certified Trainers" },
  { id: "years", value: 12, suffix: "", label: "Years Experience" },
  { id: "hours", value: 24, suffix: "/7", label: "Open" },
];

export const programs: Program[] = [
  {
    id: "strength",
    title: "Strength Training",
    description:
      "Build raw power with progressive overload, compound lifts, and structured periodization guided by elite coaches.",
    icon: "Dumbbell",
    duration: "45–60 min",
    level: "All Levels",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "weight-loss",
    title: "Weight Loss",
    description:
      "Sustainable fat-loss protocols combining metabolic conditioning, nutrition coaching, and accountability.",
    icon: "Flame",
    duration: "40–50 min",
    level: "Beginner+",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "muscle",
    title: "Muscle Building",
    description:
      "Hypertrophy-focused programming designed to sculpt lean muscle with precision volume and recovery science.",
    icon: "BicepsFlexed",
    duration: "50–70 min",
    level: "Intermediate",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "hiit",
    title: "HIIT",
    description:
      "High-intensity interval sessions that spike metabolism, improve endurance, and deliver results fast.",
    icon: "Zap",
    duration: "30–40 min",
    level: "All Levels",
    image:
      "https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "functional",
    title: "Functional Training",
    description:
      "Move better in life and sport with mobility, stability, and real-world strength patterns.",
    icon: "Activity",
    duration: "45 min",
    level: "All Levels",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "coaching",
    title: "Personal Coaching",
    description:
      "One-on-one coaching tailored to your goals, schedule, and performance metrics—with total focus on you.",
    icon: "UserRound",
    duration: "Custom",
    level: "Personalized",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
  },
];

export const trainers: Trainer[] = [
  {
    id: "maya",
    name: "Maya Chen",
    role: "Head Strength Coach",
    specialty: "Powerlifting & Strength",
    bio: "Former competitive powerlifter with a decade of coaching athletes from beginners to podium contenders.",
    experience: "10 years",
    image:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80",
    socials: { instagram: "#", twitter: "#" },
  },
  {
    id: "jordan",
    name: "Jordan Blake",
    role: "HIIT Specialist",
    specialty: "Conditioning & HIIT",
    bio: "Known for relentless energy and science-backed metabolic training that transforms endurance and body composition.",
    experience: "8 years",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80",
    socials: { instagram: "#", twitter: "#" },
  },
  {
    id: "sofia",
    name: "Sofia Reyes",
    role: "Nutrition & Wellness",
    specialty: "Body Recomposition",
    bio: "Certified nutritionist and coach helping members build sustainable habits that last beyond the gym floor.",
    experience: "9 years",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    socials: { instagram: "#" },
  },
  {
    id: "marcus",
    name: "Marcus Hale",
    role: "Performance Coach",
    specialty: "Athletic Performance",
    bio: "Works with amateur and pro athletes on speed, agility, and injury-resilient movement patterns.",
    experience: "12 years",
    image:
      "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?auto=format&fit=crop&w=800&q=80",
    socials: { instagram: "#", twitter: "#" },
  },
];

export const membershipPlans: MembershipPlan[] = [
  {
    id: "basic",
    name: "Basic",
    price: 49,
    period: "month",
    description: "Essential access for getting started on your PeakFit journey.",
    features: [
      "Gym floor access",
      "Locker rooms & showers",
      "2 group classes / week",
      "App workout library",
      "Member community",
    ],
    cta: "Choose Basic",
  },
  {
    id: "pro",
    name: "Pro",
    price: 89,
    period: "month",
    description: "Our most popular plan for serious, consistent progress.",
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "1 personal session / month",
      "Nutrition kickstart guide",
      "Progress tracking dashboard",
      "Guest passes (2 / month)",
    ],
    cta: "Choose Pro",
  },
  {
    id: "elite",
    name: "Elite",
    price: 149,
    period: "month",
    description: "Full-spectrum coaching for athletes who refuse to plateau.",
    features: [
      "Everything in Pro",
      "4 personal sessions / month",
      "Custom program design",
      "Priority booking",
      "Recovery suite access",
      "Quarterly body composition scan",
      "24/7 concierge support",
    ],
    featured: true,
    cta: "Go Elite",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Alex Rivera",
    role: "Product Designer",
    quote:
      "PeakFit completely changed my relationship with training. The coaches push hard but smart—I've never felt stronger or more consistent.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    result: "Lost 28 lbs",
  },
  {
    id: "2",
    name: "Priya Nair",
    role: "Software Engineer",
    quote:
      "As a beginner I was intimidated. Within weeks I felt at home. The community and programming are next level.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    result: "Gained confidence",
  },
  {
    id: "3",
    name: "Devon Walsh",
    role: "Amateur Athlete",
    quote:
      "The Elite coaching is worth every dollar. My sprint times dropped and my recovery improved dramatically.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    result: "+18% strength",
  },
  {
    id: "4",
    name: "Elena Park",
    role: "Founder",
    quote:
      "Beautiful space, world-class trainers, zero fluff. PeakFit feels like a premium performance club—not a typical gym.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
    result: "12-week transform",
  },
];

export const transformations: Transformation[] = [
  {
    id: "1",
    name: "Chris M.",
    before:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80",
    after:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80",
    result: "−32 lbs · +Muscle",
    duration: "16 weeks",
  },
  {
    id: "2",
    name: "Aisha K.",
    before:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80",
    after:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=600&q=80",
    result: "Body recomposition",
    duration: "12 weeks",
  },
  {
    id: "3",
    name: "Ryan T.",
    before:
      "https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&w=600&q=80",
    after:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=600&q=80",
    result: "+40 lb deadlift",
    duration: "10 weeks",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80",
    alt: "Strength floor with free weights",
    category: "Facility",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=80",
    alt: "Member training with kettlebells",
    category: "Training",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=80",
    alt: "Personal coaching session",
    category: "Coaching",
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1000&q=80",
    alt: "Modern gym interior",
    category: "Facility",
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1000&q=80",
    alt: "Cardio and conditioning zone",
    category: "Facility",
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80",
    alt: "Group training intensity",
    category: "Classes",
  },
  {
    id: "7",
    src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=80",
    alt: "Athlete performing deadlift",
    category: "Training",
  },
  {
    id: "8",
    src: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1000&q=80",
    alt: "Recovery and stretch area",
    category: "Recovery",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "science-of-progressive-overload",
    title: "The Science of Progressive Overload",
    excerpt:
      "Why small, consistent increases in load are the most reliable path to lasting strength gains.",
    content:
      "Progressive overload is the cornerstone of every effective training program. By gradually increasing demand on your muscles—through load, volume, or intensity—you create the stimulus required for adaptation. At PeakFit, we periodize progression so members improve without burning out. Start with compound movements, track weekly performance, and adjust rest when recovery lags. Consistency beats hero sessions every time.",
    category: "Training",
    author: "Maya Chen",
    date: "2026-06-12",
    readTime: "6 min",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "2",
    slug: "fueling-for-performance",
    title: "Fueling for Performance",
    excerpt:
      "Practical nutrition principles that support muscle growth, fat loss, and all-day energy.",
    content:
      "You cannot out-train a poorly fueled body. Prioritize protein at every meal, time carbs around training, and hydrate aggressively. Our PeakFit nutrition coaches emphasize adherence over perfection—build meals you enjoy, hit your protein target, and leave room for flexibility. Sustainable fueling is what separates short-term results from lifelong fitness.",
    category: "Nutrition",
    author: "Sofia Reyes",
    date: "2026-05-28",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "3",
    slug: "recovery-is-training",
    title: "Recovery Is Training",
    excerpt:
      "Sleep, mobility, and active recovery are not optional extras—they are part of the program.",
    content:
      "Adaptation happens between sessions. Sleep quality, soft-tissue work, and low-intensity movement all accelerate recovery and reduce injury risk. Elite PeakFit members treat recovery with the same seriousness as heavy lifts. Schedule deload weeks, protect sleep, and use our recovery suite intentionally—not only when you're already sore.",
    category: "Recovery",
    author: "Marcus Hale",
    date: "2026-05-10",
    readTime: "4 min",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "4",
    slug: "beginner-gym-confidence",
    title: "Building Gym Confidence as a Beginner",
    excerpt:
      "A practical roadmap for walking into PeakFit with clarity, purpose, and zero intimidation.",
    content:
      "Everyone starts somewhere. Learn basic machine and free-weight etiquette, book an intro session, and follow a simple full-body template three days a week. Our coaches exist to remove guesswork—ask questions, film form when invited, and celebrate small wins. Confidence compounds when you show up consistently.",
    category: "Mindset",
    author: "Jordan Blake",
    date: "2026-04-22",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
  },
];

export const faqs: FAQItem[] = [
  {
    id: "1",
    question: "Do I need experience to join PeakFit?",
    answer:
      "Not at all. We coach beginners through advanced athletes. Every program can be scaled, and our intro sessions help you start with confidence.",
  },
  {
    id: "2",
    question: "Can I freeze or cancel my membership?",
    answer:
      "Yes. Memberships can be frozen for travel or medical reasons with notice, and cancelled according to your plan terms. Our team will walk you through options.",
  },
  {
    id: "3",
    question: "Are personal training sessions included?",
    answer:
      "Pro includes one session per month and Elite includes four. Additional sessions can be purchased à la carte on any plan.",
  },
  {
    id: "4",
    question: "What are your operating hours?",
    answer:
      "PeakFit is open 24/7 for members. Staffed coaching hours run daily from 6:00 AM to 10:00 PM.",
  },
  {
    id: "5",
    question: "Is there a trial or day pass?",
    answer:
      "We offer complimentary facility tours and a one-day guest experience. Book via Contact or visit the front desk.",
  },
];

export const whyChoose = [
  {
    id: "1",
    title: "Elite Coaching",
    description:
      "Certified specialists who program with precision and coach with intensity.",
    icon: "Award",
  },
  {
    id: "2",
    title: "Premium Facility",
    description:
      "Modern equipment, recovery suites, and spaces designed for focus and flow.",
    icon: "Building2",
  },
  {
    id: "3",
    title: "Personalized Plans",
    description:
      "Training and nutrition pathways built around your goals—not generic templates.",
    icon: "Target",
  },
  {
    id: "4",
    title: "Motivating Culture",
    description:
      "A high-energy community that celebrates progress and pushes standards higher.",
    icon: "Users",
  },
] as const;
