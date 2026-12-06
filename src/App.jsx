import { useState } from 'react'
import { DemoBanner } from './components/common/DemoBanner'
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
 * Root application assembling the Fitlife Gym Guntur concept demo homepage.
 */
function App() {
  const [selectedPlan, setSelectedPlan] = useState('')

  return (
    <div className="app-shell">
      <DemoBanner />
      <Navbar />
      <main className="app-main">
        <Hero />
        <About />
        <Programs />
        <Trainers />
        <MembershipPlans onSelectPlan={setSelectedPlan} />
        <Gallery />
        <Contact selectedPlan={selectedPlan} />
      </main>
      <Footer />
    </div>
  )
}

export default App
