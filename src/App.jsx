import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VideoShowcase from './components/VideoShowcase'
import Services from './components/Services'
import Process from './components/Process'
import Tracking from './components/Tracking'
import Analytics from './components/Analytics'
import AppFeatures from './components/AppFeatures'
import Testimonials from './components/Testimonials'
import OpportunityShowcase from './components/OpportunityShowcase'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="relative bg-canvas text-zinc-400">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute -right-40 top-2/3 h-96 w-96 rounded-full bg-accent/5 blur-[120px]" />
      </div>

      <Navbar />
      <main>
        <Hero />
        <VideoShowcase />
        <Services />
        <Process />
        <Tracking />
        <Analytics />
        <AppFeatures />
        <Testimonials />
        <OpportunityShowcase />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
