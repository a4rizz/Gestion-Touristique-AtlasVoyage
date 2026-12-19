import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AtlasVoyageDesktop from './pages/AtlasVoyageDesktop';
import Destinations from './pages/Destinations';
import Experiences from './pages/Experiences';
import Hero from './pages/Hero';
import PlanYourJourney from './pages/PlanYourJourney';
import SignatureJourneys from './pages/SignatureJourneys';
import TravelerStories from './pages/TravelerStories';
function App() {
  return (
    <BrowserRouter>
        <Routes>
			<Route path="/" element={<AtlasVoyageDesktop />} />
			<Route path="/AtlasVoyageDesktop" element={<AtlasVoyageDesktop />} />
			<Route path="/Destinations" element={<Destinations />} />
			<Route path="/Experiences" element={<Experiences />} />
			<Route path="/Hero" element={<Hero />} />
			<Route path="/PlanYourJourney" element={<PlanYourJourney />} />
			<Route path="/SignatureJourneys" element={<SignatureJourneys />} />
			<Route path="/TravelerStories" element={<TravelerStories />} />
        </Routes>
    </BrowserRouter>
  );
}
export default App;