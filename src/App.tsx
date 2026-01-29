import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import RequestDemoForm from './components/RequestDemoForm'
import FeaturesGrid from './components/FeaturesGrid'
import IntegrateWorkTools from './components/IntegrateWorkTools'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <RequestDemoForm />
      <FeaturesGrid />
      <IntegrateWorkTools />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default App
