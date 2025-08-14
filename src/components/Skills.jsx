import React from 'react';
import '../styles/Skills.css';

const Skills = () => (
    <div className="greeting-background" id="skills">
        <div className="greeting-content">
            <div className="about-header1">
                <h2>SKILLS</h2>
            </div>
            <h1 className="greeting-title">
                Hey, Nice to see you here.<br />
                <span className="greeting-subtitle">Here, What I have learned till now.</span>
            </h1>
            <h1 className='heading'>Using Now:</h1>
            <div className='using'>
                <div className="greeting-cards">
                    <div className="greeting-card1">
                        <img src={require('../assets/skill-icons/html.png')} alt="Profile" className="card-img" />
                        <span className="card-title">HTML5</span>
                    </div>
                    <div className="greeting-card2">
                        {/* Replace with real person image if desired */}
                        <img src={require('../assets/skill-icons/css.png')} alt="Profile" className="card-img" />
                        <span className="card-title">CSS3</span>
                    </div>
                    <div className="greeting-card3">
                        <img src={require('../assets/skill-icons/javascript.png')} alt="Profile" className="card-img" />
                        <span className="card-title">JavaScript</span>
                    </div>
                    <div className="greeting-card4">
                        <img src={require('../assets/skill-icons/react.png')} alt="Profile" className="card-img" />
                        <span className="card-title">ReactJS</span>
                    </div>
                    <div className="greeting-card5">
                        <img src={require('../assets/skill-icons/c.png')} alt="Profile" className="card-img" />
                        <span className="card-title">C</span>
                    </div>
                    <div className="greeting-card6">
                        <img src={require('../assets/skill-icons/c++.png')} alt="Profile" className="card-img" />
                        <span className="card-title">C++</span>
                    </div>
                    <div className="greeting-card7">
                        <img src={require('../assets/skill-icons/java.png')} alt="Profile" className="card-img" />
                        <span className="card-title">Java</span>
                    </div>
                    <div className="greeting-card8">
                        <img src={require('../assets/skill-icons/python.png')} alt="Profile" className="card-img" />
                        <span className="card-title">Python</span>
                    </div>
                </div>
                <div className='learning'>
                    <h1 className='heading'>Learning:</h1>
                    <div className="greeting-cards">
                        <div className="greeting-card9">
                            <img src={require('../assets/skill-icons/mongodb.png')} alt="Profile" className="card-img" />
                            <span className="card-title">MongoDB</span>
                        </div>
                        <div className="greeting-card10">
                            <img src={require('../assets/skill-icons/expressjs.png')} alt="Profile" className="card-img" />
                            <span className="card-title">ExpressJS</span>
                        </div>
                        <div className="greeting-card11">
                            <img src={require('../assets/skill-icons/nodejs.png')} alt="Profile" className="card-img" />
                            <span className="card-title">NodeJS</span>
                        </div>
                        <div className="greeting-card12">
                            <img src={require('../assets/skill-icons/mysql.png')} alt="Profile" className="card-img" />
                            <span className="card-title">MySQL</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export default Skills;
