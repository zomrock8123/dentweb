import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Treatments from '../components/Treatments'
import Testimonials from '../components/Testimonials'
import Appointment from '../components/Appointment'
import WhatsAppFloat from '../components/WhatsAppFloat'
import useFadeIn from "../hooks/useFadeIn";
import Location from "../components/Location";
import BeforeAfter from "../components/BeforeAfter";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Treatments />
      <Testimonials />
      <Location />
      <Appointment />
      <WhatsAppFloat />
    </>
  )
}

export default Home