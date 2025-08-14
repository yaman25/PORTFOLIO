import React from 'react';
import '../styles/About.css';

const About = () => (
  <section className="about-section" id="about">
    <div className="about-header">
      <h2>ABOUT ME</h2>
    </div>
    <p className="about-subtext">
      A passionate front-end developer turning ideas into sleek, interactive web experiences.
    </p>

    <div className="explore-container">
      <span className="line"></span>
      <span className="explore-text">EXPLORE</span>
      <span className="line"></span>
    </div>

    <div className='divider'><img src={require('../assets/separator.png')} alt="Profile" /></div>
    <div className="about-services">
      <div className="service1">
        <h3>DESIGN</h3>
        <p>
          I can design the site based on your needs and suggestions. I can also design the site from scratch 
          and consult you during the job.
        </p>
      </div>
      <div className="service2">
        <h3>DEVELOPMENT</h3>
        <p>
          I can code the site based on your needs and suggestions. I can also develop the site from scratch 
          and consult you during the job.
        </p>
      </div>
      <div className="service3">
        <h3>MAINTENANCE</h3>
        <p>
          I can maintain the site based on your needs and suggestions. I can also upgrade the site from scratch 
          and consult you during the job.
        </p>
      </div>
      <div className="service3">
        <h3>MAINTENANCE</h3>
        <p>
          I can maintain the site based on your needs and suggestions. I can also upgrade the site from scratch 
          and consult you during the job.
        </p>
      </div>
    </div>
  </section>
);

export default About;
