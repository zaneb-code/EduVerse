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
        list: {
            marginLeft: '20px',
        },
        listItem: {
            marginBottom: '10px',
        },
        button: {
            marginTop: '30px',
            padding: '10px 20px',
            fontSize: '18px',
            backgroundColor: '#00ff99',
            color: '#000',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
        }
    };

    const handleNext = () => {
        navigate('/assessment-advanced-programming-optimization');
    };

    return (
        <div style={styles.body}>
            <h1 style={styles.pageTitle}>Lesson 4: Advanced Inputs - Gloves, Trackers</h1>

            <h2 style={styles.subheading}>Introduction to Advanced Inputs</h2>
            <p style={styles.paragraph}>
                Advanced input devices, such as VR gloves and motion trackers, enable more natural and immersive interactions
                in virtual environments. These devices track hand movements, finger gestures, and body positions to enhance
                the realism and control in VR applications.
            </p>

            <h2 style={styles.subheading}>VR Gloves</h2>
            <p style={styles.paragraph}>
                VR gloves are wearable devices equipped with sensors that track hand movements and finger gestures.
                They provide haptic feedback to simulate the sensation of touch, allowing users to interact with virtual
                objects as they would in the real world. Key features include:
            </p>
            <ul style={styles.list}>
                <li style={styles.listItem}>
                    <strong>Gesture Recognition:</strong> VR gloves can detect specific hand gestures, such as grabbing, pointing, or waving,
                    allowing for intuitive interactions.
                </li>
                <li style={styles.listItem}>
                    <strong>Haptic Feedback:</strong> Haptic technology provides tactile feedback, making it possible for users to "feel"
                    virtual objects or forces in the virtual world.
                </li>
            </ul>

            <h2 style={styles.subheading}>Motion Trackers</h2>
            <p style={styles.paragraph}>
                Motion trackers are devices that capture the position and orientation of the user’s body, head, or limbs.
                These trackers are essential for translating real-world movements into virtual actions.
                Some commonly used motion trackers include:
            </p>
            <ul style={styles.list}>
                <li style={styles.listItem}>
                    <strong>Inertial Trackers:</strong> These use accelerometers and gyroscopes to detect movement and orientation.
                </li>
                <li style={styles.listItem}>
                    <strong>Optical Trackers:</strong> These use cameras and infrared sensors to track markers placed on the user’s body or equipment.
                </li>
            </ul>

            <h2 style={styles.subheading}>Conclusion</h2>
            <p style={styles.paragraph}>
                Advanced input devices like gloves and motion trackers significantly enhance the VR experience by providing
                more realistic and interactive controls. Incorporating these devices into your VR applications can increase
                immersion and enable new forms of interaction that were not previously possible.
            </p>

           
            <button style={styles.button} onClick={handleNext}>
                Next
            </button>
        </div>
    );
};

export default Lesson4;
