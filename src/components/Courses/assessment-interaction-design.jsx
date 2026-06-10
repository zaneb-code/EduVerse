import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import './assessment-styles.css';

const AssessmentInteractionUX = () => {
  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault(); 
    navigate('/score');
  };

  return (
    <div className="uxvr-assessment-container">
      <div className="uxvr-assessment-header">
        <h1>Assessment: <span>Interaction Design and UX in VR</span></h1>
        <div className="uxvr-total-marks">Total Marks: 10</div>
      </div>

      <form className="uxvr-quiz-form" onSubmit={handleSubmit}>
        <div className="question">
          <p>1. What does UX stand for in VR design?</p>
          <label><input type="radio" name="q1" /> User Xperience</label><br />
          <label><input type="radio" name="q1" /> User Experience</label><br />
          <label><input type="radio" name="q1" /> Unified Experience</label><br />
          <label><input type="radio" name="q1" /> Unreal Experience</label>
        </div>

        <div className="question">
          <p>2. Which of the following is a key principle of interaction design in VR?</p>
          <label><input type="radio" name="q2" /> Complex gestures</label><br />
          <label><input type="radio" name="q2" /> Minimal feedback</label><br />
          <label><input type="radio" name="q2" /> Intuitive controls</label><br />
          <label><input type="radio" name="q2" /> Static environments</label>
        </div>

        <div className="question">
          <p>3. What is "presence" in VR UX?</p>
          <label><input type="radio" name="q3" /> Feeling of watching a video</label><br />
          <label><input type="radio" name="q3" /> Physical sensation of movement</label><br />
          <label><input type="radio" name="q3" /> Sense of being inside the virtual world</label><br />
          <label><input type="radio" name="q3" /> The controller's vibration feedback</label>
        </div>

        <div className="question">
          <p>4. Which of these improves accessibility in VR UX?</p>
          <label><input type="radio" name="q4" /> Voice commands</label><br />
          <label><input type="radio" name="q4" /> High latency</label><br />
          <label><input type="radio" name="q4" /> Fast transitions</label><br />
          <label><input type="radio" name="q4" /> Complex menus</label>
        </div>

        <div className="question">
          <p>5. What is the purpose of user testing in UX design?</p>
          <label><input type="radio" name="q5" /> To finalize the software build</label><br />
          <label><input type="radio" name="q5" /> To reduce frame rates</label><br />
          <label><input type="radio" name="q5" /> To gather feedback and improve experience</label><br />
          <label><input type="radio" name="q5" /> To increase asset size</label>
        </div>

        <button type="submit" className="submit-btn">Submit Assessment</button>
      </form>
    </div>
  );
};

export default AssessmentInteractionUX;
