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
            minHeight: '100vh',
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
            listStyleType: 'disc',
        },
        nextButton: {
            marginTop: '40px',
            padding: '12px 24px',
            backgroundColor: '#00ff99',
            color: '#000',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            cursor: 'pointer',
        },
    };

    const handleNext = () => {
        navigate('/assessment-vr-unity');
    };

    return (
        <div style={styles.body}>
            <h1 style={styles.pageTitle}>Lesson 4: Publishing VR Projects</h1>
            
            <p style={styles.paragraph}>
                After creating your VR project in Unity, the next step is to publish it. Publishing your VR application means making it available to others to experience, whether it's for testing or for public distribution. In this lesson, we will go over the steps involved in publishing a VR project, including platform-specific considerations and optimizing for performance.
            </p>

            <h2 style={styles.subheading}>Setting the Build Settings</h2>
            <p style={styles.paragraph}>
                The first step in publishing is to configure the build settings. In Unity, you can select the target platform for your VR application, such as Oculus Rift, HTC Vive, or PlayStation VR. Unity provides options for multiple platforms, and you must ensure your scene is compatible with your chosen VR headset.
            </p>

            <h2 style={styles.subheading}>Platform-Specific Considerations</h2>
            <p style={styles.paragraph}>Different VR platforms have specific requirements, such as:</p>
            <ul style={styles.list}>
                <li><strong>Oculus Rift:</strong> Requires the Oculus SDK, and you need to configure the project for Oculus headsets in Unity’s XR settings.</li>
                <li><strong>HTC Vive:</strong> Requires the SteamVR plugin and configuring input settings for Vive controllers.</li>
                <li><strong>PlayStation VR:</strong> Requires integration with PlayStation's SDK and optimization for the console's hardware.</li>
            </ul>

            <h2 style={styles.subheading}>Optimizing Your Project for Performance</h2>
            <p style={styles.paragraph}>
                Performance optimization is crucial for VR applications to provide a smooth and immersive experience. Common optimization techniques include reducing the polycount of 3D models, baking lighting, and limiting the number of real-time lights and shadows in the scene.
            </p>

            <h2 style={styles.subheading}>Building and Publishing</h2>
            <p style={styles.paragraph}>
                Once you have set up the build settings and optimized your project, it's time to build and publish. Unity will compile the project and generate an executable file that can be deployed on the chosen platform.
            </p>

            <p style={styles.paragraph}>
                By the end of this lesson, you should be ready to publish your VR projects to various platforms and share your VR experiences with the world.
            </p>

            <button style={styles.nextButton} onClick={handleNext}>
                Next
            </button>
        </div>
    );
};

export default Lesson4;
