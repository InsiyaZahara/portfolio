import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "Insiya Zahara · Full-Stack Developer",
  description: "MCA Graduate · MERN Stack Developer · Data Analytics Enthusiast based in Allahabad, India.",
  keywords: ["Insiya Zahara", "portfolio", "MERN stack", "full-stack developer", "data analyst", "React developer"],
  openGraph: {
    title: "Insiya Zahara · Full-Stack Developer",
    description: "MCA Graduate · MERN Stack · Data Analytics · Based in India",
    url: "https://insiya-portfolio.vercel.app",
    siteName: "Insiya Zahara Portfolio",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen grid-bg">
        <ScrollProgress />
        <div
          className="fixed top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(0,255,224,0.06) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <div
          className="fixed bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(191,90,242,0.06) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <Navbar />
        <main className="pt-16 relative z-10">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
