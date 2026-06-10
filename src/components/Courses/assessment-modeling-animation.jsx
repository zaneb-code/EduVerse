import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import './assessment-styles.css';

const ModelingAssessment = () => {
  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault(); 
    navigate('/score'); 
  };

  return (
    <div className="modeling-assessment-container">
      <div className="modeling-assessment-header">
        <h1>Assessment: <span>Modeling and Animation in VR</span></h1>
        <div className="modeling-total-marks">Total Marks: 10</div>
      </div>

      <form className="modeling-quiz-form" onSubmit={handleSubmit}>
        <div className="question">
          <p>1. Which file format is commonly used for 3D models in VR?</p>
          <label>
            <input type="radio" name="q1" /> .mp4
          </label><br />
          <label>
            <input type="radio" name="q1" /> .fbx
          </label><br />
          <label>
            <input type="radio" name="q1" /> .docx
          </label><br />
          <label>
            <input type="radio" name="q1" /> .exe
          </label>
        </div>

        <div className="question">
          <p>2. What is rigging in 3D animation?</p>
          <label>
            <input type="radio" name="q2" /> Applying textures
          </label><br />
          <label>
            <input type="radio" name="q2" /> Creating sound effects
          </label><br />
          <label>
            <input type="radio" name="q2" /> Building a skeletal structure
          </label><br />
          <label>
            <input type="radio" name="q2" /> Rendering the animation
          </label>
        </div>

        <div className="question">
          <p>3. Which software is widely used for 3D modeling?</p>
          <label>
            <input type="radio" name="q3" /> Adobe Illustrator
          </label><br />
          <label>
            <input type="radio" name="q3" /> Unity Hub
          </label><br />
          <label>
            <input type="radio" name="q3" /> Blender
          </label><br />
          <label>
            <input type="radio" name="q3" /> Visual Studio
          </label>
        </div>

        <div className="question">
          <p>4. What does keyframing mean in animation?</p>
          <label>
            <input type="radio" name="q4" /> Adding background music
          </label><br />
          <label>
            <input type="radio" name="q4" /> Capturing VR input
          </label><br />
          <label>
            <input type="radio" name="q4" /> Marking important positions in a motion timeline
          </label><br />
          <label>
            <input type="radio" name="q4" /> Writing shaders
          </label>
        </div>

        <div className="question">
          <p>5. What is skinning in animation?</p>
          <label>
            <input type="radio" name="q5" /> Coloring the model
          </label><br />
          <label>
            <input type="radio" name="q5" /> Attaching the mesh to the skeleton
          </label><br />
          <label>
            <input type="radio" name="q5" /> Applying physics
          </label><br />
          <label>
            <input type="radio" name="q5" /> Cropping textures
          </label>
        </div>

        <button type="submit" className="submit-btn">Submit Assessment</button>
      </form>
    </div>
  );
};

export default ModelingAssessment;
