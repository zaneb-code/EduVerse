import React from 'react';
import './assessment-styles.css';
import { useNavigate } from 'react-router-dom';

const VRAssessment = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); 
    navigate('/score'); 
  };
  return (
    <div className="vr-assessment-page">
      <div className="vr-assessment-container">
        <div className="vr-assessment-header">
          <h1>
            Assessment: <span>Advanced VR Programming and Optimization</span>
          </h1>
          <div className="vr-total-marks">Total Marks: 10</div>
        </div>

        <form className="vr-quiz-form" onSubmit={handleSubmit}>

          <div className="question">
            <p>1. Which of the following is a key challenge in VR multiplayer development?</p>
            <label>
              <input type="radio" name="q1" /> High-resolution rendering
            </label>
            <br />
            <label>
              <input type="radio" name="q1" /> Network latency and synchronization
            </label>
            <br />
            <label>
              <input type="radio" name="q1" /> Physics simulation
            </label>
            <br />
            <label>
              <input type="radio" name="q1" /> VR hardware compatibility
            </label>
          </div>

          <div className="question">
            <p>2. What is the primary role of haptic feedback in VR development?</p>
            <label>
              <input type="radio" name="q2" /> To provide tactile feedback for actions
            </label>
            <br />
            <label>
              <input type="radio" name="q2" /> To enhance network synchronization
            </label>
            <br />
            <label>
              <input type="radio" name="q2" /> To optimize graphical performance
            </label>
            <br />
            <label>
              <input type="radio" name="q2" /> To reduce system latency
            </label>
          </div>

          <div className="question">
            <p>3. Which of the following is NOT a typical input device used in VR environments?</p>
            <label>
              <input type="radio" name="q3" /> VR Gloves
            </label>
            <br />
            <label>
              <input type="radio" name="q3" /> Motion Trackers
            </label>
            <br />
            <label>
              <input type="radio" name="q3" /> 3D Audio Headphones
            </label>
            <br />
            <label>
              <input type="radio" name="q3" /> Lightguns
            </label>
          </div>

          <div className="question">
            <p>4. What optimization technique can help reduce bandwidth usage in multiplayer VR applications?</p>
            <label>
              <input type="radio" name="q4" /> Sending raw data without compression
            </label>
            <br />
            <label>
              <input type="radio" name="q4" /> Optimizing the frequency of updates sent to the client
            </label>
            <br />
            <label>
              <input type="radio" name="q4" /> Using higher resolution textures
            </label>
            <br />
            <label>
              <input type="radio" name="q4" /> Streaming data directly from the server
            </label>
          </div>

          <div className="question">
            <p>5. What is the primary purpose of using a network protocol in multiplayer VR applications?</p>
            <label>
              <input type="radio" name="q5" /> To manage game physics
            </label>
            <br />
            <label>
              <input type="radio" name="q5" /> To synchronize data and manage player interactions
            </label>
            <br />
            <label>
              <input type="radio" name="q5" /> To optimize the visual fidelity of the game
            </label>
            <br />
            <label>
              <input type="radio" name="q5" /> To adjust the frame rate of the VR experience
            </label>
          </div>

          <button type="submit" className="submit-btn">
            Submit Assessment
          </button>
        </form>
      </div>
    </div>
  );
};

export default VRAssessment;
