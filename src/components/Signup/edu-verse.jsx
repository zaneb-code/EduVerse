import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate from react-router-dom
import './edu-verse-styles.css';

const Eduverse = () => {
  const navigate = useNavigate(); // Initialize useNavigate hook

  const handleSignUpClick = () => {
    navigate('/signup'); // Navigate to /signup when the button is clicked
  };

  return (
    <div className="eduverse-wrapper">
      <nav>
        <ul>
          <li><a href="#">TEAM</a></li>
          <li><a href="login.html">LOGIN</a></li>
          <li><button className="signup" onClick={handleSignUpClick}>SIGN UP</button></li> {/* Add onClick event to handle navigation */}
        </ul>
      </nav>

      <div className="eduverse-container">
        <div className="column">
          <span>E</span>
          <span>D</span>
          <span>U</span>
        </div>
        <div className="column">
          <span>V</span>
          <span>E</span>
          <span>R</span>
          <span>S</span>
          <span>E</span>
        </div>
      </div>

      <p>Step into the future of education through virtual reality. Explore robotics and innovation with immersive learning experiences.</p>
    </div>
  );
};

export default Eduverse;
