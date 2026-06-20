import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);

  const fetchProperty = async () => {
    try {
      const response = await API.get(`/properties/${id}`);
      setProperty(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async () => {
    try {
      await API.delete(`/properties/${id}`);

      alert("Property Deleted Successfully");

      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Error deleting property");
    }
  };

  useEffect(() => {
    fetchProperty();
  }, []);

  if (!property) {
    return <h3>Loading...</h3>;
  }

    return (
  <div style={{ padding: "20px" }}>
    <h2>{property.title}</h2>

    <img
      src={property.imageUrl}
      alt={property.title}
      style={{ width: "400px", borderRadius: "10px" }}
    />
    <p><b>Area:</b> {property.area} sq.ft</p>
    <p><b>Bedrooms:</b> {property.bedrooms}</p>
    <p><b>Bathrooms:</b> {property.bathrooms}</p>
    <p><b>Description:</b> {property.description}</p>
    <p><b>Location:</b> {property.location}</p>
    <p><b>Price:</b> ₹{property.price}</p>
    <p><b>Type:</b> {property.propertyType}</p>

    {/* EDIT BUTTON */}
    <button
      onClick={() => navigate(`/property/edit/${id}`)}
      style={{ backgroundColor: "green", color: "white" }}
    >
      Edit Property
    </button>

    {/* DELETE BUTTON */}
    <button
      onClick={handleDelete}
      style={{ backgroundColor: "red", color: "white" }}
    >
      Delete Property
    </button>
  </div>
);
}

export default PropertyDetails;