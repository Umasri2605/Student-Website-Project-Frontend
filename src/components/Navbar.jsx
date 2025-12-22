import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { socket, connectSocketIfAdmin } from "../socket";
const buttonStyle = (isActive) => ({
  padding: "8px 18px",
  borderRadius: "8px",
  margin: "4px",
  fontWeight: "600",
  backgroundColor: isActive ? "#28a745" : "white",
  color: isActive ? "white" : "black",
  border: "1px solid #28a745",
});
export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("home");
  const user = JSON.parse(localStorage.getItem("user"));
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef();
  const [notifCount, setNotifCount] = useState(0);
  const loadNotificationCount = async () => {
    try {
      if (user?.role !== "admin") return;
      const res = await fetch("https://edupoly-website-backend.vercel.app/api/payment/pending", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const data = await res.json();
      const newPayments = data?.payments?.filter((p) => p.isNew === true);
      setNotifCount(newPayments?.length || 0);
    } catch (e) {
      console.log("Notif Load Error:", e);
    }
  };
  useEffect(() => {
    loadNotificationCount(); 
  }, []);
  useEffect(() => {
    let path = location.pathname.replace("/", "");
    setActiveSection(path === "" ? "home" : path);
    if (user?.role === "admin" && location.pathname === "/admin/pending-payments") {
      clearNotifications();
    }
  }, [location.pathname]);
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  useEffect(() => {
    if (user?.role === "admin") {
      connectSocketIfAdmin();
    }
  }, []);
  useEffect(() => {
    if (user?.role !== "admin") return;
    const handleNew = (data) => {
      console.log("🔔 NEW PAYMENT ARRIVED:", data);
      setNotifCount((prev) => prev + 1);
    };
    socket.on("NEW_PAYMENT", handleNew);
    return () => socket.off("NEW_PAYMENT", handleNew);
  }, []);
  const clearNotifications = async () => {
    try {
      await fetch("https://edupoly-website-backend.vercel.app/api/payment/clear-new", {
        method: "PUT",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setNotifCount(0);
    } catch (err) {
      console.log("Clear notif error:", err);
    }
  };
  async function handleBellClick() {
    setTimeout(() => navigate("/admin/pending-payments"), 80);
  }
  return (
    <nav className="navbar navbar-expand-lg bg-light shadow-sm sticky-top">
      <div className="container-fluid">
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <img src="https://edupoly.com/assets/website%20logo.png" style={{ width: "200px" }} alt="logo" />
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link" style={buttonStyle(activeSection === "home")}>Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/aboutus" className="nav-link" style={buttonStyle(activeSection === "aboutus")}>About Us</Link>
            </li>
            <li className="nav-item">
              <Link to="/courses" className="nav-link" style={buttonStyle(activeSection === "courses")}>Courses</Link>
            </li>
            <li className="nav-item">
              <Link to="/contactus" className="nav-link" style={buttonStyle(activeSection === "contactus")}>Contact Us</Link>
            </li>
            {user && (
              <li className="nav-item position-relative" ref={menuRef} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {user.role === "admin" && (
                  <div style={{ position: "relative", cursor: "pointer" }} onClick={handleBellClick}>
                    <span style={{ fontSize: 22 }}>🔔</span>
                      {notifCount > 0 && (
                      <span style={{
                          position: "absolute",
                          top: -6,
                          right: -6,
                          background: "red",
                          color: "white",
                          borderRadius: "50%",
                          padding: "2px 6px",
                          fontSize: "12px",
                        }}
                      > {notifCount}
                      </span>
                    )}
                  </div>
                )}
                <span className="nav-link" style={{ cursor: "pointer", fontWeight: "600" }} onClick={() => setShowMenu(!showMenu)} >
                  <i className="bi bi-person-circle" style={{ fontSize: "24px" }}></i>
                </span>
                {showMenu && (
                  <div className="shadow" style={{
                      position: "absolute", right: 0, top: "45px",
                      background: "white", borderRadius: "10px",
                      padding: "12px", width: "220px", zIndex: 1000,
                    }}
                  >
                    {user.role === "user" && (
                      <>
                        <Link className="dropdown-item mb-2" to="/account-info">Account Information</Link>
                        <Link className="dropdown-item mb-2" to="/registered-courses">Registered Courses</Link>
                        <Link className="dropdown-item mb-2" to="/change">Change Password</Link>
                        <Link className="dropdown-item mb-2" to="/payments/add">Make Payment</Link>
                        <Link className="dropdown-item mb-2"  to="/payments/history">Payment Details</Link>
                        <button className="dropdown-item text-danger"
                          onClick={() => {
                            localStorage.clear();
                            window.location.href = "/";
                          }}> Logout
                        </button>
                      </>
                    )}
                    {user.role === "admin" && (
                      <>
                        <Link className="dropdown-item mb-2" to="/admin-students">View Registrations</Link>
                        <Link className="dropdown-item mb-2" to="/admin-registers">Manage Students</Link>
                        <Link className="dropdown-item mb-2" to="/admin-add-technology">Add Technology</Link>
                        <Link className="dropdown-item mb-2" to="/admin-technologies">Manage Technologies</Link>
                        <Link className="dropdown-item mb-2" to="/admin/pending-payments">Manage Payments</Link>
                        <button className="dropdown-item text-danger"
                          onClick={() => {
                            localStorage.clear();
                            window.location.href = "/";
                          }}> Logout
                        </button>
                      </>
                    )}
                  </div>
                )}
              </li>
            )}
            {!user && (
              <>
                <li className="nav-item">
                  <Link to="/login" className="nav-link" style={buttonStyle(activeSection === "login")}>Login</Link>
                </li>
                <li className="nav-item">
                  <Link to="/signup" className="nav-link" style={buttonStyle(activeSection === "signup")}>SignUp</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
