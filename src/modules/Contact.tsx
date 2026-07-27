"use client";

import Link from "next/link";
import { Mail, Linkedin, Github, FileText } from "lucide-react";
import { motion, Variants } from "framer-motion";

type SocialLinkProps = {
  href: string;
  label: string;
  icon: React.ReactNode;
  external?: boolean;
  className?: string;
};

function SocialLink({
  href,
  label,
  icon,
  external = true,
  className = "",
}: SocialLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={label}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-md ${className} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-300 transition`}
    >
      {icon}
      <span className="text-sm font-semibold">{label}</span>
    </a>
  );
}

// typed variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <section
      id="contact"
      className="bg-white px-6 py-24 md:py-20 min-h-screen flex justify-center items-start md:items-center scroll-mt-28 md:scroll-mt-32"
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8 text-center"
      >
        <motion.h2
          variants={itemVariants}
          className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 font-logo"
        >
          Let’s build something together
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-gray-600 mb-6 max-w-2xl mx-auto text-sm md:text-base"
        >
          I&apos;m always open to interesting ideas, collaborations, or
          full-time opportunities. If you&apos;ve got something in mind,
          let&apos;s talk.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-4"
        >
          <SocialLink
            href="mailto:shivang.m04@gmail.com"
            label="Email me"
            icon={<Mail size={16} />}
            external={false}
            className="bg-[#ed501f] text-white shadow-md hover:shadow-lg"
          />

          <SocialLink
            href="https://www.linkedin.com/in/shivang-mishra20"
            label="LinkedIn"
            icon={<Linkedin size={16} />}
            className="bg-white border border-gray-200 text-gray-800 shadow-sm hover:shadow-md"
          />

          <SocialLink
            href="https://github.com/Shivang-Mishra-20"
            label="GitHub"
            icon={<Github size={16} />}
            className="bg-white border border-gray-200 text-gray-800 shadow-sm hover:shadow-md"
          />

          <SocialLink
            href="https://leetcode.com/u/Shivang-Mishra"
            label="LeetCode"
            icon={
              <svg role="img" viewBox="0 0 24 24" width={16} height={16}>
                <path
                  fill="#FFA116"
                  d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.58.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.168L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0z"
                />
                <path
                  fill="#262626"
                  d="M10.617 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"
                />
              </svg>
            }
            className="bg-white border border-gray-200 text-gray-800 shadow-sm hover:shadow-md"
          />
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-gray-600"
        >
          <a
            href="/Shivang_Mishra_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View resume"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white border border-gray-200 text-gray-800 text-sm font-semibold shadow-sm hover:bg-gray-900 hover:text-white hover:border-gray-900 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-300"
          >
            <FileText size={16} />
            Download resume
          </a>

          <span className="hidden sm:inline-block">•</span>

          <Link href="#home" className="hover:underline">
            Back to top
          </Link>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-xs text-gray-400 mt-6"
        >
          Designed & built by <strong>Shivang Mishra</strong>. © {year}
        </motion.p>
      </motion.div>
    </section>
  );
}
