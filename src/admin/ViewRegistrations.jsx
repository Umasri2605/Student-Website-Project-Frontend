import React, { useEffect, useState } from "react";
import { toast } from "react-toastify"; 
import {socket} from "../socket"

export default function AdminStudents() {
  const [students, setStudents] = useState([]);

  const getStudents = () => {
    const token = localStorage.getItem("token");
    fetch("https://edupoly-website-backend.vercel.app/api/register/all", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setStudents(data.data);
        } else {
          toast.error(data.msg || "Failed to load students");
        }
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getStudents();
  }, []);
  useEffect(() => {
    const token = localStorage.getItem("token");
    socket.auth = { token };
    if (!socket.connected) {
      socket.connect();
    }
    socket.emit("join", "admins");
    const handleNewRegistration = (data) => {
      console.log("NEW_REGISTRATION received", data);
      toast.info(
        `New registration: ${data.username} (${data.technology})`
      );
     getStudents();
    };
    socket.on("NEW_REGISTRATION", handleNewRegistration);
    return () => {
      socket.off("NEW_REGISTRATION", handleNewRegistration);
    };
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Registered Students</h2>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Technology</th>
            <th>Total Fee</th>
            <th>Amount Paid</th>
            <th>Remaining Fee</th>
            <th>Installments Left</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => {
            const totalFee = Number(s.totalFee || 0);
            const amountPaid = Number(s.amountPaid || 0);
            const totalInstallments = parseInt(s.installmentType) || 1;
            const perInstallmentAmount = totalFee / totalInstallments;
            const paidInstallments = Math.floor(amountPaid / perInstallmentAmount);

            const installmentsLeft = Math.max(totalInstallments - paidInstallments, 0);

                const remainingFee = totalFee - amountPaid ;

            return (
              <tr key={s._id}>
                <td>{s.username}</td>
                <td>{s.email}</td>
                <td>{s.mobilenumber || s.phone}</td>
                <td>{s.technology}</td>
                <td>₹{totalFee}</td>
                <td>₹{amountPaid}</td>
                <td>₹{remainingFee}</td>
                <td>{installmentsLeft}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}