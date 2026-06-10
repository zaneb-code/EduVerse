import React from 'react';
import { useNavigate } from 'react-router-dom'
const Lesson3 = () => {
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
    };

    return (
        <div style={styles.body}>
            <h1 style={styles.pageTitle}>Lesson 3: Devices and Technologies in Virtual Reality</h1>
            <h2 style={styles.subheading}>Introduction</h2>
            <p style={styles.paragraph}>
                This lesson will explore the devices and technologies used in virtual reality systems, from the hardware that enables interaction to the software that drives VR experiences.
            </p>

            <h2 style={styles.subheading}>Headsets</h2>
            <p style={styles.paragraph}>
                The most important device in VR is the headset, which provides immersive visual and audio feedback. Modern VR headsets use OLED or LCD displays, offer high refresh rates, and track the user's head movements using sensors like accelerometers and gyroscopes.
            </p>

            <h2 style={styles.subheading}>Motion Controllers</h2>
            <p style={styles.paragraph}>
                Motion controllers allow users to interact with the virtual world by tracking hand movements. These controllers often include buttons, triggers, and haptic feedback to simulate physical interactions.
            </p>

            <h2 style={styles.subheading}>Tracking Systems</h2>
            <p style={styles.paragraph}>
                Tracking is a key technology in VR, allowing the system to understand the position of the user and their devices in space. Tracking can be achieved through various methods, including optical, infrared, and magnetic sensors.
            </p>
        </div>
    );
};

export default Lesson3;
