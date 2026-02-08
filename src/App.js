import React from 'react';
import './App.css';
import Hero from './components/Hero';
import About from './components/About';
import Amenities from './components/Amenities';
import FloorPlans from './components/FloorPlans';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import SpecialOffer from './components/SpecialOffer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <SpecialOffer />
      <About />
      <Amenities />
      <FloorPlans />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;

