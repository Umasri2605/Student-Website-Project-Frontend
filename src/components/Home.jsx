import React from 'react';
function Home() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "70px 40px",
        backgroundColor: "#e9f5ff", 
        flexWrap: "wrap", 
        gap: "20px",
      }}>
      <div
        style={{
          fontSize: "1.5em",
          display: "flex",
          flexDirection: "column",
          flex: "1 1 400px", 
          alignItems: "center",
          textAlign: "center",
          minWidth: "300px",
        }}>
        <h1><b>Code Your Career</b></h1>
        <h2><b>Prepare Practice Perform</b></h2>
        <p style={{ fontSize: "1.1em", marginTop: "15px" }}>
          Best Training for Practical Interactive Learning.  
          Advance your career by creating applications with Industry Experts.  
          We simplify Complex Problems into Small Steps to help you develop real skills.
        </p>
      </div>
      <div style={{ flex: "1 1 400px", textAlign: "center" }}>
        <img
          style={{
            width: "100%",
            maxWidth: "750px",
            borderRadius: "15px",
          }}
          src="https://edupoly.in/assets/best-fullstack-training-hyderabad.png"
          alt="Fullstack Training"/>
      </div>
    </div>
  );
}

export default Home;
