import { useState } from "react";
import restaurants from "./restaurantsData";
import RestaurantCard from "./RestaurantCard";

// Get unique cuisines for filter dropdown
const cuisines = ["All", ...new Set(restaurants.map((r) => r.cuisine))];
const locations = ["All", ...new Set(restaurants.map((r) => r.location))];

const App = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");

  // Filter logic using useState
  const filtered = restaurants.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCuisine =
      selectedCuisine === "All" || r.cuisine === selectedCuisine;

    const matchesLocation =
      selectedLocation === "All" || r.location === selectedLocation;

    return matchesSearch && matchesCuisine && matchesLocation;
  });

  return (
    <div>
      {/* Navbar */}
      <div className="navbar">
        <h1>🍽️ GeekFoods</h1>
        <p>Find the best restaurants near you</p>
      </div>

      {/* Hero + Search */}
      <div className="hero">
        <h2>Hungry? We've Got You Covered 🍕</h2>
        <p>Search from our list of top restaurants</p>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search restaurants, cuisines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            value={selectedCuisine}
            onChange={(e) => setSelectedCuisine(e.target.value)}
          >
            {cuisines.map((c) => (
              <option key={c} value={c}>
                {c === "All" ? "All Cuisines" : c}
              </option>
            ))}
          </select>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
          >
            {locations.map((l) => (
              <option key={l} value={l}>
                {l === "All" ? "All Locations" : l}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Restaurant List */}
      <div className="container">
        <p className="results-info">
          Showing {filtered.length} restaurant{filtered.length !== 1 ? "s" : ""}
        </p>

        <div className="restaurant-grid">
          {filtered.length === 0 ? (
            <div className="empty-state">
              😕 No restaurants found. Try a different search!
            </div>
          ) : (
            filtered.map((r) => (
              <RestaurantCard
                key={r.id}
                name={r.name}
                cuisine={r.cuisine}
                location={r.location}
                rating={r.rating}
                deliveryTime={r.deliveryTime}
                priceRange={r.priceRange}
                image={r.image}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
