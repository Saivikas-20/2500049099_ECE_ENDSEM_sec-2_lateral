import FlightCard from "./components/FlightCard";
import "./App.css";

function App() {

  const flights = [
    {
      airline: "IndiGo",
      flightNo: "6E 234",
      from: "Vijayawada (VGA)",
      to: "Hyderabad (HYD)",
      departureTime: "08:30 AM",
      arrivalTime: "09:45 AM",
      duration: "1h 15m",
      price: 3500
    },
    {
      airline: "Air India Express",
      flightNo: "IX 456",
      from: "Vijayawada (VGA)",
      to: "Bangalore (BLR)",
      departureTime: "11:00 AM",
      arrivalTime: "12:30 PM",
      duration: "1h 30m",
      price: 4200
    }
  ];

  return (
    <div className="container">
      <h1>✈ Flight Booking</h1>
      <p>Find your perfect flight</p>

      {flights.map((flight, index) => (
        <FlightCard key={index} flight={flight} />
      ))}
    </div>
  );
}

export default App;