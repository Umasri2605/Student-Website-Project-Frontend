import React, { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
export default function PaymentForm() {
  const [loading, setLoading] = useState(true);
  const [registrations, setRegistrations] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
    useEffect(() => {
    async function load() {
      const user = JSON.parse(localStorage.getItem("user"));
      console.log("USER =", user);
      const userId = user?.id || user?._id;
      if (!userId) {
        console.error("User ID missing");
        setLoading(false);
        return;
      }
      const res = await fetch(
        `https://edupoly-website-backend.vercel.app/api/register/byUser/${userId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await res.json();
      console.log("REGISTER RESPONSE =", data);
      if (Array.isArray(data)) setRegistrations(data);
      setLoading(false);
    }
    load();
  }, []);
    const Schema = Yup.object().shape({
    registrationId: Yup.string().required("Select a course"),
    amountPaid: Yup.number()
      .required("Required")
      .min(1, "Minimum 1 rupee")
      .test("limit-exceeded", "Limit Exceeded", function (value) {
        const { totalFee } = this.parent;
        if (!value || !totalFee) return true;
        return value <= totalFee;
      }),
  });
  if (loading) return <h3>Loading...</h3>;
  return (
    <div className="container mt-4">
      <h3>Add Payment</h3>
      <Formik
        initialValues={{
          registrationId: "",
          username: "",
          mobile: "",
          technology: "",
          totalFee: 0,
          amountPaid: "",
          due: 0,
          paymentMode: "cash",
          notes: "",
          screenshot: null,
        }}
        validationSchema={Schema}
        onSubmit={async (values, { resetForm }) => {
          const fd = new FormData();
          Object.keys(values).forEach((k) => {
            if (k !== "screenshot") fd.append(k, values[k]);
          });
          if (values.screenshot) fd.append("screenshot", values.screenshot);
          console.log(fd);
          const res = await fetch("https://edupoly-website-backend.vercel.app/api/payment/add", {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` },
            body: fd,
          });
         const data = await res.json();
          if (data.payment) {
            alert("Payment sent for approval");
            toast.success
            resetForm();
          } else {
            // alert("Error: " + (data.message || "Unknown"));
            toast.error("Error: " + (data.message || "Unknown"))
          }
        }}>
        {({ values, setFieldValue, errors, touched }) => (
          <Form className="card p-4">
            <label>Select Course</label>
            <Field
              as="select"
              name="registrationId"
              className="form-control"
              onChange={(e) => {
                const id = e.target.value;
                setFieldValue("registrationId", id)
                const selected = registrations.find((r) => r._id === id);
                if (!selected) return;
                const total = Number(selected.totalFee || 0);
                const paid = Number(selected.amountPaid || 0);
                const remaining = Math.max(total - paid, 0);
                setFieldValue("username", selected.username);
                setFieldValue("technology",
                  selected.technology?.name || selected.technology
                );
                setFieldValue("mobile", selected.mobile || selected.mobilenumber);
                setFieldValue("totalFee", remaining);
                setFieldValue("due", remaining);
                setFieldValue("amountPaid", "");
              }}>
              <option value="">Select Registered Course</option>
              {registrations.map((r) => (
                <option key={r._id} value={r._id}>
                  {r.technology?.name || r.technology}
                </option>
              ))}
            </Field>
              {touched.registrationId && errors.registrationId && (
              <small className="text-danger">{errors.registrationId}</small>
            )}
            <label className="mt-2">Student Name</label>
            <Field className="form-control" name="username" disabled />
             <label>Mobile</label>
            <Field className="form-control" name="mobile" disabled />
            <label>Course</label>
            <Field className="form-control" name="technology" disabled />
            <label>Total Fee</label>
            <Field className="form-control" name="totalFee" disabled />
            <label>Amount Paid</label>
            <Field
              type="number"
              name="amountPaid"
              className="form-control"
              onChange={(e) => {
                const paid = Number(e.target.value || 0);
                setFieldValue("amountPaid", e.target.value);
                setFieldValue("due", values.totalFee - paid); }}/>
            {touched.amountPaid && errors.amountPaid && (
              <small className="text-danger">{errors.amountPaid}</small>
            )}
           <label>Due</label>
            <Field className="form-control" name="due" disabled />
            <label>Payment Mode</label>
            <Field as="select" name="paymentMode" className="form-control">
              <option value="cash">Cash</option>
              <option value="upi">UPI</option>
              <option value="online">Online</option>
              <option value="bank">Bank Transfer</option>
            </Field>
            {values.paymentMode !== "cash" && (
              <>
                <label className="mt-3">Upload Screenshot</label>
                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  className="form-control"
                  onChange={(e) =>
                    setFieldValue("screenshot", e.target.files[0])
                  }
                />
                {touched.screenshot && errors.screenshot && (
                  <small className="text-danger">{errors.screenshot}</small>
                )}
              </>
            )}
            <label className="mt-2">Notes</label>
            <Field as="textarea" name="notes" className="form-control" />
            <button className="btn btn-primary mt-3" type="submit">
              Submit Payment
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
