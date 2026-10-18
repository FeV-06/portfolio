export const profile = {
  name: "Gourish Julka",
  alias: "FeV",
  tagline: "Systems Builder // Architect",
  bio: "Software developer focused on system design, distributed communication, and local-first platforms. Building at the intersection of low-level networking and high-performance web architecture.",
  location: "Amritsar, India",
  github: "https://github.com/FeV-06",
  x: "https://x.com/FeV_06",
};

export const education = {
  school: "Guru Nanak Dev University (GNDU), Amritsar",
  degree: "B.Tech in Electronics and Computer Engineering (ECM)",
  graduation: "Expected 2028",
  cgpa: "7.58 / 10",
};

export const skills = [
  {
    group: "Languages",
    items: ["Python", "C++", "TypeScript", "C", "Bash", "SQL", "Kotlin", "x86 Assembly"],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Vite", "TailwindCSS", "Framer Motion"],
  },
  {
    group: "Backend",
    items: ["Node.js", "FastAPI", "Supabase", "Prisma ORM"],
  },
  {
    group: "AI / ML",
    items: ["LangChain", "Vector Databases"],
  },
  {
    group: "Systems",
    items: ["Linux (Advanced)", "Docker", "Git", "Vercel", "BLE Protocols", "AES-256"],
  },
];

export const interests = [
  { title: "Distributed Systems", desc: "High-availability architecture and consensus protocols." },
  { title: "Protocols", desc: "BLE mesh networks and custom transport layers." },
  { title: "Local-First", desc: "Offline-first apps that sync without owning your data." },
  { title: "Security", desc: "Encryption fundamentals, end-to-end by default." },
];

export const achievements = [
  {
    title: "3rd Place — Technovanta Hackathon",
    org: "GNDU Department Hackathon",
    desc: "Developed and pitched a technical solution under high-pressure constraints.",
    year: "2025",
  },
  {
    title: "1st Place — Typing Competition",
    org: "GNDU University",
    desc: "Highest accuracy and WPM at the university level.",
    year: "2024",
  },
  {
    title: "3rd Place — Typing Competition",
    org: "GNDU University",
    desc: "Consistent high performance in speed-coding and accuracy tests.",
    year: "2025",
  },
];

export const activity = [
  "Regularly practice data structures and algorithms on LeetCode and GeeksforGeeks.",
  "Build experimental open-source tools and developer utilities.",
  "Advanced Linux user with a focus on developer workflows and system customization.",
];

export type Project = {
  slug: string;
  name: string;
  short: string;
  category: string;
  tags: string[];
  stack: string[];
  link?: string;
  repo?: string;
  year: string;
  role: string;
  accent: { r: string; g: string; b: string };
  image: string;
  challenge: string;
  approach: string[];
  outcome: string[];
};

export const projects: Project[] = [
  {
    slug: "blechat",
    name: "BLEchat",
    short:
      "Fully offline peer-to-peer messaging over Bluetooth Low Energy. AES-256 encrypted, multi-hop relay, no internet required.",
    category: "Systems / Mobile",
    tags: ["Offline-First", "P2P", "Encrypted"],
    stack: ["Kotlin", "Jetpack Compose", "Android BLE APIs"],
    link: "https://github.com/FeV-06/BLEchat",
    repo: "https://github.com/FeV-06/BLEchat",
    year: "2025",
    role: "Design, BLE stack, app development",
    accent: { r: "34", g: "197", b: "94" },
    image: "/assets/projects/blechat.png",
    challenge:
      "Messaging without internet means no servers, no fallbacks, and radio hardware with strict constraints. The BLE GATT architecture had to be designed from scratch — nothing off the shelf fits a chat transport.",
    approach: [
      "Implemented the BLE GATT communication architecture from scratch, tested across Android 13-16 devices.",
      "Built AES-256 encrypted messaging so device-to-device communication stays private by default.",
      "Designed a multi-hop message relay mechanism — devices forward messages to extend range beyond a single radio link.",
      "Planned BLE mesh networking to further scale decentralized device communication.",
    ],
    outcome: [
      "Working offline messenger that runs with zero infrastructure — no cell towers, no Wi-Fi, no servers.",
      "Multi-hop relay extends practical communication range across a chain of devices.",
    ],
  },
  {
    slug: "theblackbox",
    name: "TheBlackBox",
    short:
      "Local-first productivity platform. Modular widget system with no-code user-created widgets, OAuth, and a deep JSON API inspector.",
    category: "Full-Stack / Local-First",
    tags: ["Local-First", "Widgets", "SDK"],
    stack: ["Next.js", "React", "Supabase", "TailwindCSS", "Framer Motion"],
    link: "https://the-black-box.vercel.app/dashboard",
    year: "2025",
    role: "Architecture, full-stack development",
    accent: { r: "202", g: "138", b: "4" },
    image: "/assets/projects/theblackbox.png",
    challenge:
      "Productivity tools fragment attention — each service opens a new tab. The goal was one surface that centralizes tools, workflows, and external services without locking users into a fixed widget set.",
    approach: [
      "Architected a local-first productivity dashboard centralizing tools, workflows, and external services into a single interface.",
      "Implemented a modular widget system supporting ~10 core widgets plus no-code user-created widgets.",
      "Designed a Widget SDK architecture so developers can build and publish custom widgets via npm.",
      "Built widget import/export for portability and configuration sharing.",
      "Shipped a custom API widget with a deep JSON inspector for interacting with external APIs.",
      "Integrated Supabase authentication (Google OAuth), Gmail, and Google Calendar.",
    ],
    outcome: [
      "Live platform with a growing widget ecosystem — core widgets shipped, SDK in design.",
      "Widget portability means configurations are shareable, not trapped in a database.",
    ],
  },
  {
    slug: "smart-attendance",
    name: "Smart Attendance",
    short:
      "Multi-role attendance system with geo-fencing validation and rotating QR-code authentication. Proxy attendance becomes a physics problem.",
    category: "Systems / Auth",
    tags: ["Geo-Fencing", "QR Auth", "Multi-Role"],
    stack: ["React", "Node.js", "Prisma ORM", "EmailJS"],
    repo: "https://github.com/FeV-06/fev-attendance-system-local",
    year: "2024",
    role: "Full-stack development",
    accent: { r: "59", g: "130", b: "246" },
    image: "/assets/projects/smart-attendance.png",
    challenge:
      "Attendance systems fail on one axis: presence is claimed, not proven. The system had to verify that the student is physically where they claim to be, at the time they claim to be there.",
    approach: [
      "Built a multi-role system for students, professors, and administrators.",
      "Geo-fencing validation requires students to be physically inside the permitted location before attendance can be marked.",
      "Rotating QR-code authentication refreshes every 10 seconds — screenshots and forwarded codes expire in moments.",
      "OTP-based authentication via EmailJS with time-limited verification codes.",
      "Prisma ORM over a seeded relational database for structured data modeling.",
    ],
    outcome: [
      "Proxy attendance requires defeating geo-fencing, rotating codes, and OTPs simultaneously — each layer independent.",
    ],
  },
];

export const nav = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];
