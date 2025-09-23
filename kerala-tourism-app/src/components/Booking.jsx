import React, { useState } from "react";

const DISTRICTS = [
  { id: 1, name: "Thiruvananthapuram" },
  { id: 2, name: "Kollam" },
  { id: 3, name: "Pathanamthitta" },
  { id: 4, name: "Alappuzha" },
  { id: 5, name: "Kottayam" },
  { id: 6, name: "Idukki" },
  { id: 7, name: "Ernakulam" },
  { id: 8, name: "Thrissur" },
  { id: 9, name: "Palakkad" },
  { id: 10, name: "Malappuram" },
  { id: 11, name: "Kozhikode" },
  { id: 12, name: "Wayanad" },
  { id: 13, name: "Kannur" },
  { id: 14, name: "Kasaragod" }
];

const HOTEL_LINKS = [
  { name: "Booking.com", baseUrl: "https://www.booking.com/searchresults.html?ss=" },
  { name: "MakeMyTrip", baseUrl: "https://www.makemytrip.com/hotels/" } // plain hotel home page
];

const TRANSPORT_LINKS = [
  { name: "Book Bus Ticket", url: "https://onlineksrtcswift.com/" },
  { name: "Book Train Ticket", url: "https://www.irctc.co.in/nget/train-search" },
  { name: "Book Flight Ticket", url: "https://www.air.irctc.co.in/" }
];

function DistrictBooking({ district, onBack }) {
  const encoded = encodeURIComponent(district.name);
  return (
    <div className="card-form" style={{ textAlign: "center", marginTop: "1rem" }}>
      <button className="card-form button" onClick={onBack} style={{ marginBottom: "1rem", marginRight: "0.5rem" }}>
        Back to Districts
      </button>
      <h3>{district.name} Accommodation</h3>
      <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", marginBottom: "1.5rem" }}>
        <button
          className="card-form button"
          onClick={() => window.open(HOTEL_LINKS[0].baseUrl + encoded, "_blank")}
        >
          Booking.com
        </button>
        <button
          className="card-form button"
          onClick={() => window.open(HOTEL_LINKS[1].baseUrl, "_blank")}
        >
          MakeMyTrip
        </button>
      </div>
    </div>
  );
}

export default function Booking({ destination }) {
  const [showStay, setShowStay] = useState(false);
  const [showTransport, setShowTransport] = useState(false);
  const [selectedBookingDistrict, setSelectedBookingDistrict] = useState(null);

  // Split districts into rows of 2 for display
  const districtRows = [];
  for (let i = 0; i < DISTRICTS.length; i += 2) {
    districtRows.push(DISTRICTS.slice(i, i + 2));
  }

  return (
    <div className="card-form">
      <h2>Book your trip to {destination.name}</h2>
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        <button
          className="card-form button"
          onClick={() => {
            setShowStay(prev => !prev);
            setShowTransport(false);
            setSelectedBookingDistrict(null);
          }}
          disabled={selectedBookingDistrict !== null}
        >
          Choose Accommodation
        </button>
        <button
          className="card-form button"
          onClick={() => {
            setShowTransport(prev => !prev);
            setShowStay(false);
            setSelectedBookingDistrict(null);
          }}
        >
          Choose Transport
        </button>
      </div>

      {/* Accommodation options */}
      {showStay && selectedBookingDistrict === null && (
        <>
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "1.5rem",
            marginBottom: "2rem"
          }}>
            <button
              className="card-form button"
              onClick={() => window.open(HOTEL_LINKS[0].baseUrl + encodeURIComponent(destination.name), "_blank")}
            >
              Booking.com
            </button>
            <button
              className="card-form button"
              onClick={() => window.open(HOTEL_LINKS[1].baseUrl, "_blank")}
            >
              MakeMyTrip
            </button>
          </div>
          {/* District grid: 2 columns per row */}
          <div>
            {districtRows.map((row, idx) => (
              <div key={idx} style={{
                display: "flex",
                justifyContent: "center",
                gap: "1.5rem",
                marginBottom: "1rem"
              }}>
                {row.map(d => (
                  <div
                    key={d.id}
                    className="destination-card"
                    onClick={() => setSelectedBookingDistrict(d)}
                    style={{
                      cursor: "pointer",
                      flex: 1,
                      minWidth: 0
                    }}
                  >
                    <h3>{d.name}</h3>
                  </div>
                ))}
                {/* If last row has only one district, add empty for spacing */}
                {row.length === 1 && <div style={{ flex: 1, minWidth: 0 }} />}
              </div>
            ))}
          </div>
        </>
      )}

      {/* Transport options */}
      {showTransport && (
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "1.5rem",
          flexWrap: "wrap",
          marginBottom: "2rem"
        }}>
          {TRANSPORT_LINKS.map(({ name, url }) => (
            <button
              key={name}
              className="card-form button"
              onClick={() => window.open(url, "_blank")}
              style={{ marginBottom: "1rem" }}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      {/* District-specific booking */}
      {selectedBookingDistrict && (
        <DistrictBooking
          district={selectedBookingDistrict}
          onBack={() => setSelectedBookingDistrict(null)}
        />
      )}
    </div>
  );
}