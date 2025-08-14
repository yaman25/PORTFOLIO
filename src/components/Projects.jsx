import React from 'react';
import '../styles/Projects.css';

const projects = [
  {
    title: "ASP Cricket | E-Commerce Website",
    image: require('../assets/project-images/aspcricket.png'),
    desc: "•	ASP Cricket E-Commerce is an online platform dedicated to selling high-quality cricket equipment and accessories.",
    desc1: "•	Developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js), the website offers a seamless and efficient user experience with features like product browsing, filtering, cart management, and a secure checkout system.",
    url: "http://localhost:3001"
  },
  {
    title: "Qr Code Generator",
    image: require('../assets/project-images/qrcode.png'),
    desc: "A modern web application that instantly converts any text, URL, email, or phone number into downloadable QR codes.",
    url: "#"
  },
  {
    title: "Qr Code Generator",
    image: require('../assets/project-images/qrcode.png'),
    desc: "Creative multipage landing kit with Figma & React",
    url: "#"
  },
  {
    title: "Qr Code Generator",
    image: require('../assets/project-images/qrcode.png'),
    desc: "Creative multipage landing kit with Figma & React",
    url: "#"
  },
  // Add more projects as needed
];

const Projects = () => (
  <section className="projects-section" id="projects">
    <h2>PORTFOLIO</h2>
    <div className="projects-grid">
      {projects.map((proj, idx) => (
        <div className="project-card" key={idx}>
          <img src={proj.image} alt={proj.title} />
          <div className="project-info">
            <h4>{proj.title}</h4>
            <p>{proj.desc}</p>
            <p>{proj.desc1}</p>
            <a href={proj.url} target="_blank" rel="noreferrer">View</a>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
