"use client";

import { useState } from "react";
import { ExternalLink, Github, Smartphone, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Mobile Apps", "Web Apps", "Logistics & E-commerce", "AI & ML Solutions", "Tax & Audit Solutions", "Oil & Gas Solutions"];

export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  tags: string[];
  description: string;
  image: string;
  screenshots?: string[];
  liveUrl?: string;
  githubUrl?: string;
  gradient: string;
}

const projects: ProjectItem[] = [
  {
    id: 20,
    title: "Auto Rentals",
    category: "Mobile Apps",
    tags: ["Mobile App", "Flutter", "Android", "Google Play", "Car Rental", "E-Hailing"],
    description: "A published on-demand vehicle rental and booking mobile application on Google Play. Features seamless car discovery, transparent daily rates, booking receipts, and real-time ride reservation workflows.",
    image: "/projects/autorentals.png",
    screenshots: [
      "/projects/autorentals.jpg",
      "/projects/autorentals.png",
    ],
    liveUrl: "https://play.google.com/store/apps/details?id=com.autorentals.app&pcampaignid=web_share",
    gradient: "from-red-600 via-rose-700 to-slate-900",
  },
  {
    id: 19,
    title: "Nuri",
    category: "Mobile Apps",
    tags: ["Mobile App", "Flutter", "Sustainability", "Food Tech", "E-commerce"],
    description: "A community food marketplace mobile app that empowers restaurants, bakeries, and food businesses to share surplus meals at discounted prices—reducing waste and recovering value.",
    image: "/projects/nuri_home.png",
    screenshots: [
      "/projects/nuri_home.png",
      "/projects/nuri_search.png",
      "/projects/nuri_orders.png",
      "/projects/nuri_wallet.png",
    ],
    liveUrl: "https://thenuriapp.com/",
    gradient: "from-lime-500 to-emerald-700",
  },
  {
    id: 18,
    title: "EventAfrika",
    category: "Web Apps",
    tags: ["Next.js", "Ticketing", "Events", "Payment Integration"],
    description: "A comprehensive event discovery and ticketing platform for Nigeria. Allows users to discover, book, and host iconic events including concerts, tech summits, and cultural festivals with a secure checkout experience.",
    image: "/projects/eventafrika.png",
    liveUrl: "https://www.eventafrika.com/",
    gradient: "from-purple-500 to-pink-600",
  },
  {
    id: 17,
    title: "FoodRescue (Open Source)",
    category: "Web Apps",
    tags: ["Collaboration", "Open Source", "Code Review", "Frontend"],
    description: "An open-source collaboration platform connecting communities to reduce food waste. Contributed to feature implementation, code reviews, and software quality improvements alongside an international team of developers.",
    image: "/projects/foodrescue.png",
    liveUrl: "https://foodrescue-deploy-client.vercel.app/",
    gradient: "from-green-500 to-emerald-600",
  },
  {
    id: 16,
    title: "ChatBot Pro",
    category: "AI & ML Solutions",
    tags: ["Next.js", "OpenAI", "Tailwind CSS", "SaaS", "WhatsApp API"],
    description: "An AI-powered chatbot SaaS platform that captures leads, answers questions, and books appointments 24/7. Built for real estate, hotels, and logistics companies in Abuja — 3 mins to first lead, 0 missed inquiries.",
    image: "/projects/chatbot-pro.png",
    liveUrl: "https://chatbot-pro-phi.vercel.app/",
    gradient: "from-lime-400 to-emerald-700",
  },
  {
    id: 15,
    title: "Remote Job Automator",
    category: "AI & ML Solutions",
    tags: ["Python", "Google Gemini", "Web Scraping", "Automation"],
    description: "A fully automated, 7-phase pipeline designed to scan for remote job openings, find recruiter contacts, and generate personalized AI-driven pitches using Google Gemini.",
    image: "/projects/remote-jobs-automator.png",
    liveUrl: "https://github.com/DavidBugger/remote-jobs-automator",
    githubUrl: "https://github.com/DavidBugger/remote-jobs-automator",
    gradient: "from-emerald-500 to-teal-700",
  },
  {
    id: 13,
    title: "Oya Riyders Mobility Platform",
    category: "Logistics & E-commerce",
    tags: ["Next.js", "Tailwind CSS", "Supabase", "Paystack", "Google Maps"],
    description: "Lead developer for a full-scale mobility solution offering safe, reliable, and affordable rides. Built with real-time tracking, automated dispatching, and a secure cashless payment ecosystem.",
    image: "/projects/oya_landing.png",
    liveUrl: "https://oyariyders.com/",
    gradient: "from-orange-500 to-red-600",
  },
  {
    id: 14,
    title: "DVCEHF Humanitarian Portal",
    category: "Web Apps",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "Supabase"],
    description: "An NGO platform for the Displaced and Vulnerable Children Education and Health Foundation. Facilitates donations, impact tracking, and community outreach for IDPs.",
    image: "/projects/dvcehf.png",
    liveUrl: "https://www.dvcehf.org/",
    gradient: "from-blue-500 to-teal-600",
  },
  {
    id: 9,
    title: "VendRush Delivery Platform",
    category: "Logistics & E-commerce",
    tags: ["TypeScript", "Supabase", "Next.js", "PostGIS", "Edge Functions"],
    description: "Lead architect for a serverless hyperlocal delivery infrastructure. Built complex rider dispatch algorithms, real-time tracking systems, and secure end-to-end payment flows.",
    image: "/projects/vendrush.png",
    liveUrl: "https://vendrush.com",
    gradient: "from-blue-600 to-indigo-700",
  },
  {
    id: 10,
    title: "Intelligent Flood Warning System",
    category: "AI & ML Solutions",
    tags: ["Python", "XGBoost", "LSTM", "Next.js", "FastAPI"],
    description: "High-impact environmental AI pipeline predicting coastal flooding via XGBoost/LSTM models. Featuring an interactive dashboard with real-time risk assessment maps.",
    image: "/projects/flood.png",
    githubUrl: "https://github.com/DavidBugger/intelligent-flood-prediction",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    id: 11,
    title: "Gonarlafiya Livestock AI",
    category: "AI & ML Solutions",
    tags: ["FastAPI", "Python", "ML Model", "GCP"],
    description: "AI-driven disease prediction API for farmers. Providing multilingual disease advice (English/Hausa) based on symptom analysis and historical data.",
    image: "/projects/gonar-lafiya.png",
    liveUrl: "https://gonar-lafiya-api.onrender.com/docs",
    gradient: "from-emerald-500 to-teal-700",
  },
  {
    id: 12,
    title: "CampLearn EdTech Core",
    category: "Web Apps",
    tags: ["Django", "PostgreSQL", "Redis", "Flutter"],
    description: "Scalable EdTech backend for high-concurrency exam results and interactive learning. Managed real-time data synchronization between cross-platform clients.",
    image: "/projects/camplearn.png",
    liveUrl: "https://camplearn-backend.onrender.com/api/docs/",
    gradient: "from-purple-600 to-indigo-800",
  },
  {
    id: 1,
    title: "Zambis Petroleum Operations Portal",
    category: "Oil & Gas Solutions",
    tags: ["Django", "Paystack", 'Next.js', "PostgreSQL"],
    description: "An integrated digital operations platform for Zambis Petroleum, designed to streamline oilfield logistics, monitor equipment and asset utilization in real time, manage rentals and inventory, and support efficient operations across multiple field locations.",
    image: "/projects/zambis.png",
    liveUrl: "https://zambispetroleum.com",
    gradient: "from-amber-500 to-slate-700",
  },
  // {
  //   id: 3,
  //   title: "Oya Riyders Dashboard",
  //   category: "Web Apps",
  //   tags: ["Next.js", "Paystack", 'Supabase', 'FastAPI', "PostgreSQL"],
  //   description: "Analytics dashboard for ride bookings with real-time metrics",
  //   image: "/projects/oya_riyders.png",
  //   gradient: "from-orange-500 to-red-600",
  // },
  {
    id: 5,
    title: "Mabiz Global",
    category: "Tax & Audit Solutions",
    tags: ["Django", "Paystack", "PostgreSQL"],
    description: "Designed and implemented the both the frontend & backend architecture for the Mabiz Global Website",
    image: "/projects/mabiz.png",
    liveUrl: "https://mabizglobal.com",
    gradient: "from-yellow-500 to-orange-600",
  },
  {
    id: 6,
    title: "Learn Hausa Backend",
    category: "Web Apps",
    tags: ["Python", "DJango", "GraphQL", "WebSocket", "PostgreSQL"],
    description: "API for learning Hausa language with AI integrations ",
    image: "/projects/learn-hausa-backend.png",
    liveUrl: "https://github.com/DavidBugger/learn-hausa-backend.git",
    gradient: "from-pink-500 to-purple-600",
  },
  {
    id: 7,
    title: "Ministry of Education, Bauchi State (Backend Engineer)",
    category: "Web Apps",
    tags: ["PHP", "MySQL", "Redis", "Backend", "Performance Tuning"],
    description: "Architected the backend for the BECE Result Portal, handling concurrent traffic for over 50,000 students. Introduced Redis caching to resolve legacy server response bottlenecks, drastically reducing latency during high-pressure result cycles. Optimized complex database queries and indexed large datasets to ensure 100% uptime and secure, real-time access for a high-traffic government platform.",
    image: "/projects/bece.png",
    liveUrl: "https://moebauchi.bu.gov.ng/bece_result/",
    gradient: "from-blue-600 to-slate-800",
  },
  {
    id: 8,
    title: "Zac Motors Platform (Backend Engineer)",
    category: "Web Apps",
    tags: ["Backend", "API", "RESTful", "Automotive"],
    description: "Designed and implemented backend APIs powering the Zac Motors automotive platform. Built secure and scalable RESTful services to support vehicle listings, inquiries, and administrative workflows. Implemented database-driven business logic to manage inventory, user interactions, and operational data. Optimized API performance and query efficiency to ensure fast response times under production usage. Collaborated with frontend teams to ensure seamless API consumption and reliable system integration.",
    image: "/projects/zacmotors.png",
    liveUrl: "https://zacmotors.com/",
    gradient: "from-slate-700 to-orange-600",
  }
];

