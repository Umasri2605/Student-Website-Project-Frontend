import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';

const SignUpSchema = Yup.object().shape({
  username: Yup.string()
    .min(3, 'Username must be at least 3 characters')
    .required('Username is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'), 
  mobilenumber: Yup.string()
    .matches(/^[0-9]{10}$/, 'Mobile number must be 10 digits')
    .required('Mobile number is required'),
});
const SignUp = () => {
  const navigate = useNavigate();
  const handleSubmit = async (values, { setSubmitting }) => {
      const res = await fetch("https://edupoly-website-backend.vercel.app/api/user/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (data.msg === "Success") {
        // alert("Signup Success!");
        toast.success("Signup Success!")
        navigate("/login");
      } else {
        // alert(data.msg || "Signup Failed!");
        toast.error(data.msg || "Signup Failed!")
      }
    setSubmitting(false);
  };
  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <div className="card shadow p-4 border-0" style={{ width: "400px", borderRadius: "12px" }}>
        <h2 className="text-center mb-4 fw-bold">Sign Up</h2>
         <Formik
          initialValues={{ username: '', password: '', email: '', mobilenumber: '' }}
          validationSchema={SignUpSchema}
          onSubmit={handleSubmit}>
          {({ isSubmitting }) => (
            <Form>
              <div className="mb-3">
                <label className="form-label fw-semibold">Username</label>
                <Field
                  type="text"
                  name="username"
                  placeholder="Enter your username"
                  className="form-control form-control-lg" />
                <ErrorMessage name="username" component="div" className="text-danger mt-1" />
              </div>
             <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <Field
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  className="form-control form-control-lg"/>
                <ErrorMessage name="password" component="div" className="text-danger mt-1" />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <Field
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  className="form-control form-control-lg"/>
                <ErrorMessage name="email" component="div" className="text-danger mt-1" />
              </div>
              <div className="mb-3">
                <label className="form-label">Mobile Number</label>
                <Field
                  type="number"
                  name="mobilenumber"
                  placeholder="Enter your mobile number"
                  className="form-control form-control-lg"/>
                <ErrorMessage name="mobilenumber" component="div" className="text-danger mt-1" />
              </div>
               <button type="submit" className="btn btn-primary w-100 btn-lg mt-2" disabled={isSubmitting}>
                {isSubmitting ? "Signing Up..." : "Sign Up"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default SignUp;
