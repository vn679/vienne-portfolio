import { Navbar } from "@/components/nav-bar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProjectsSection } from "@/components/projects-section"
import { FooterSection } from "@/components/footer"

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F4EB] font-sans antialiased">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 space-y-10 pb-16">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <FooterSection />
      </main>
    </div>
  )
}