function ProjectCard({ project }: { project: ProjectItem }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const slides = project.screenshots && project.screenshots.length > 0
    ? project.screenshots
    : [project.image];
  const hasMultiple = slides.length > 1;

  const prevSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    e?.preventDefault();
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    e?.preventDefault();
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 45) {
      nextSlide();
    } else if (diff < -45) {
      prevSlide();
    }
    setTouchStartX(null);
  };

  const activeImage = slides[currentSlide];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500 flex flex-col justify-between"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Visual Image / Screenshot Slider */}
      <div
        className={`relative h-64 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden select-none`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Mobile App Badge */}
        {project.category === "Mobile Apps" && (
          <div className="absolute top-3 left-3 z-20 px-3 py-1 bg-slate-900/80 backdrop-blur-md rounded-full text-xs font-medium text-white flex items-center gap-1.5 border border-white/10 shadow-sm">
            <Smartphone className="w-3.5 h-3.5 text-orange-400" />
            <span>Mobile App</span>
          </div>
        )}

        {/* Multi-screen indicator badge */}
        {hasMultiple && (
          <div className="absolute top-3 right-3 z-20 px-2.5 py-0.5 bg-slate-900/85 backdrop-blur-md rounded-full text-[11px] font-semibold text-white border border-white/10 shadow-sm flex items-center gap-1">
            <span>{currentSlide + 1}</span>
            <span className="text-white/40">/</span>
            <span>{slides.length}</span>
          </div>
        )}

        {/* Active Screenshot / Image Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full relative overflow-hidden"
          >
            {activeImage.startsWith('/') ? (
              <img
                src={activeImage}
                alt={`${project.title} screenshot ${currentSlide + 1}`}
                className={`w-full h-full object-cover ${project.category === "Mobile Apps" ? "object-top" : "object-center"
                  } transform transition-transform duration-500 group-hover:scale-110`}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-8xl transform transition-transform duration-500 group-hover:scale-110">
                  {activeImage}
                </span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Carousel Arrow Controls */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous screenshot"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md border border-white/15"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next screenshot"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md border border-white/15"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Pagination Bullet Indicators */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/70 backdrop-blur-md border border-white/10 shadow-sm">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentSlide(idx);
                  }}
                  aria-label={`Go to screenshot ${idx + 1}`}
                  className={`rounded-full transition-all duration-200 ${currentSlide === idx
                    ? "w-4 h-1.5 bg-orange-500"
                    : "w-1.5 h-1.5 bg-white/50 hover:bg-white"
                    }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Action Overlay */}
        <div
          className={`absolute inset-0 bg-slate-950/70 backdrop-blur-[1px] flex items-center justify-center gap-4 transition-opacity duration-300 pointer-events-none z-20 ${isHovered ? "opacity-100" : "opacity-0"
            }`}
        >
          {project.liveUrl && project.liveUrl !== "#" && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="pointer-events-auto w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform"
              title={project.liveUrl.includes("play.google.com") ? "View on Google Play" : "View Live Project"}
            >
              <ExternalLink className="w-5 h-5 text-slate-900" />
            </motion.a>
          )}
          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="pointer-events-auto w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform"
              title="View GitHub Repository"
            >
              <Github className="w-5 h-5 text-slate-900" />
            </motion.a>
          )}
        </div>
      </div>

      {/* Project Info */}
      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-orange-500 uppercase tracking-wider">
              {project.category}
            </span>
            {/* Quick link button for mobile/touch users */}
            {project.liveUrl && project.liveUrl !== "#" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-orange-500 transition-colors"
                title="Open project"
              >
                <span>Live</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2 group-hover:text-orange-500 transition-colors">
            {project.title}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-2 line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-full font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500 opacity-10 rounded-bl-full transform translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500 pointer-events-none"></div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
    transition: { duration: 0.5 }
  };

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <p className="text-orange-500 font-semibold mb-2">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A collection of my recent projects that showcase my expertise in mobile and web development
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2.5 rounded-full font-medium transition-colors duration-300 ${activeCategory === category
                ? "bg-orange-500 text-white shadow-lg shadow-orange-500/50"
                : "bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-orange-50 dark:hover:bg-slate-600"
                }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}