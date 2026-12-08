function FlightPrice({ price }) {
  return (
    <div className="flight-price">
      <h2>₹{price}</h2>
      <p>Per passenger</p>
      <button>Book Flight</button>
    </div>
  );
}

export default FlightPrice;