import "./SubmitProperty.css";
import { useState } from "react";

export default function SubmitProperty() {
  const [form, setForm] = useState({
    name: "",
    address: "",
    budget: "",
    type: "",
    desc: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    alert("Property Submitted Successfully!");
    console.log("Property Data:", form);
  };

  return (
    <div className="submit-container">
      <h1>Submit Property</h1>

      <div className="form-box">
        <input name="name" onChange={handleChange} placeholder="Owner Name" />

        <input name="address" onChange={handleChange} placeholder="Address" />

        <input name="budget" onChange={handleChange} placeholder="Budget (₹)" />

        <select name="type" onChange={handleChange}>
          <option>Select Property Type</option>
          <option>Apartment</option>
          <option>Villa</option>
          <option>Independent House</option>
          <option>Land</option>
        </select>

        <textarea
          name="desc"
          onChange={handleChange}
          placeholder="Describe property improvements..."
        />

        <button onClick={handleSubmit}>Submit Property</button>
      </div>
    </div>
  );
}
