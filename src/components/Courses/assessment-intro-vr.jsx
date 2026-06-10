import React, { useState } from 'react'; 
import { useNavigate } from 'react-router-dom'; 
import './assessment-styles.css';

const AssessmentVR = () => {
    const [formData, setFormData] = useState({
        q1: '',
        q2: '',
        q3: '',
        q4: '',
        q5: ''
    });

    const navigate = useNavigate(); 

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
       
        console.log(formData); 
       
        navigate('/score'); 
    };

    return (
        <div className="intro-vr-assessment-container">
            <div className="intro-vr-assessment-header">
                <h1>Assessment: <span>Introduction to Virtual Reality</span></h1>
                <div className="intro-vr-total-marks">Total Marks: 10</div>
            </div>

            <form className="intro-vr-quiz-form" onSubmit={handleSubmit}>
                <div className="question">
                    <p>1. What does VR stand for?</p>
                    <label>
                        <input type="radio" name="q1" value="Visual Reality" onChange={handleInputChange} /> Visual Reality
                    </label><br />
                    <label>
                        <input type="radio" name="q1" value="Virtual Reality" onChange={handleInputChange} /> Virtual Reality
                    </label><br />
                    <label>
                        <input type="radio" name="q1" value="Visionary Realm" onChange={handleInputChange} /> Visionary Realm
                    </label><br />
                    <label>
                        <input type="radio" name="q1" value="Variable Reality" onChange={handleInputChange} /> Variable Reality
                    </label>
                </div>

                <div className="question">
                    <p>2. Who is considered one of the pioneers of Virtual Reality?</p>
                    <label>
                        <input type="radio" name="q2" value="Steve Jobs" onChange={handleInputChange} /> Steve Jobs
                    </label><br />
                    <label>
                        <input type="radio" name="q2" value="Ivan Sutherland" onChange={handleInputChange} /> Ivan Sutherland
                    </label><br />
                    <label>
                        <input type="radio" name="q2" value="Bill Gates" onChange={handleInputChange} /> Bill Gates
                    </label><br />
                    <label>
                        <input type="radio" name="q2" value="Mark Zuckerberg" onChange={handleInputChange} /> Mark Zuckerberg
                    </label>
                </div>

                <div className="question">
                    <p>3. Which of these is commonly used in VR systems?</p>
                    <label>
                        <input type="radio" name="q3" value="Mouse" onChange={handleInputChange} /> Mouse
                    </label><br />
                    <label>
                        <input type="radio" name="q3" value="Keyboard" onChange={handleInputChange} /> Keyboard
                    </label><br />
                    <label>
                        <input type="radio" name="q3" value="VR Headset" onChange={handleInputChange} /> VR Headset
                    </label><br />
                    <label>
                        <input type="radio" name="q3" value="Monitor" onChange={handleInputChange} /> Monitor
                    </label>
                </div>

                <div className="question">
                    <p>4. VR primarily engages which human sense?</p>
                    <label>
                        <input type="radio" name="q4" value="Hearing" onChange={handleInputChange} /> Hearing
                    </label><br />
                    <label>
                        <input type="radio" name="q4" value="Sight" onChange={handleInputChange} /> Sight
                    </label><br />
                    <label>
                        <input type="radio" name="q4" value="Taste" onChange={handleInputChange} /> Taste
                    </label><br />
                    <label>
                        <input type="radio" name="q4" value="Smell" onChange={handleInputChange} /> Smell
                    </label>
                </div>

                <div className="question">
                    <p>5. Which term describes the feeling of being present in a virtual world?</p>
                    <label>
                        <input type="radio" name="q5" value="Feedback" onChange={handleInputChange} /> Feedback
                    </label><br />
                    <label>
                        <input type="radio" name="q5" value="Latency" onChange={handleInputChange} /> Latency
                    </label><br />
                    <label>
                        <input type="radio" name="q5" value="Immersion" onChange={handleInputChange} /> Immersion
                    </label><br />
                    <label>
                        <input type="radio" name="q5" value="Syncing" onChange={handleInputChange} /> Syncing
                    </label>
                </div>

                <button type="submit" className="submit-btn">Submit Assessment</button>
            </form>
        </div>
    );
};

export default AssessmentVR;
