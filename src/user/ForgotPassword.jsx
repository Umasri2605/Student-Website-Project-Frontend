import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const ForgotPassword = () => {
  const [user, setUser] = useState("");
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
     const res = await fetch("https://edupoly-website-backend.vercel.app/api/user/forgot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: user }),
    });
    const data = await res.json();
    if (data.msg === "OK") {
      // alert("Proceed to reset your password");
      toast.success("Proceed to reset your password")
      navigate(`/reset/${(data.token)}/${data.username}`);
    } else {
      // alert("User Not Found");
      toast.error("User Not Found")
    }
  };
  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <div className="card shadow-sm p-4">
        <h3 className="text-center mb-4">Forgot Password</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Enter username"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            required/>
         <button className="btn btn-primary w-100">Next</button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;