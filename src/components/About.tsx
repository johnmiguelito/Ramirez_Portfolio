import React from 'react';
import './About.css';
import aboutImage from '../assets/about.jpg';  

const About: React.FC = () => {
  return (
    <section id="about" className="about-section">
      <h2 className="about-title">About Me</h2>
      <div className="about-underline"></div>  

      <div className="about-content-wrapper">
        <div className="about-left-column">
          <div className="about-image-card">
            <div className="about-image-border">
              <img src={aboutImage} alt="John Miguel Ramirez  " className="about-profile-image" />
            </div>
          </div>
          <div className="about-details-card">
            <p>21 Years Old</p>
            <p>3rd Year</p>
            <p>Brgy. Sawang</p>
          </div>
        </div>

        <div className="about-right-column">
          <div className="about-info-card">
            <p className="about-greeting">Hi, I am</p>
            <h3 className="about-name">John Miguel Ramirez</h3>
            <p className="about-tagline">An Information Technology Student</p>
            <p className="about-description">
              I was born on February 20, 2004, in Romblon, Romblon. 
              At present, I live in Barangay Sawang. I am currently a 
              third-year student at Romblon State University, Romblon 
              Campus, where I am pursuing a Bachelor of Science in Information Technology.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;