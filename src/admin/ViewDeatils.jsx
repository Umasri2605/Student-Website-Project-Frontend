import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
export default function ViewStudent() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    getStudent();
  }, []);
  const getStudent = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`https://edupoly-website-backend.vercel.app/api/register/get/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!data.success) {
        console.error("Error:", data.message);
      } else {
        setStudent(data.data);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };
  if (loading) {
    return <h3 className="mt-4 text-center">Loading...</h3>;
  }
 if (!student) {
    return <h3 className="mt-4 text-center text-danger">Student Not Found</h3>;
  }
   return (
    <div className="container mt-4">
      <h2>Student Profile</h2>
       <div className="card p-4 mt-3 shadow-sm">
        <p><b>Name:</b> {student.username}</p>
        <p><b>Email:</b> {student.email}</p>
        <p><b>Mobile:</b> {student.mobilenumber}</p>
        <p><b>Technology:</b> {student.technology}</p>
        <p><b>Total Fee:</b> {student.totalFee}</p>
        <p><b>Paid:</b> {student.amountPaid}</p>
        <p><b>Installment:</b> {student.installmentType}</p>
      </div>
    </div>
  );
}
