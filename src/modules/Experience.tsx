// modules/experience.tsx
"use client";

import { dmSerifSans } from "@/lib/fonts";
import Image from "next/image";
import React from "react";
import { motion, Variants } from "framer-motion";

type ExperienceItem = {
  id: string;
  role: string;
  period: string;
  points: string[];
  company: {
    name: string;
    location: string;
    logo?: string;
  };
};

const experiences: ExperienceItem[] = [
  {
    id: "exp-resilience",
    role: "AI Product Intern",
    period: "May 2026 – Aug 2026",
    points: [
      "Executed end-to-end testing of AI healthcare chatbot systems, uncovering conversational failures, workflow bottlenecks, and response-quality issues.",
      "Analyzed chatbot behavior across diverse user scenarios, identifying hallucinations, context-retention problems, and recommendation inaccuracies.",
      "Implemented structured AI response validation, parsing, and workflow orchestration to improve reliability.",
      "Conducted research and validation for the Mood Domain Recommendation System, evaluating recommendation quality, user relevance, and potential improvement areas.",
    ],
    company: {
      name: "Resilience Health Pvt Ltd (Silver Oak Health)",
      location: "Remote",
      logo: "/logos/SOH.png",
    },
  },

  {
    id: "exp-research",
    role: "Research Collaborator",
    period: "Jun 2025 – Present",
    points: [
      "Co-created the Chessboard Model, an agent-based framework designed to simulate self-limiting dynamics and economic collapse scenarios in AI-driven economies.",

      "Investigated workforce displacement, productivity shifts, and economic sustainability challenges arising from large-scale AI automation.",

      "Co-authored the research manuscript 'The Self-Limiting Dynamics of AI Automation', currently under review for publication.",

      "Applied agent-based modelling techniques to analyze interactions between automated systems, labor markets, and economic sustainability.",
    ],
    company: {
      name: "VIT Bhopal University",
      location: "Remote",
      logo: "/logos/VIT.png",
    },
  },

  {
    id: "exp-ssb",
    role: "Web Development Intern",
    period: "Jul 2025 – Aug 2025",
    points: [
      "Launched the official educational platform using HTML5, CSS3, and JavaScript, delivering a complete course catalog and student portal.",

      "Built an interactive registration workflow with real-time validation, reducing form abandonment by 20% and increasing registrations by 7%.",

      "Optimized Core Web Vitals through performance-focused improvements, achieving a 75th percentile load time of 2.01 seconds.",

      "Enhanced user experience across desktop and mobile devices through responsive design and frontend optimization.",
    ],
    company: {
      name: "SSB Excellence",
      location: "Remote",
      logo: "/logos/RFB_SSB.png",
    },
  },

  {
    id: "exp-rfb",
    role: "Web Development Intern",
    period: "Apr 2025 – May 2025",
    points: [
      "Designed and launched the institution’s site, including Courses, About Us, Success Stories, Contact, achieving a mobile-friendly layout within 4 weeks.",

      "Created course listing modules and contact form workflows; added student testimonial carousel, boosted time-on-page by 25%.",

      "Reduced page load time by 35% through lazy-loading images & cleaning up unused CSS, fixed layout bugs across Chrome and Firefox.",

      "Enhanced user experience across desktop and mobile devices through responsive design and frontend optimization.",
    ],
    company: {
      name: "SSB Excellence",
      location: "Remote",
      logo: "/logos/SSB_Excellence.png",
    },
  },
];

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Experience() {
  const scrollToContact = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const container = document.getElementById("scroll-container");
    const target = document.getElementById("contact");

    if (container && target) {
      const containerRect = container.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      container.scrollTo({
        top: container.scrollTop + (targetRect.top - containerRect.top),
        behavior: "smooth",
      });
    } else {
      try {
        history.replaceState(null, "", "#contact");
      } catch {
        window.location.hash = "contact";
      }
    }
  };

  return (
    <section
      id="experience"
      className="bg-white px-6 py-16 flex flex-col"
      aria-labelledby="experience-heading"
    >
      <motion.div
        className="max-w-4xl mx-auto w-full"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        <motion.h2
          variants={itemVariants}
          id="experience-heading"
          className={`${dmSerifSans.className} text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-10 md:mb-12`}
        >
          Experience
        </motion.h2>

        <div className="relative">
          {/* vertical line (desktop only) */}
          <div className="hidden md:block absolute left-0 top-0 bottom-0 w-0.5 bg-gray-300" />


          <ol className="space-y-6 md:space-y-8">
            {experiences.map((exp) => (
              <motion.li
                key={exp.id}
                variants={itemVariants}
                className="md:pl-12 relative"
              >
                <div className="hidden md:flex absolute left-0 top-8 -translate-x-1/2">
                  <div className="w-4 h-4 bg-orange-500 rounded-full ring-4 ring-white shadow-md" />
                </div>
                <article className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 md:p-7 hover:shadow-md transition">
                  <header className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {exp.company.name} • {exp.company.location}
                      </p>
                    </div>
                    <span className="inline-block self-start text-xs font-medium bg-gray-100 text-gray-700 px-3 py-1 rounded-full whitespace-nowrap">
                      {exp.period}
                    </span>
                  </header>

                  <ul className="list-disc pl-4 sm:pl-5 mt-4 space-y-2.5 text-gray-700 text-sm sm:text-base">
                    {exp.points.map((p, i) => (
                      <li key={i} className="leading-relaxed">
                        {p}
                      </li>
                    ))}
                  </ul>

                  <footer className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-md bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-100">
                        {exp.company.logo ? (
                          <Image
                            src={exp.company.logo}
                            alt={exp.company.name}
                            width={36}
                            height={36}
                            className="object-contain"
                          />
                        ) : (
                          <div className="text-xs text-gray-400">Logo</div>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {exp.company.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {exp.company.location}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={scrollToContact}
                      className="text-sm font-semibold text-[#ed501f] hover:underline"
                    >
                      Get in touch
                    </button>
                  </footer>
                </article>
              </motion.li>
            ))}
          </ol>
        </div>
      </motion.div>
    </section>
  );
}
