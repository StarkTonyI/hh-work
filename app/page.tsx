import Hero from './_sections/Hero/Hero';
import MainSection from './_sections/mainSection';
import AdvantagesCards from './_sections/Advantages/intdex';
import TechStack from './_sections/TechStack';
import Reviews from './_sections/Reviews';
import { Metadata } from 'next';


export const metadata: Metadata = {
  metadataBase: new URL('https://your-project.com'),
  title: "The Best Website Ever | Scalable 120K TPS Blockchain",
  description: "Fastest blockchain with 120K TPS, AI-based security, and Proof of Stake. Explore our tech stack and enterprise solutions.",
  keywords: ["Blockchain", "Web3", "High-speed network", "AI Security"],
  
  openGraph: {
    title: "The Best Website Ever | Scalable Blockchain",
    description: "High-speed 120K TPS blockchain with AI-security core.",
    url: "https://your-project.com",
    siteName: "ProjectName",
    images: [
      {
        url: "/mainPageGroup.png", // Файл в public
        width: 1200,
        height: 630,
        alt: "Blockchain Platform Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "The Best Website Ever",
    description: "120K TPS Blockchain Technology",
    images: ["/mainPageGroup.png"], // Twitter тоже хочет видеть картинку
    creator: "@your_handle",
  },

  alternates: {
    canonical: "/",
  },
};
export default function Home() {



  return (
  <main>
    <Hero/>
    <MainSection/>
    <TechStack/>
    <AdvantagesCards/>
    <Reviews/>
  </main>
  )
}
