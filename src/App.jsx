
import './App.css'
import Navbar from "./components/Navbar/Navbar"
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import CircularGallery from './components/CircularGallery/CircularGallery';
import Testimonials from './components/Testimonials/Testimonials';
import FAQ from './components/FAQ/FAQ';
import Footer from './components/Footer/Footer';
import ContactUs from "./components/ContactUs/ContactUs";

function App() {
  

  return (
    <>
    <Navbar/>
    <Hero />
    <About />
    <h2>Photos</h2>
    <CircularGallery
      items={[
        { image: '/p1.jpg', text: 'Image 1' },
        { image: '/p2.jpg', text: 'Image 2' },
        { image: '/p3.jpg', text: 'Image 3' },
        { image: '/p4.jpg', text: 'Image 4' },
        { image: '/p5.jpg', text: 'Image 5' },
        { image: '/p6.jpg', text: 'Image 6' },
        { image: '/p7.jpg', text: 'Image 7' },
        { image: '/p8.jpg', text: 'Image 8' },
        { image: '/p9.jpg', text: 'Image 9' },
      ]}
    />
    <Testimonials />
    <FAQ />
    <ContactUs/>
    <Footer />
    </>
  )
}

export default App
