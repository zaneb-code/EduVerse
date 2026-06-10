import React from 'react';
import { useNavigate } from 'react-router-dom';

const Lesson4 = () => {
    const navigate = useNavigate(); 

    const styles = {
        body: {
            backgroundColor: '#000',
            color: '#fff',
            fontFamily: 'Arial, sans-serif',
            padding: '40px',
        },
        pageTitle: {
            color: '#00ff99',
        },
        subheading: {
            color: '#ffcc00',
        },
        paragraph: {
            fontSize: '18px',
            lineHeight: '1.6',
        },
        listItem: {
            fontSize: '18px',
        },
        button: {
            marginTop: '20px',
            padding: '10px 20px',
            backgroundColor: '#00ff99',
            color: '#000',
            border: 'none',
            cursor: 'pointer',
            fontSize: '16px',
            borderRadius: '5px',
        },
        buttonHover: {
            backgroundColor: '#00cc7a',
        }
    };

    const handleNext = () => {
        navigate('/assessment-intro-vr'); 
    };

    return (
        <div style={styles.body}>
            <h1 style={styles.pageTitle}>Lesson 4: Applications and Future of Virtual Reality</h1>

            <h2 style={styles.subheading}>Introduction</h2>
            <p style={styles.paragraph}>
                In this lesson, we’ll explore the diverse applications of VR across various industries and discuss its future potential as a transformative technology.
            </p>

            <h2 style={styles.subheading}>Applications of VR</h2>
            <p style={styles.paragraph}>VR is being used in a wide range of fields, including:</p>
            <ul>
                <li style={styles.listItem}><strong>Gaming:</strong> One of the most popular uses of VR, providing immersive experiences that traditional gaming cannot offer.</li>
                <li style={styles.listItem}><strong>Education:</strong> VR allows for simulated learning environments where students can experience subjects like history and science firsthand.</li>
                <li style={styles.listItem}><strong>Healthcare:</strong> VR is used in medical training, therapy, and rehabilitation to simulate surgeries and patient care scenarios.</li>
            </ul>

            <h2 style={styles.subheading}>The Future of VR</h2>
            <p style={styles.paragraph}>
                The future of VR is bright, with advancements in technology continuing to push the boundaries of what's possible. We expect further developments in hardware (like lighter and more comfortable headsets), software (more realistic simulations), and applications (wider adoption across industries).
            </p>

            <button 
                style={styles.button}
                onClick={handleNext}
            >
                Next
            </button>
        </div>
    );
};

export default Lesson4;
