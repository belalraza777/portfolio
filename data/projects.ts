export type Project = {
  title: string;
  desc: string;
  tech: string[];
  repo?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    title: "E-Store",
    desc: "Full-stack e-commerce app with search, cart, wishlist, orders and an admin dashboard. Google OAuth, JWT and Razorpay payments, plus an AI shopping assistant with Redis caching and rate limiting.",
    tech: ["React", "Node.js", "Redis", "LangChain", "Razorpay"],
    repo: "",
    live: "",
  },
  {
    title: "CareSaathi AI",
    desc: "AI healthcare app for chat and voice consultations using RAG. Pinecone vector search finds relevant medical information, with Deepgram speech-to-text and ElevenLabs text-to-speech.",
    tech: ["React", "LangChain", "Groq", "Pinecone", "Deepgram", "ElevenLabs"],
    repo: "",
    live: "",
  },
  {
    title: "Sharefy",
    desc: "Social media platform with photo and video posts, stories, a personalized feed and user search. Email OTP + JWT auth, and Socket.IO for real-time chat, online status and notifications.",
    tech: ["React", "Node.js", "MongoDB", "Redis", "Socket.IO"],
    repo: "https://github.com/belalraza777/Sharefy",
    live: "",
  },
  {
    title: "MotoCare",
    desc: "Bike maintenance tracker for service, fuel, documents and maintenance. Expo app with a deployed REST API and Clerk authentication (Google and email/password).",
    tech: ["React Native", "Expo", "Node.js", "TypeScript", "MongoDB", "Clerk"],
    repo: "https://github.com/belalraza777/MotoCare",
    live: "",
  },
  {
    title: "Trading Platform",
    desc: "Distributed stock trading platform with 8 microservices (gateway, auth, market data, orders, portfolio, wallet, notifications, admin) and Razorpay deposit and withdrawal flows.",
    tech: ["Node.js", "TypeScript", "PostgreSQL", "RabbitMQ", "Redis", "Docker", "Next.js"],
    repo: "",
    live: "",
  },
];