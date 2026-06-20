import "./PropertyCard.css";
import { useNavigate } from "react-router-dom";

function PropertyCard({ property }) {
  const navigate = useNavigate(); // ✅ FIX HERE

  return (
    <div className="card">
      <img
        src={property.imageUrl}
        alt={property.title}
        className="card-img"
      />

      <div className="card-body">
        <h3>{property.title}</h3>
        <p>{property.location}</p>
        <p>₹ {property.price}</p>
        <p>{property.bedrooms} BHK</p>
        <p>{property.area} sq.ft</p>

        <button
          onClick={() => navigate(`/property/${property._id}`)}
          className="btn"
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default PropertyCard;