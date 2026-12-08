import FlightDetails from "./FlightDetails";
import FlightPrice from "./FlightPrice";

function FlightCard({ flight }) {
  return (
    <div className="flight-card">
      <div className="airline">
        <h2>✈️ {flight.airline}</h2>
        <p>{flight.flightNo}</p>
      </div>

      <FlightDetails flight={flight} />
      <FlightPrice price={flight.price} />
    </div>
  );
}

export default FlightCard;