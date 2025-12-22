import React from 'react';
import { FaGlobe, FaYoutube, FaGithub } from 'react-icons/fa'; 

function Footer() {
  return (
    <footer
      className="fixed-bottom"
      style={{
        backgroundColor: "lightgreen",
        color: "white",
        padding: "20px 0",
        marginTop: "10px",
        }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 40px",
          flexWrap: "wrap",
        }}>
        <div style={{ fontSize: "14px", display: "flex", alignItems: "center", gap: "5px" }}>
          <FaGlobe /> © 2025 EduPoly Institute
        </div>
        <div style={{ fontSize: "14px", opacity: 0.9 }}>
          Learn • Practice • Build Real Projects
        </div>
        <div style={{ fontSize: "14px", display: "flex", alignItems: "center", gap: "10px" }}>
          <a href="https://edupolyoldsite.vercel.app/" target="_blank" rel="noreferrer" style={{ color: "#FFD700" }}>
            <FaGlobe /> Website
          </a>
          <a href="https://www.youtube.com/@edupoly" target="_blank" rel="noreferrer" style={{ color: "#FF0000" }}>
            <FaYoutube /> YouTube
          </a>
          <a href="https://github.com/edupoly" target="_blank" rel="noreferrer" style={{ color: "#FFFFFF" }}>
            <FaGithub /> GitHubEdupoly
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
