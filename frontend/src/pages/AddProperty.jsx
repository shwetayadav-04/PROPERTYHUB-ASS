import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function AddProperty() {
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Sending data:", formData);

      await API.post("/properties", {
        ...formData,
        price: Number(formData.price) // important fix
      });

      alert("Property Added Successfully");

      navigate("/");
    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
      alert("Error adding property");
    }
  };

  return (
    <div>
      <h2>Add Property</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          onChange={handleChange}
          required
        />

        <input
          name="price"
          placeholder="Price"
          onChange={handleChange}
          required
        />

        <input
          name="imageUrl"
          placeholder="Image URL"
          onChange={handleChange}
        />
        <input
        name="area"
        placeholder="Area (sq.ft)"
        onChange={handleChange}
/>

<input
  name="bedrooms"
  placeholder="Bedrooms"
  onChange={handleChange}
/>

<input
  name="bathrooms"
  placeholder="Bathrooms"
  onChange={handleChange}
/>

<input
  name="description"
  placeholder="Description"
  onChange={handleChange}
/>

        {/* FIXED: dropdown instead of free text */}
        <select
          name="propertyType"
          onChange={handleChange}
          required
        >
          <option value="">Select Property Type</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Plot">Plot</option>
          <option value="Commercial">Commercial</option>
        </select>

        <button type="submit">Add Property</button>
      </form>
    </div>
  );
}

export default AddProperty;