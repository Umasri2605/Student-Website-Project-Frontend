import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const decodedToken = token;
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const handleReset = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    const res = await fetch("https://edupoly-website-backend.vercel.app/api/user/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token:decodedToken, password }),
    });
     const data = await res.json();

    if (data.msg === "Password Updated") {
      // alert("Password Reset Successfully");
      toast.success("Password Reset Successfully")
      navigate("/login");
    } else {
      // alert("Invalid or expired token");
      toast.error("Invalid or expired token")
    }
  };
  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <div className="card shadow-sm p-4">
        <h3 className="text-center mb-4">Reset Password</h3>
        <form onSubmit={handleReset}>
            <input
            type="password"
            className="form-control mb-3"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(""); 
            }}
            required />
          <input
            type="password"
            className="form-control mb-1"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setError("");
            }}
            required/>
          {error && <p className="text-danger">{error}</p>}
          <button className="btn btn-primary w-100 mt-3">
            Reset Password</button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;