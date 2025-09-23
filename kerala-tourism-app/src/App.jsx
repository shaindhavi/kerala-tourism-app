import React, { useState } from "react";
import DestinationCard from "./components/DestinationCard";
import Booking from "./components/Booking";
import Reviews from "./components/Reviews";
import TripPlanner from "./components/TripPlanner";
import "./index.css";

// ✅ if using local logo file
// import logo from "./assets/logo.png";

export default function App() {
  const [view, setView] = useState("destinations");
  const [selectedDestination, setSelectedDestination] = useState(null);

  const destinations = [
    { id: 1, name: "Thiruvananthapuram", shortDescription: "Capital city of Kerala", image: "https://s7ap1.scene7.com/is/image/incredibleindia/padmanabhaswamy-temple-thiruvananthapuram-kerala?qlt=82&ts=1742156290687" },
    { id: 2, name: "Kollam", shortDescription: "Famous for backwaters and cashew", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/9c/f4/af/worlds-largest-bird-sculpture.jpg?w=500&h=400&s=1" },
    { id: 3, name: "Pathanamthitta", shortDescription: "Pilgrim hub with Sabarimala", image: "https://subinraj.epizy.com/wp-content/uploads/2022/07/Pathanamthitta-Kerala.jpeg" },
    { id: 4, name: "Alappuzha", shortDescription: "Known as the Venice of the East", image: "https://images.ctfassets.net/cypk3gnrfs78/6DTkvF6aJQDYJZQ4EbPjyx/72b533aae79523a16d4b6b016af1168a/Alappuzha.jpeg?q=90&fm=jpg&fl=progressive" },
    { id: 5, name: "Kottayam", shortDescription: "Land of letters, lakes, and latex", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEji_zfXcXCFSXnEhaie1uU2Q5QoZ-00pYLUPz6RtDmCYwcNUxPrJewy4MDWYhmuIBA05WkDeLd0NNvcisatNy-kGzzVRQe7ngMPFZ9vsRkTbBRjD6pbIbpDUHhwENVfCt1BS3Aucfgn8f5J/s1600/1.jpg" },
    { id: 6, name: "Idukki", shortDescription: "Hill station and wildlife sanctuary", image: "https://keralatourism.travel/images/destinations/places-to-visit/idukki/munnar-idukki-kerala-tourism-entry-fee-timings-holidays-reviews-small.jpg" },
    { id: 7, name: "Ernakulam", shortDescription: "Commercial capital, Kochi city", image: "https://img.onmanorama.com/content/dam/mm/en/archive/travel/kerala/images/2025/7/9/ernakulam-kerala-tourism.jpg?w=1120&h=583" },
    { id: 8, name: "Thrissur", shortDescription: "Cultural capital, Thrissur Pooram", image: "https://www.deccanchronicle.com/h-upload/2024/10/03/1848243-gmktvykxgaanxcl.webp" },
    { id: 9, name: "Palakkad", shortDescription: "Granary of Kerala", image: "https://www.paradise-kerala.com/blog/wp-content/uploads/2022/11/26677079964_fac640c391_b.jpg" },
    { id: 10, name: "Malappuram", shortDescription: "Historic mosques and football hub", image: "https://www.atlastravel.in/blog/wp-content/uploads/2024/12/Kottakkunnu.jpg" },
    { id: 11, name: "Kozhikode", shortDescription: "City of spices, Calicut", image: "https://www.dtpckozhikode.com/uploads/picture_gallery/gallery_images/kozhikode-beach-2-20230509170339267388.webp" },
    { id: 12, name: "Wayanad", shortDescription: "Wildlife and waterfalls", image: "https://www.tourmyindia.com/blog//wp-content/uploads/2021/03/Wayanad-Kerala.jpg" },
    { id: 13, name: "Kannur", shortDescription: "Land of Theyyam and beaches", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiaZZT9JAO1wuJFNMOuR3QPushJl3jG2ztXw&s" },
    { id: 14, name: "Kasaragod", shortDescription: "Famous for Bekal Fort", image: "https://www.keralatourism.org/images/destination/large/aquatourism_in_kasaragod20131107114603_306_1.jpg" }
  ];

  const handleSelect = (id) => {
    const dest = destinations.find(d => d.id === id);
    setSelectedDestination(dest);
    setView("booking");
  }

  return (
    <div>
      {/* ✅ Navbar with logo + title */}
      <nav className="navbar">
 <div className="navbar-logo">
  <img src="C:\Users\shain\OneDrive\Desktop\hackathon (kerala tourism)\kerala-tourism-app\public\logo 1.png" alt="Kerala Tourism Logo" />
</div>
  <div className="navbar-title">
    Kerala Tourism
  </div>
</nav>


      {/* Navigation Buttons */}
      <div className="nav-buttons">
        <button onClick={() => setView("destinations")}>Destinations</button>
        <button onClick={() => setView("booking")} disabled={!selectedDestination}>Booking</button>
        <button onClick={() => setView("reviews")} disabled={!selectedDestination}>Reviews</button>
        <button onClick={() => setView("tripPlanner")} disabled={!selectedDestination}>Trip Planner</button>
      </div>

      {/* Conditional Views */}
      {view === "destinations" && (
        <div className="cards-container">
          {destinations.map(dest => (
            <DestinationCard key={dest.id} destination={dest} onSelect={handleSelect} />
          ))}
        </div>
      )}

      {view === "booking" && selectedDestination && <Booking destination={selectedDestination} />}
      {view === "reviews" && selectedDestination && <Reviews destination={selectedDestination} />}
      {view === "tripPlanner" && selectedDestination && <TripPlanner destination={selectedDestination} />}
    </div>
  );
}
