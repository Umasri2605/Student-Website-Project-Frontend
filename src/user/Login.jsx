import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
const LoginSchema = Yup.object().shape({
  username: Yup.string()
    .required("Required")
    .min(3, "Too short!"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});
export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const handleSubmit = async (values) => {
    try {
      const res = await fetch("https://edupoly-website-backend.vercel.app/api/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      console.log("LOGIN RESPONSE:", data);
      if (data.msg === "Success") {
        // alert("Login Successful");
        toast.success("Login Successful")
        localStorage.setItem("token", data.token);
        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
        }
        if (data.user.role === "admin") {
          navigate("/admin-students");
        } else {
          navigate("/courses");
        }
      } else {
        // alert(data.msg || "Incorrect Credentials");
        toast.error(data.msg || "Incorrect Credentials")
      }
    } catch (error) {
      console.error("Login Error:", error);
      // alert("Something went wrong!");
      toast.error("Something went wrong!")
    }
  };
  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}>
      <div className="card p-4 shadow-lg" style={{ maxWidth: "400px", width: "100%" }}>
        <h2 className="text-center mb-4">Login</h2>
        <Formik
          initialValues={{ username: "", password: "" }}
          validationSchema={LoginSchema}
          onSubmit={handleSubmit}>
          <Form>
            <div className="mb-3">
              <Field
                type="text"
                name="username"
                className="form-control"
                placeholder="Enter username/email/mobile"/>
              <ErrorMessage name="username" component="div" className="text-danger mt-1" />
            </div>
            <div className="mb-3 position-relative">
              <Field
                type={showPassword ? "text" : "password"}
                name="password"
                className="form-control"
                placeholder="Enter your password"/>
               <span
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "15px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                  fontSize: "18px",
                }}>
                {showPassword ? (
                  <i className="bi bi-eye-fill"></i>
                ) : (
                  <i className="bi bi-eye-slash-fill"></i>
                )}
              </span>
              <ErrorMessage name="password" component="div" className="text-danger mt-1" />
            </div>
            <p className="text-end text-muted mt-0">
              <Link to="/forgot" style={{ textDecoration: "none" }}>
                Forgot Password?
              </Link>
            </p>
            <button type="submit" className="btn btn-primary w-100">Login</button>
            <p className="mt-3 text-center text-muted">
              Don't have an account?{" "}
              <Link to="/signup" className="text-primary" style={{ textDecoration: "none" }}>
                Sign Up
              </Link>
            </p>
          </Form>
        </Formik>
      </div>
    </div>
  );
}

