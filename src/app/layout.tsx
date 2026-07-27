import type { Metadata } from "next";
import "./globals.css";
import {
  geistSans,
  geistMono,
  bebasNeue,
  dmSerifSans,
  storyScript,
} from "@/lib/fonts";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "Shivang Mishra | AI & Full Stack Developer",
  description:
    "Computer Science student specializing in AI & Machine Learning, building full-stack applications, data-driven systems, and scalable software products.",

  metadataBase: new URL("https://portfolio-sable-psi-30.vercel.app"),

  openGraph: {
    title: "Shivang Mishra | Portfolio",
    description:
      "Projects, research, and experience in AI, machine learning, full-stack development, and software engineering.",
    url: "https://portfolio-sable-psi-30.vercel.app",
    siteName: "Shivang Mishra Portfolio",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Shivang Mishra Portfolio",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Shivang Mishra | Portfolio",
    description:
       "Computer Science student sharing projects, research, and work in AI, machine learning, and software engineering.",
    images: ["/og.png"],
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} ${dmSerifSans.variable} ${storyScript.variable} antialiased bg-[#f7f6f2]`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
