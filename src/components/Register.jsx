import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {socket} from "../socket"
export default function RegisterForm() {
  const navigate = useNavigate();
  const safeParse = (data) => {
    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  };
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    mobilenumber: "",
    technology: "",
    totalFee: 0,
    amountPaid: 0,
    installmentType: "One-time",
  });
  const [technologies, setTechnologies] = useState([]);
  const [selectedTech, setSelectedTech] = useState("");
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to access the registration form!");
      navigate("/signup");
    }
  }, [navigate]);
  useEffect(() => {
    const user = safeParse(localStorage.getItem("user"));
    if (user) {
      setFormData((prev) => ({
        ...prev,
        username: user.username || "",
        email: user.email || "",
        mobilenumber: user.mobilenumber || "",
      }));
    }
  }, []);
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      socket.auth = { token };
      if (!socket.connected) socket.connect();
    }
    return () => {
      socket.disconnect();
    };
  }, []);
  useEffect(() => {
    fetch("https://edupoly-website-backend.vercel.app/api/technology")
      .then((res) => res.json())
      .then((data) => setTechnologies(data))
      .catch((err) => console.error("Error fetching technologies:", err));
  }, []);
  useEffect(() => {
    if (selectedTech && technologies.length > 0) {
      const tech = technologies.find((t) => t.technology === selectedTech);
      if (tech) {
        setFormData((prev) => ({
          ...prev,
          technology: tech.technology,
          totalFee: tech.totalFee,
          amountPaid: 0,
        }));
      }
    }
  }, [selectedTech, technologies]);
  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const payload = {
      ...formData,
      amountPaid: Number(formData.amountPaid),
      remainingFee: formData.totalFee - Number(formData.amountPaid),
    };
    try {
      const res = await fetch("https://edupoly-website-backend.vercel.app/api/register/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      console.log(data)
      // alert(data.message || "Registration submitted!");
      toast.success(data.message || "Registration submitted!")
    } catch (err) {
      console.error(err);
      // alert("Server error!");
      toast.error("Server error!")
    }
  };
  return (
    <div className="container mt-4 mb-5">
      <div className="card p-3 shadow mb-4">
        <label className="fw-semibold mb-2">Select Technology</label>
        <select
          className="form-control"
          value={selectedTech}
          onChange={(e) => setSelectedTech(e.target.value)}>
          <option value="">-- Choose Technology --</option>
          {technologies.map((tech) => (
            <option key={tech._id} value={tech.technology}>
              {tech.technology}
            </option>
          ))}
        </select>
      </div>
      {selectedTech && (
        <div className="card p-4 shadow" style={{ borderRadius: "14px" }}>
          <h3 className="fw-bold mb-3">Register for {selectedTech}</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <input
                type="text"
                className="form-control"
                required
                value={formData.username}
                onChange={(e) => handleChange("username", e.target.value)}  />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control"
                required
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}  />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Phone Number</label>
              <input
                type="text"
                className="form-control"
                required
                value={formData.mobilenumber}
                onChange={(e) => handleChange("mobilenumber", e.target.value)}  />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Technology</label>
              <input
                type="text"
                className="form-control"
                readOnly
                value={formData.technology}  />
            </div>
              <div className="mb-3">
              <label className="form-label fw-semibold">Total Fee</label>
              <input
                type="text"
                className="form-control"
                readOnly
                value={formData.totalFee}/>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Amount Paid</label>
              <input
                type="number"
                className="form-control"
                required
                value={formData.amountPaid}
                onChange={(e) =>
                  handleChange("amountPaid", Number(e.target.value))}  />
            </div>
               <div className="mb-3">
              <label className="form-label fw-semibold">Installment Type</label>
              <select
                className="form-control"
                value={formData.installmentType}
                onChange={(e) =>
                  handleChange("installmentType", e.target.value)}>
                <option value="FullPayment">FullPayment</option>
                <option value="2installments">2installments</option>
                <option value="4installments">4installments</option>
              </select>
            </div>
            <button className="btn btn-primary w-100 p-2 fw-bold" type="submit">
              Submit Registration
            </button>
          </form>
        </div>
      )}
    </div>
  );
}



