import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for navigation
import './assessment-styles.css';

const UnityAssessment = () => {
  const navigate = useNavigate(); // Create navigate instance

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent the default form submission
    navigate('/score'); // Navigate to the Score page
  };

  return (
    <div className="unity-assessment-page">
      <div className="unity-assessment-container">
        <div className="unity-assessment-header">
          <h1>Assessment: <span>VR Content Development with Unity</span></h1>
          <div className="unity-total-marks">Total Marks: 10</div>
        </div>

        <form className="unity-quiz-form" onSubmit={handleSubmit}>
          <div className="question">
            <p>1. Which engine is primarily used for VR content development in this course?</p>
            <label><input type="radio" name="q1" /> Unreal Engine</label><br />
            <label><input type="radio" name="q1" /> Unity</label><br />
            <label><input type="radio" name="q1" /> CryEngine</label><br />
            <label><input type="radio" name="q1" /> Godot</label>
          </div>

          <div className="question">
            <p>2. What language is most commonly used for scripting in Unity?</p>
            <label><input type="radio" name="q2" /> Python</label><br />
            <label><input type="radio" name="q2" /> Java</label><br />
            <label><input type="radio" name="q2" /> C#</label><br />
            <label><input type="radio" name="q2" /> JavaScript</label>
          </div>

          <div className="question">
            <p>3. What is the Unity Asset Store used for?</p>
            <label><input type="radio" name="q3" /> Buying game consoles</label><br />
            <label><input type="radio" name="q3" /> Downloading source code</label><br />
            <label><input type="radio" name="q3" /> Acquiring pre-built assets and tools</label><br />
            <label><input type="radio" name="q3" /> Uploading game builds</label>
          </div>

          <div className="question">
            <p>4. Which VR SDK is commonly used with Unity?</p>
            <label><input type="radio" name="q4" /> SteamVR</label><br />
            <label><input type="radio" name="q4" /> Oculus SDK</label><br />
            <label><input type="radio" name="q4" /> OpenXR</label><br />
            <label><input type="radio" name="q4" /> All of the above</label>
          </div>

          <div className="question">
            <p>5. Which Unity feature helps you test scenes without building the app?</p>
            <label><input type="radio" name="q5" /> Play Mode</label><br />
            <label><input type="radio" name="q5" /> Scene Loader</label><br />
            <label><input type="radio" name="q5" /> Game Export</label><br />
            <label><input type="radio" name="q5" /> Build &amp; Run</label>
          </div>

          <button type="submit" className="submit-btn">Submit Assessment</button>
        </form>
      </div>
    </div>
  );
};

export default UnityAssessment;
