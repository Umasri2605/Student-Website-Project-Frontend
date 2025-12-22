import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function TechnologiesPage() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [dbTechnologies, setDbTechnologies] = useState([]);
  useEffect(() => {
    fetch("https://edupoly-website-backend.vercel.app/api/technology") 
      .then(res => res.json())
      .then(data => setDbTechnologies(data))
      .catch(err => console.error("Error fetching technologies:", err));
  }, []);
  const allTechnologies = [
      ...dbTechnologies.map(t => ({
      name: t.name || t.title,
      image: t.icon || t.image,
      description: t.description,
      topics: t.topics || ["Basics", "Core Concepts", "Advanced Features"]
    }))
  ];
  const toggleExpand = index => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };
  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold mx-auto">Technologies We Offer</h1>
        <Link to="/register">
          <button className="btn btn-success px-4">Register For Courses</button>
        </Link>
      </div>
      <div className="row g-4">
        {allTechnologies.map((tech, index) => {
          const isExpanded = expandedIndex === index;
        return (
            <div className="col-md-6 col-lg-4" key={index}>
              <div
                className="card shadow-sm h-100"
                style={{ cursor: "pointer" }}
                onClick={() => toggleExpand(index)}>
                <img
                  src={tech.image}
                  alt={tech.name}
                  className="card-img-top p-3"
                  style={{
                    height: "150px",
                    objectFit: "contain",
                    backgroundColor: "#f5f5f5"
                  }}/>
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{tech.name}</h5>
                  {isExpanded && (
                    <div className="mt-3 text-start">
                      <p style={{ fontSize: "0.95rem" }}>{tech.description}</p>
                      <h6 className="fw-bold">Main Topics:</h6>
                      <ul style={{ fontSize: "0.9rem" }}>
                        {tech.topics.map((topic, idx) => (
                          <li key={idx}>{topic}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
