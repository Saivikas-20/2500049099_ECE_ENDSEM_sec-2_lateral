function FlightDetails({ flight }) {
  return (
    <div className="flight-details">

      <div>
        <h2>{flight.departureTime}</h2>
        <p>{flight.from}</p>
      </div>

      <div className="duration">
        <p>{flight.duration}</p>
        <span>────────✈────────</span>
        <p>Non-stop</p>
      </div>

      <div>
        <h2>{flight.arrivalTime}</h2>
        <p>{flight.to}</p>
      </div>

    </div>
  );
}

export default FlightDetails;