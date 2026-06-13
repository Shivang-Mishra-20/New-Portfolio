import { dmSerifSans } from "@/lib/fonts";
import Image from "next/image";

export default function AboutPage() {
  return (
    <section
      id="about"
      className="
        bg-white 
        flex items-start md:items-center justify-center
        px-4 sm:px-6
        py-16 sm:py-20 md:py-24
        md:min-h-screen
        scroll-mt-24 md:scroll-mt-28
      "
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl w-full items-center">
        {/* IMAGE */}
        <div className="flex justify-center">
          <Image
            src="/aboutImg.svg"
            alt="About Image"
            width={500}
            height={500}
            className="
              object-contain rounded-2xl
              max-w-xs sm:max-w-sm md:max-w-md
            "
          />
        </div>

        {/* TEXT CONTENT */}
        <div className="px-0 sm:px-4 md:px-6">
          <h2
            className={`${dmSerifSans.className}
              text-3xl sm:text-4xl md:text-6xl lg:text-7xl
              font-bold mb-5 sm:mb-6
            `}
          >
            About Me
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-4 leading-relaxed">
            Hello! I'm Shivang Mishra, a Computer Science student specializing
            in Artificial Intelligence and Machine Learning at VIT Bhopal
            University. I enjoy building intelligent applications, full-stack
            products, and software solutions that solve meaningful problems and
            deliver real value to users.
          </p>

          <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
            My interests span artificial intelligence, machine learning, product
            development, and modern web technologies. Whether it's developing
            AI-powered applications, designing scalable systems, or turning
            ideas into polished products, I enjoy taking projects from concept
            to deployment and continuously improving them through real-world
            feedback.
          </p>
        </div>
      </div>
    </section>
  );
}
