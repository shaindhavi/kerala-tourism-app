import React from "react";

const HOTEL_LINKS = [
  { name: "Booking.com", baseUrl: "https://www.booking.com/searchresults.html?ss=" },
  { name: "MakeMyTrip", baseUrl: "https://www.makemytrip.com/hotels/search?city=" }
];

export default function DistrictDetails({ destination, onBack }) {
  const encoded = encodeURIComponent(destination.name);
  return (
    <div style={{padding: "2rem", textAlign: "center"}}>
      <button onClick={onBack}>← Back to Destinations</button>
      <h2>{destination.name}</h2>
      <p>{destination.shortDescription}</p>
      <img src={destination.image} alt={destination.name} style={{maxWidth: "350px", margin: "1rem 0"}} />
      <div style={{marginTop: "2rem"}}>
        <h3>Accommodation Booking</h3>
        <button style={{marginRight: "1rem"}} onClick={() => window.open(HOTEL_LINKS[0].baseUrl + encoded, "_blank")}>
          View on Booking.com
        </button>
        <button onClick={() => window.open(HOTEL_LINKS[1].baseUrl + encoded, "_blank")}>
          View on MakeMyTrip
        </button>
      </div>
    </div>
  );
}