import React, { useEffect, useState } from "react";

export default function RegisteredCourses() {
  const [courses, setCourses] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  const techImages = {
    NodeJS: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Node.js_logo.svg/2560px-Node.js_logo.svg.png",
    JavaScript: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Unofficial_JavaScript_logo_2.svg/2048px-Unofficial_JavaScript_logo_2.svg.png",
    ReactJS: "https://www.nicepng.com/png/detail/222-2224705_react-js-logo.png",
    Angular: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVUcQofbdW28AoTCjLFzojT7sSZQVsEurWQA&s",
    MongoDB: "https://toppng.com/uploads/preview/mongodb-logo-vector-11573974015v1n2smgkxa.jpg",
    ExpressJS: "https://cdn.hashnode.com/res/hashnode/image/upload/v1675637255386/f3a9a38b-116d-4b35-8f46-8d8abb78166f.png",
    Java: "https://images.seeklogo.com/logo-png/15/1/java-logo-png_seeklogo-158094.png",
    Python: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/4e105f96750899.5eb54f337fb8e.png",
    PHP:"https://images.seeklogo.com/logo-png/44/1/php-logo-png_seeklogo-441548.png",
  };

  useEffect(() => {
    if (user?._id) {
      fetch(`https://edupoly-website-backend.vercel.app/api/register/user-courses/${user._id}`)
        .then(res => res.json())
        .then(data => {
          console.log("COURSES ", data.courses);
          setCourses(data.courses || []);
        })
        .catch(err => console.error("Courses Fetch Error:", err));
    }
  }, [user?._id]);

  if (!courses.length) {
    return <h3 className="mt-4 text-center">No Registered Courses</h3>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Registered Courses</h2>

      <div className="row">
        {courses.map(course => {
          const techName = course.technology;
          const techImage =
            techImages[techName] || "https://via.placeholder.com/300x150";

          return (
            <div className="col-md-4 mb-4" key={course.registerId}>
              <div
                className="card h-100 shadow text-center"
                style={{
                  transition: "transform 0.3s, box-shadow 0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
                }}
              >
                <img
                  src={techImage}
                  alt={techName}
                  className="card-img-top p-3"
                  style={{
                    height: "150px",
                    objectFit: "contain",
                    transition: "transform 0.3s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.15)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                />

                <div className="card-body">
                  <h5 className="card-title">{techName}</h5>

                  <p className="card-text">
                    <strong>Total Fee:</strong> ₹{course.totalFee}
                  </p>

                  <p className="card-text">
                    <strong>Installment:</strong> {course.installmentType}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

