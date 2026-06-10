import React from 'react';
import { useNavigate } from 'react-router-dom';

const Lesson1 = () => {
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
            <h1 style={styles.pageTitle}>Lesson 1: History and Evolution of Virtual Reality</h1>
            <h2 style={styles.subheading}>Introduction</h2>
            <p style={styles.paragraph}>
                Virtual reality (VR) has evolved significantly over the past few decades. It started as a niche technology and has grown into a field with vast potential. In this lesson, we'll explore the history and evolution of VR from its early experiments to modern-day VR systems.
            </p>

            <h2 style={styles.subheading}>Early Beginnings</h2>
            <p style={styles.paragraph}>
                The concept of virtual reality dates back to the 1960s, with inventions like Morton Heilig's Sensorama, which simulated a 3D experience for users. Following this, the first VR systems emerged in the 1980s with devices like the Virtuality Group's headsets.
            </p>

            <h2 style={styles.subheading}>Modern VR</h2>
            <p style={styles.paragraph}>
                In recent years, VR has become more accessible, thanks to advancements in computing power, sensors, and display technology. Companies like Oculus, HTC, and Sony have developed consumer-grade VR systems that are widely used for gaming, education, and other applications.
            </p>
        </div>
    );
};

export default Lesson1;
