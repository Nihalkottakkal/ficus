import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import ProductionSection from './components/ProductionSection'
import DigitalMarketing from './components/DigitalMarketing'
import AnimationVFX from './components/AnimationVFX'
import BrandIdentity from './components/BrandIdentity'
import DubbingAudio from './components/DubbingAudio'
import SocialMediaScroll from './components/SocialMediaScroll'
import ProcessScroll from './components/ProcessScroll'
import IndustriesEdge from './components/IndustriesEdge'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-[#111111] text-white font-sans">
      <Navbar />
      <Hero />
      <About />
      <ProductionSection />
      <DigitalMarketing />
      <AnimationVFX />
      <BrandIdentity />
      <DubbingAudio />
      <SocialMediaScroll />
      <ProcessScroll />
      <IndustriesEdge />
      <CTA />
      <Footer />
    </div>
  )
}
