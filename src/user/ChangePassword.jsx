import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const ChangePassword = ({ onClose }) => {
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    var navigate = useNavigate();
    const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
            alert("New password and confirm password do not match");
            return;
        }
        const res = await fetch("https://edupoly-website-backend.vercel.app/api/user/change", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            body: JSON.stringify({ oldPassword, newPassword })
        });
        const data = await res.json();
        if (data.msg === "Password Updated Successfully") {
            // alert("Password Changed Successfully");
            toast.success("Password Changed Successfully")
            onClose(); 
        } else {
            // alert(data.msg || "Failed to change password");
            toast.error(data.msg || "Failed to change password"
            )
        }
    };
    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.5)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000,
                }}>
            <div
                style={{
                    background: "white",
                    padding: "25px",
                    borderRadius: "10px",
                    width: "350px",
                }}>
                <h4 className="text-center mb-3">Change Password</h4>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label>Old Password</label>
                        <input
                            type="password"
                            className="form-control"
                            value={oldPassword}
                            onChange={(e) => setOldPassword(e.target.value)}
                            required />
                    </div>
                    <div className="mb-3">
                        <label>New Password</label>
                        <input
                            type="password"
                            className="form-control"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required/>
                    </div>
                        <div className="mb-3">
                        <label>Confirm New Password</label>
                        <input
                            type="password"
                            className="form-control"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required/>
                    </div>
                        <button className="btn btn-primary w-100" type="submit"onClick={()=>{
                        navigate("/");
                    }}>Update</button>
                    <button
                        className="btn btn-danger w-100 mt-2"
                        onClick={onClose}
                        type="button">Close</button>
                </form>
            </div>
        </div>
    );
};

export default ChangePassword;