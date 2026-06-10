import React from 'react';
import './assessment-styles.css';
import { useNavigate } from 'react-router-dom'; 
const AssessmentVRUnity = () => {
    const navigate = useNavigate(); 

    const handleSubmit = (e) => {
        e.preventDefault(); 
        navigate('/score'); 
    };

    return (
        <div className="vrhardware-assessment-container">
            <div className="vrhardware-assessment-header">
                <h1>
                    Assessment: <span>VR Hardware and Software Integration</span>
                </h1>
                <div className="vrhardware-total-marks">Total Marks: 10</div>
            </div>

            {/* ✅ Attach handleSubmit to form */}
            <form className="vrhardware-quiz-form" onSubmit={handleSubmit}>
                <div className="question">
                    <p>1. Which component is essential for tracking user head movements in VR?</p>
                    <label>
                        <input type="radio" name="q1" /> Graphics Card
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q1" /> Head-Mounted Display
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q1" /> Head Tracking Sensor
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q1" /> VR Gloves
                    </label>
                </div>

                <div className="question">
                    <p>2. What does SDK stand for in VR software development?</p>
                    <label>
                        <input type="radio" name="q2" /> Software Driver Kit
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q2" /> Software Development Kit
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q2" /> Secure Device Kernel
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q2" /> Software Device Komponent
                    </label>
                </div>

                <div className="question">
                    <p>3. Which of the following is a common VR software platform?</p>
                    <label>
                        <input type="radio" name="q3" /> Adobe Photoshop
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q3" /> Unreal Engine
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q3" /> VLC Media Player
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q3" /> MS Paint
                    </label>
                </div>

                <div className="question">
                    <p>4. What role does latency play in VR experience?</p>
                    <label>
                        <input type="radio" name="q4" /> It enhances resolution
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q4" /> It improves battery life
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q4" /> It affects motion sickness and realism
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q4" /> It has no role
                    </label>
                </div>

                <div className="question">
                    <p>5. Which device is typically used to provide spatial audio in VR?</p>
                    <label>
                        <input type="radio" name="q5" /> Mouse
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q5" /> Monitor Speakers
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q5" /> VR Headset with Built-in Headphones
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="q5" /> Game Controller
                    </label>
                </div>

                <button type="submit" className="submit-btn">Submit Assessment</button>
            </form>
        </div>
    );
};

export default AssessmentVRUnity;
