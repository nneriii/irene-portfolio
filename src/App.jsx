
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Expertise from "./components/Expertise";
import DataLab from "./components/DataLab";
import OtherProjects from "./components/OtherProjects";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";

import CafeSales from "./pages/CafeSales";
import FoodWaste from "./pages/FoodWaste";
import LendingClub from "./pages/LendingClub";
import TourismDatabase from "./pages/TourismDatabase";
import KostFind from "./pages/KostFind";

import "./App.css";

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <DataLab />
        <OtherProjects />
        <Experience />
        <Achievements />
        <Contact />
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/projects/cafe-sales"
          element={<CafeSales />}
        />

        <Route
          path="/projects/food-waste"
          element={<FoodWaste />}
        />

        <Route
          path="/projects/lending-club"
          element={<LendingClub />}
        />

        <Route
          path="/projects/tourism-database"
          element={<TourismDatabase />}
        />

        <Route
          path="/projects/kostfind"
          element={<KostFind />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;