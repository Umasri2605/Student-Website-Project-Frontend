import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function EditStudent() {
  const { id } = useParams();
  const [form, setForm] = useState({
    username: "",
    email: "",
    mobilenumber: "",
    technology: "",
    totalFee: "",
    amountPaid: "",
    installmentType: "",
  });
  const [technologies, setTechnologies] = useState([]);
  useEffect(() => {
    getStudentDetails();
    getTechnologies();
  }, []);
  const getStudentDetails = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`https://edupoly-website-backend.vercel.app/api/register/get/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setForm(data.data);
      } else {
        // alert("Student not found");
        toast.error("Student not found")
      }
    } catch (err) {
      console.error(err);
      // alert("Error fetching student details");
      toast.error("Error fetching student details")
    }
  };
  const getTechnologies = async () => {
    try {
      const res = await fetch("https://edupoly-website-backend.vercel.app/api/technology");
      const data = await res.json();
      setTechnologies(data.data || data);
    } catch (err) {
      // console.error("Error fetching technologies:", err);

    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
     if (name === "technology") {
      const selectedTech = technologies.find(
        (tech) => tech.name === value || tech.technology === value
      );
      if (selectedTech) {
        setForm((prev) => ({
          ...prev,
          technology: value,
          totalFee: selectedTech.totalFee || prev.totalFee,
          installmentType: selectedTech.defaultInstallment || prev.installmentType,
        }));
      } else {
        setForm((prev) => ({ ...prev, technology: value }));
      }
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };
  const updateStudent = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`https://edupoly-website-backend.vercel.app/api/register/update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        // alert("Student updated successfully");
        toast.success("Student updated successfully")
        window.location.href = "/admin-registers";
      } else {
      }
    } catch (err) {
      console.error(err);
      // alert("Student updated successfully");
      toast.error("Student updated successfully")
    }
  };
  return (
    <div className="container mt-4">
      <h2>Edit Student</h2>
      <div className="card p-4 mt-3">
        <input
          className="form-control mb-3"
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Name"/>
        <input
          className="form-control mb-3"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"/>
        <input
          className="form-control mb-3"
          name="mobilenumber"
          value={form.mobilenumber}
          onChange={handleChange}
          placeholder="Mobile"/>
        <select
          className="form-control mb-3"
          name="technology"
          value={form.technology}
          onChange={handleChange}>
          <option value="">Select Technology</option>
          {technologies.map((tech) => (
            <option key={tech._id || tech.name} value={tech.name || tech.technology}>
              {tech.name || tech.technology}
            </option>
          ))}
        </select>
        <input
          className="form-control mb-3"
          name="totalFee"
          value={form.totalFee}
          readOnly
          placeholder="Total Fee"/>
          <input
          className="form-control mb-3"
          name="amountPaid"
          value={form.amountPaid}
          onChange={handleChange}
          placeholder="Amount Paid"/>
          <select
          className="form-control mb-3"
          name="installmentType"
          value={form.installmentType}
          onChange={handleChange}>
          <option value="">Select Installment</option>
          <option value="full">Full Payment</option>
          {/* <option value="installment">Installment</option> */}
          <option value="2installments">2installments</option>
          <option value="4installments">4installments</option>
        </select>
          <button className="btn btn-primary" onClick={updateStudent}>
          Update Student
        </button>
      </div>
    </div>
  );
}

