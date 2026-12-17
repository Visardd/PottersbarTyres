import React from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import MobileBar from "./components/MobileBar";

const App = () => (
  <div className="min-h-screen bg-ink text-white">
    <Navbar />
    <main>
      <Hero />
      <Ticker />
      <Stats />
      <Services />
      <Gallery />
      <About />
      <Reviews />
      <Contact />
    </main>
    <Footer />
    <MobileBar />
    <SpeedInsights />
    <Analytics />
  </div>
);

export default App;
