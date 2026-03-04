import DevHero from "./sections/DevHero";
import DevStats from "./sections/DevStats";
import DevProjects from "./sections/DevProjects";
import DevServices from "./sections/DevServices";
import DevTestimonials from "./sections/DevTestimonials";
import DevContact from "./sections/DevContact";
import Skills from "./sections/Skills";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#cfcfcf]">
      
      {/* Page Container */}
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-10">
        
        {/* Hero Section */}
        <DevHero />

        {/* Stats Section */}
        <DevStats />

        
        {/* Skills */}
        <Skills />

        {/* Projects */}
        <DevProjects />

        {/* Services / Skills */}
        <DevServices />

        {/* Testimonials */}
        <DevTestimonials />

        {/* Contact */}
        <DevContact />
        {/* Footer */}
        <Footer />


        <div className="pointer-events-none fixed inset-0 -z-10">
  <div className="absolute inset-0 bg-[#cfcfcf]" />
  {/* dark blobs */}
  <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-black/15 blur-[120px]" />
  <div className="absolute top-40 -right-40 h-[520px] w-[520px] rounded-full bg-black/10 blur-[120px]" />
  {/* lime glow */}
  <div className="absolute bottom-[-120px] left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#b6ff3c]/25 blur-[120px]" />
</div>

      </div>

    </div>
  );
}