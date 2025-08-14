import React from 'react';
import '../styles/Portfolio.css';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';

const Portfolio = () => {
  return (
    <div className="portfolio">
      <nav className="portfolio-navbar">
        <div className="portfolio-logo">
            <a href='#'> <img src={require('../assets/eagle.png')} alt="Profile" /> </a> 
        </div>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact Me</a></li>
        </ul>
      </nav>
      <header className="portfolio-header">
        <div className='portfolio-desc'>
          <h3>Hi, I am</h3>
          <h1 className="portfolio-name">Yaman Pawar</h1>
          <h2 className="portfolio-title">Front-End Developer</h2>
          <p className="portfolio-socials">
            <a href="https://github.com/" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></a>
            <a href="https://twitter.com/" target="_blank" rel="noreferrer"><i className="fab fa-twitter"></i></a>
          </p>
        </div>
        <div className="portfolio-photo">
          <img src={require('../assets/profile.jpeg')} alt="Profile" />
        </div>
        
      </header>
      <About />
      <Skills/>
      <Projects />
      <Contact />
      <footer className="portfolio-footer">
        <p>© 2025 Yaman Pawar</p>
        <div className="portfolio-footer-socials">
          <a href="https://github.com/"><i className="fab fa-github"></i></a>
          <a href="https://linkedin.com/"><i className="fab fa-linkedin"></i></a>
          <a href="https://twitter.com/"><i className="fab fa-twitter"></i></a>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
