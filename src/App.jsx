import './index.css'
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import CompanyLogo from "./components/CompanyLogo"
import PurposeSection from './components/PurposeSection'
import Features from './components/Features.jsx'
import Schedules from './components/Schedules.jsx'
import Services from './components/Services.jsx'
import Testimonials from './components/Testimonials.jsx'
import Newsletter from './components/NewsLetter.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <div id="home"><Hero /></div>
      <CompanyLogo />
      <PurposeSection />
      {/* Assuming 'Features' is your 'About' section */}
      <div id="about"><Features /></div>
      <Schedules />
      <div id="services"><Services /></div>
      <div id="testimonials"><Testimonials /></div>
      {/* Newsletter already has id="newsletter" inside its own file */}
      <Newsletter />
      <Footer />
    </>
  )
}

export default App;