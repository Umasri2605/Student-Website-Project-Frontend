import React, { useEffect, useState } from "react";
import { connectSocketIfAdmin, socket } from "../socket";
import { toast } from "react-toastify";
export default function AdminRegisters() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [technology, setTechnology] = useState("");
  const [technologies, setTechnologies] = useState([]);
  const token = localStorage.getItem("token");
   useEffect(() => {
    getStudents();
    connectSocketIfAdmin();
  }, []);

  useEffect(() => {
    socket.on("NEW_PAYMENT", () => {
      getStudents(); 
    });
    socket.on("PAYMENT_APPROVED", () => {
      getStudents(); 
    });
    socket.on("PAYMENT_REJECTED", () => {
      getStudents();
    });
    return () => {
      socket.off("NEW_PAYMENT");
      socket.off("PAYMENT_APPROVED");
      socket.off("PAYMENT_REJECTED");
    };
  }, []);
  const getStudents = async () => {
    if (!token) return console.log("No token found");
    try {
      const res = await fetch("https://edupoly-website-backend.vercel.app/api/register/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
    const data = await res.json();
      if (data.success) setStudents(data.data);
      else setStudents([]);
    } catch (err) {
      console.log("Fetch Error:", err);
    }
  };
  const deleteStudent = async (registerId) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      const res = await fetch(`https://edupoly-website-backend.vercel.app/api/register/${registerId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
        if (data.success) {
        // alert("Student deleted successfully!");
        toast.success("Student deleted successfully!")
        setStudents((prev) => prev.filter((s) => s._id !== registerId));
      } else {
        // alert("Failed: " + data.message);
        toast.error("Failed: " + data.message)
      }
    } catch (err) {
      console.log("Delete Error:", err);
      // alert("Something went wrong");
      toast.error("Something went wrong")
    }
  };
  const markCompleted = async (registerId) => {
    if (!window.confirm("Are you sure you want to mark this student as completed?")) return;
    try {
      const res = await fetch(`https://edupoly-website-backend.vercel.app/api/register/${registerId}/complete`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
       const data = await res.json();
      if (data.success) {
        setStudents((prev) =>
          prev.map((s) => (s._id === registerId ? { ...s, status: "completed" } : s))
        );
        // alert("Student marked as completed!");
        toast.success("Student marked as completed!")
      } else {
        // alert("Failed: " + data.message);
        toast.error("Failed: " + data.message)
      }
    } catch (err) {
      console.log("Error:", err);
      // alert("Something went wrong");
      toast.error("Something went wrong")
    }
  };
  const filteredStudents = students.filter(
    (student) =>
      (student.username.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase())) &&
      (technology === "" || student.technology === technology) &&
      student.status === "active"
  );
    const completedStudents = students.filter((student) => student.status === "completed");
  return (
    <div className="container mt-4">
      <h2>Manage Students</h2>
      <div className="d-flex gap-3 mt-3">
        <input
          type="text"
          placeholder="Search by name or email"
          className="form-control"
          onChange={(e) => setSearch(e.target.value)}/>
        <select
          className="form-select"
          value={technology}
          onChange={(e) => setTechnology(e.target.value)}>
          <option value="">All Technologies</option>
          {technologies.map((tech) => (
            <option key={tech._id || tech.name} value={tech.name || tech.technology}>
              {tech.name || tech.technology}
            </option>
          ))}
        </select>
      </div>
       <table className="table table-bordered mt-4">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Technology</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <tr key={student._id}>
                <td>{student.username}</td>
                <td>{student.email}</td>
                <td>{student.mobilenumber}</td>
                <td>{student.technology}</td>
                <td>
                  <button
                    className="btn btn-info btn-sm me-2"
                    onClick={() => (window.location.href = `/student/${student._id}`)}>View</button>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => (window.location.href = `/edit-student/${student._id}`)}>Edit</button>
                  <button
                    className="btn btn-danger btn-sm me-2"
                    onClick={() => deleteStudent(student._id)}>Delete</button>
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => markCompleted(student._id)}>Mark Completed</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center text-muted">
                No students found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {completedStudents.length > 0 && (
        <div className="mt-5">
          <h3>Completed Students</h3>
          <table className="table table-bordered mt-3">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Technology</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {completedStudents.map((student) => (
                <tr key={student._id}>
                  <td>{student.username}</td>
                  <td>{student.email}</td>
                  <td>{student.mobilenumber}</td>
                  <td>{student.technology}</td>
                  <td className="text-success fw-bold">Completed</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
