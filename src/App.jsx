import './App.css'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import KeyTopics from './components/KeyTopics'
import Navigation from './components/Navigation'
import PastSummits from './components/PastSummits'
import SummitHighlights from './components/SummitHighlights'
import './styles/shared.css'

function App() {
  return (
    <div className="App">
      <Navigation />
      <HeroSection />
      <SummitHighlights />
      <PastSummits />
      <KeyTopics />
      <CallToAction />
      <Footer />
    </div>
  )
}

export default App
