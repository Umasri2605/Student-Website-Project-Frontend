import React from "react";
export default function AccountInformation() {
  const userData = localStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;
  if (!user) {
    return (
      <div className="container mt-4">
        <div className="alert alert-warning text-center">
          <h4>No User Information Found</h4>
          <p>Please login again to view account details.</p>
        </div>
      </div>
    );
  }
  return (
    <div className="container mt-4">
      <h2 className="mb-3">Account Information</h2>
      <div className="card shadow p-4" style={{ borderRadius: "12px" }}>
        <p><b>Name:</b> {user?.username || "Not Available"}</p>
        <p><b>Email:</b> {user?.email || "Not Available"}</p>
        <p><b>Mobile:</b> {user?.mobilenumber || "Not Provided"}</p>
      </div>
    </div>
  );
}
