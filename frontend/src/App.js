import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { Hero } from "./components/Hero";
import { OurStory } from "./components/OurStory";
import { Schedule } from "./components/Schedule";
import { Venue } from "./components/Venue";
import { RSVP } from "./components/RSVP";
import { Footer } from "./components/Footer";

const Home = () => {
  return (
    <div data-testid="wedding-home" className="w-full bg-[#FFFBF2]">
      <Hero />
      <OurStory />
      <Schedule />
      <Venue />
      <RSVP />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#FFFBF2",
            color: "#2C1E16",
            border: "1px solid rgba(197,160,89,0.5)",
            borderRadius: 2,
            fontFamily: "Montserrat, sans-serif"
          }
        }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
