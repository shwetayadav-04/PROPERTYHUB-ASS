import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PropertyCard from "../components/PropertyCard";
import API from "../services/api";
import SearchFilter from "../components/SearchFilter";

function Home() {
  const [properties, setProperties] = useState([]);
  const fetchProperties = async () => {
  try {
    let url = "/properties";

    if (searchLocation) {
      url = `/properties?location=${searchLocation}`;
    }

    const response = await API.get(url);

    setProperties(response.data.data);
  } catch (error) {
    console.log(error);
  }
};

  const [searchLocation, setSearchLocation] =
  useState("");

useEffect(() => {
  fetchProperties();
}, [searchLocation]);

  return (
    
  <div className="container">
    <Navbar />

    <h2 style={{ margin: "20px 0" }}>
      Find Your Perfect Property
    </h2>

    <SearchFilter
      searchLocation={searchLocation}
      setSearchLocation={setSearchLocation}
    />

    <div className="grid">
      {properties.map((property) => (
        <PropertyCard key={property._id} property={property} />
      ))}
    </div>

    {properties.length === 0 && (
      <p style={{ textAlign: "center" }}>
        No properties found
      </p>
    )}
  </div>


 
  );
}

export default Home;