import React, { useEffect, useState } from "react";
import { socket, connectSocketIfAdmin } from "../socket";
import {toast} from "react-toastify"
export default function PendingPayments() {
  const [payments, setPayments] = useState([]);
  const token = localStorage.getItem("token");
  async function fetchPending() {
    try {
      const res = await fetch("https://edupoly-website-backend.vercel.app/api/payment/pending", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!data.success) {
        setPayments([]);
        return;
      }
      const cleaned = data.pending.map((p) => ({
        ...p,
        username: p.username || "Unknown User",
        technology: p.technology || p.registrationId?.technology || "-",
        mobile: p.mobile || p.userId?.mobile || p.registrationId?.mobile || "-",
        amountPaid: p.amountPaid || 0,
        isNew: p.isNew || false,
      }));
      setPayments(data.pending);
      setTimeout(() => {
        setPayments((prev) => prev.map((x) => ({ ...x, isNew: false })));
      }, 5000);
    } catch (err) {
      console.log("Error fetching pending payments:", err);
    }
  }
  useEffect(() => {
    connectSocketIfAdmin();
    fetchPending();
    const onNewPayment = (data) => {
      const newPay = {
        _id: data.paymentId,
        username: data.username,
        technology: data.technology,
        mobile: data.mobile || "-",
        amountPaid: data.amountPaid,
        screenshot: data.screenshot,
        isNew: true,
      };
      setPayments((prev) => [newPay, ...prev]);
      toast.info("New payment received 🔔");
      // setTimeout(() => {
      //   setPayments((prev) =>
      //     prev.map((x) =>
      //       x._id === data.paymentId ? { ...x, isNew: false } : x
      //     )
      //   );
      // }, 8000);
    };
    socket.on("NEW_PAYMENT", onNewPayment);
    return () => socket.off("NEW_PAYMENT", onNewPayment);
  }, []);
  useEffect(() => {
    console.log("payments",payments);
  }, []);
  async function approve(id) {
    const res = await fetch(`https://edupoly-website-backend.vercel.app/api/payment/approve/${id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (data.success) {
      // toast.primary("Payment Approved")
      setPayments((prev) => prev.filter((p) => p._id !== id));
    }
  }
  async function reject(id) {
    const res = await fetch(`https://edupoly-website-backend.vercel.app/api/payment/reject/${id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (data.success) {
      setPayments((prev) => prev.filter((p) => p._id !== id));
    }
  }
  return (
    <div className="container mt-4">
      <h3 className="mt-4">Pending Payments</h3>
      <table className="table table-bordered mt-4">
        <thead>
          <tr>
            <th>User</th>
            <th>Technology</th>
            <th>Amount</th>
            <th>Mobile</th>
            <th>Screenshot</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {payments.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">No Pending Payments</td>
            </tr>
          ) : (
            payments.map((p) => (
              <tr key={p._id}>
                <td>
                  {p.username}
                  {p.isNew && (
                    <span style={{
                        background: "red", color: "white",
                        padding: "2px 5px", borderRadius: "4px",
                        marginLeft: "6px", fontSize: "11px",
                      }}
                    > NEW
                    </span>
                  )}
                </td>
                <td>{p.technology}</td>
                <td>₹{p.amountPaid}</td>
                <td>{p.mobile}</td>
                <td>
                  {p.screenshot ? (
                    <img src={`https://edupoly-website-backend.vercel.app/uploads/screenshots/${p.screenshot}`} width="100" style={{ borderRadius: "6px" }} />
                  ) : ( "No Image" )
                  }
                </td>
                <td>
                  <button className="btn btn-success me-2" onClick={() => approve(p._id)}> Approve </button>
                  <button className="btn btn-danger" onClick={() => reject(p._id)}> Reject </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}