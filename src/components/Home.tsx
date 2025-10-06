import React from 'react';
import './Home.css';
import profileImage from '../assets/home.jpg';  

const Home: React.FC = () => {
  return (
    <div id="home" className="home-container">
      <div className="main-content-wrapper">  
        <div className="left-section">  
          <p className="welcome-text">Welcome,</p>
          <h1 className="name-heading">I'm <span className="highlight-name-home">John Miguel</span></h1>
          <p className="description-text">An IT Student</p>
        </div>

        <div className="right-section">  
          <div className="image-wrapper">
            <img
              src={profileImage}
              alt="John Miguel"
              className="profile-image"
            />
          </div>
          <a href="#about" className="learn-more-button">
            Learn More
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;