import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
export default function AddTechnology() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    technology: "",
    description: "",
    image: "",
    topics:"",
    totalFee:""
  });
    const handleSubmit = async (e) => {
    e.preventDefault();
      const res = await fetch("https://edupoly-website-backend.vercel.app/api/technology/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
     const data = await res.json();
    // alert(data.message);
     toast.success(data.message)
    setForm({ technology: "", description: "", image: "",topics:"",totalFee:"" });
    navigate("/courses")
  };
  return (
    <div className="container">
      <h2>Add Technology</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Technology Name"
          value={form.technology}
          onChange={(e) => setForm({ ...form, technology: e.target.value })}
          required/>
        <textarea
          className="form-control mb-2"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required/>
        <input
          className="form-control mb-2"
          placeholder="Image URL"
          value={form.icon}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          required/>
        <input
          className="form-control mb-2"
          placeholder="Topics"
          value={form.topics}
          onChange={e => setForm({ ...form, topics: e.target.value })}/>
        <input
          className="form-control mb-2"
          placeholder="TotalFee"
          value={form.totalFee}
          onChange={(e) => setForm({ ...form, totalFee: e.target.value })}
          required/>
        <button className="btn btn-primary">Add</button>
      </form>
    </div>
  );
}