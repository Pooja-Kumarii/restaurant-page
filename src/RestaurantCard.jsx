const RestaurantCard = ({ name, cuisine, location, rating, deliveryTime, priceRange, image }) => {
  return (
    <div className="restaurant-card">
      <img className="card-image" src={image} alt={name} />
      <div className="card-body">
        <div className="card-top">
          <span className="restaurant-name">{name}</span>
          <span className={`rating-badge ${rating < 4.0 ? "low" : ""}`}>
            ⭐ {rating}
          </span>
        </div>

        <span className="cuisine-tag">{cuisine}</span>

        <div className="location">
          📍 {location}
        </div>

        <div className="delivery-info">
          <span>🕐 {deliveryTime}</span>
          <span>💰 {priceRange}</span>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
