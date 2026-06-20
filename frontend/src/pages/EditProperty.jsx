import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    imageUrl: "",
    propertyType: "",
    area: "",
    bedrooms: "",
    bathrooms: "",
    description: ""
  });

  // Fetch existing data
  const fetchProperty = async () => {
    try {
      const res = await API.get(`/properties/${id}`);
      setFormData(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProperty();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/properties/${id}`, formData);
      alert("Property Updated Successfully");
      navigate(`/property/${id}`);
    } catch (error) {
      console.log(error);
      alert("Error updating property");
    }
  };
return (
  <div className="form-container">

    <h2 className="title">Edit Property</h2>

    <form onSubmit={handleSubmit} className="form-card">

      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Title"
      />

      <input
        name="location"
        value={formData.location}
        onChange={handleChange}
        placeholder="Location"
      />

      <input
        name="price"
        value={formData.price}
        onChange={handleChange}
        placeholder="Price"
      />

      <input
        name="imageUrl"
        value={formData.imageUrl}
        onChange={handleChange}
        placeholder="Image URL"
      />

      <select
        name="propertyType"
        value={formData.propertyType}
        onChange={handleChange}
      >
        <option value="">Select Type</option>
        <option value="Apartment">Apartment</option>
        <option value="Villa">Villa</option>
        <option value="Plot">Plot</option>
        <option value="Commercial">Commercial</option>
      </select>

      <input
        name="area"
        value={formData.area}
        onChange={handleChange}
        placeholder="Area (sq.ft)"
      />

      <input
        name="bedrooms"
        value={formData.bedrooms}
        onChange={handleChange}
        placeholder="Bedrooms"
      />

      <input
        name="bathrooms"
        value={formData.bathrooms}
        onChange={handleChange}
        placeholder="Bathrooms"
      />

      <input
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Description"
      />

      <button type="submit">Update Property</button>

    </form>

  </div>
  
);
 
}

export default EditProperty;