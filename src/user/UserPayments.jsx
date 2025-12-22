import React, { useEffect, useState } from "react";
import { socket } from "../socket";
import { toast } from "react-toastify";
export default function UserPayments() {
  const [payments, setPayments] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const fetchPayments = async () => {
    try {
      const res = await fetch(
        `https://edupoly-website-backend.vercel.app/api/payment/user/${user._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await res.json();
      if (data.success) {
        setPayments(data.payments);
      }
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    fetchPayments();
  }, []);
 useEffect(() => {
  if (!user?._id) return;
  socket.auth = { token };
  if (!socket.connected) {
    socket.connect();
  }
  socket.emit("join", user._id);
  const handleApproved = (data) => {
  // alert(`Your payment for ${data.technology} is approved!`);
  toast.success(`Your payment for ${data.technology} is approved!`)
    setPayments((prevPayments) =>
      prevPayments.map((p) =>
        p._id === data.paymentId ? { ...p, status: "approved" } : p
      )
    );
  };
  const handleRejected = (data) => {
    toast.error(data.reason || "Your payment was rejected");
    setPayments((prevPayments) =>
      prevPayments.map((p) =>
        p._id === data.paymentId ? { ...p, status: "rejected" } : p
      )
    );
  };
  socket.on("paymentApproved", handleApproved);
  socket.on("paymentRejected", handleRejected);
  return () => {
    socket.off("paymentApproved", handleApproved);
    socket.off("paymentRejected", handleRejected);
  };
}, [user?._id, token]);
  return (
    <div className="container mt-4">
      <h3>Payment History</h3>
      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Technology</th>
            <th>Total Fee</th>
            <th>Amount Paid</th>
            <th>Due</th>
            <th>Installments</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {payments.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">
                No payments yet
              </td>
            </tr>
          ) : (
            payments.map((p) => (
              <tr key={p._id}>
                <td>{p.registrationId?.technology || "-"}</td>
                <td>₹{p.registrationId?.totalFee || 0}</td>
                <td>₹{p.amountPaid}</td>
                <td>₹{p.due}</td>
                <td>{p.registrationId?.installmentType || "-"}</td>
                <td>
                  <span
                    className={
                      p.status === "approved"
                        ? "text-success"
                        : p.status === "pending"
                        ? "text-warning"
                        : "text-danger"}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}