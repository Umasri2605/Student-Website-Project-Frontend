import React, { useEffect, useState } from "react";

export default function ManageTechnologies() {
  const [technologies, setTechnologies] = useState([]);
  const fetchTechnologies = async () => {
    try {
      const res = await fetch("https://edupoly-website-backend.vercel.app/api/technology");
      const data = await res.json();
      setTechnologies(data);
    } catch (err) {
      console.log("Fetch error:", err);
    }
  };
  useEffect(() => {
    fetchTechnologies();
  }, []);
  const handleDelete = async (id) => {
    await fetch(`https://edupoly-website-backend.vercel.app/api/technology/${id}`, {
      method: "DELETE",
    });
    fetchTechnologies();
  };
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Manage Technologies</h2>
      {technologies.length === 0 ? (
    <p>No technologies added yet.</p>
      ) : (
        technologies.map((tech) => (
          <div key={tech._id} className="border p-3 mb-3 rounded shadow-sm">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h4>{tech.title}</h4>
                <p>{tech.description}</p>
              </div>
              {tech.logo && (
                <img
                  src={tech.logo}
                  alt="logo"
                  style={{ width: "80px", height: "80px", objectFit: "contain" }}/>
              )}
            </div>
            <div className="mt-3">
              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => alert("Open the Edit page here")}>Edit</button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(tech._id)}>Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
