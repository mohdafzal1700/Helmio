import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Services from './Components/Services'
import Reviews from './Components/Reviews'
import Contact from './Components/Contact'

export default function App() {
  return (
    <div className="font-sans">
            <Hero />
            <Services/>

            <Contact />
    </div>
  )
}