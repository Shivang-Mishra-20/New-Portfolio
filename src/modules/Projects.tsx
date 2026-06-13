// modules/Projects.tsx
"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { dmSerifSans } from "@/lib/fonts";
import { motion, Variants } from "framer-motion";

type Project = {
  id: string;
  title: string;
  description: string;
  tech?: string[];
  image?: string;
  href?: string;
  github?: string;
};

const projects: Project[] = [
  {
    id: "p1",
    title: "MediIntel – Healthcare Claims Fraud Detection Platform",
    description:
      "AI-powered healthcare claims fraud detection platform integrating OCR-based document extraction, fraud detection, anomaly analysis, webhook-driven workflows, and role-based claim review pipelines.",
    tech: [
      "Django",
      "React",
      "Machine Learning",
      "OCR",
      "Celery",
      "Redis",
      "PostgreSQL",
      "Webhooks",
      "Scikit-learn",
    ],
    image: "/mediintel.png",
    github: "https://github.com/Shivang-Mishra-20/MediIntel",
  },

  {
    id: "p2",
    title: "MindPath – AI-Powered Workforce Analytics Platform",
    description:
      "AI-powered HR analytics platform featuring employee attrition prediction, burnout analysis using NLP, AI-assisted performance reviews, and interactive management dashboards.",
    tech: [
      "Django",
      "React",
      "Scikit-learn",
      "Hugging Face",
      "Gemini",
      "NLP",
      "JWT",
      "REST API",
    ],
    image: "/mindpath.png",
    github: "https://github.com/Shivang-Mishra-20/MindPath",
  },
];

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function isExternal(url?: string) {
  if (!url) return false;
  try {
    if (url.startsWith("#") || url.startsWith("/")) return false;
    return /^(https?:)?\/\//.test(url) || url.includes("://");
  } catch {
    return false;
  }
}

function ProjectCardInner({ p }: { p: Project }) {
  return (
    <>
      <figure className="relative h-56 overflow-hidden">
        {p.image ? (
          <Image
            src={p.image}
            alt={p.title + " screenshot"}
            fill
            className="object-contain bg-white"
          />
        ) : (
          <div className="text-gray-400 text-sm sm:text-base">{p.title}</div>
        )}
      </figure>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-semibold leading-snug text-gray-900">
          {p.title}
        </h3>
        <p className="text-xs sm:text-sm text-gray-600 mt-2">{p.description}</p>

        {p.tech && (
          <div className="mt-3 sm:mt-4 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <span
                key={t}
                className="text-[10px] sm:text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-700"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-3">
            {p.href && (
              <a
                href={p.href}
                target={isExternal(p.href) ? "_blank" : undefined}
                rel={isExternal(p.href) ? "noopener noreferrer" : undefined}
                aria-label={`Open live site for ${p.title}`}
                className="inline-block font-bold bg-red-600 text-white text-xs sm:text-sm px-3 py-1.5 rounded-md hover:bg-red-700 transition"
                onClick={(e) => e.stopPropagation()}
              >
                Live
              </a>
            )}

            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm text-gray-700 hover:underline"
                aria-label={`Open GitHub repo for ${p.title}`}
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={"/github.svg"}
                  alt="GitHub"
                  width={32}
                  height={32}
                  className="inline-block"
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const wrapperClasses =
    "cursor-pointer bg-white rounded-xl shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-1 focus-within:-translate-y-1 overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-300 h-full";

  const handleCardClick = () => {
    if (p.github) {
      window.open(p.github, "_blank", "noopener,noreferrer");
    } else if (p.href) {
      window.open(p.href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <article
      className={wrapperClasses}
      aria-label={p.title}
      role="button"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleCardClick();
        }
      }}
    >
      <ProjectCardInner p={p} />
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#f7f6f2] px-4 sm:px-6 py-12 sm:py-16 md:py-20"
    >
      <motion.div
        className="max-w-6xl w-full mx-auto flex flex-col items-center"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        <motion.h1
          variants={itemVariants}
          className={`${dmSerifSans.className} text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 sm:mb-8 md:mb-10 text-center`}
        >
          Featured Projects
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((p) => (
            <motion.div key={p.id} variants={itemVariants} className="h-full">
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
