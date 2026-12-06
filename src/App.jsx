import { useState } from 'react'
import { DemoBanner } from './components/common/DemoBanner'
import { Reveal } from './components/common/Reveal'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Programs } from './components/sections/Programs'
import { Trainers } from './components/sections/Trainers'
import { MembershipPlans } from './components/sections/MembershipPlans'
import { Gallery } from './components/sections/Gallery'
import { Contact } from './components/sections/Contact'
import './App.css'

/**
 * Root application assembling the reusable gym website template sections.
 */
function App() {
  const [selectedPlan, setSelectedPlan] = useState('')

  return (
    <div className="app-shell">
      <DemoBanner />
      <Navbar />
      <main className="app-main">
        <Hero />
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Programs />
        </Reveal>
        <Reveal>
          <Trainers />
        </Reveal>
        <Reveal>
          <MembershipPlans onSelectPlan={setSelectedPlan} />
        </Reveal>
        <Reveal>
          <Gallery />
        </Reveal>
        <Reveal>
          <Contact selectedPlan={selectedPlan} />
        </Reveal>
      </main>
      <Footer />
    </div>
  )
}

export default App
