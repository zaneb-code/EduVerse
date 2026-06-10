import React from 'react';

const Lesson3VRSystemArchitecture = () => {
    const styles = {
        container: {
            backgroundColor: '#000',
            color: '#fff',
            fontFamily: 'Arial, sans-serif',
            padding: '40px',
        },
        heading: {
            color: '#ffcc00',
        },
        subHeading: {
            color: '#ff6699',
        },
        paragraph: {
            fontSize: '18px',
            lineHeight: '1.6',
        },
        list: {
            listStyleType: 'disc',
            marginLeft: '20px',
        },
        strongText: {
            fontWeight: 'bold',
        }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>Lesson 3: VR System Architecture</h1>

            <h2 style={styles.subHeading}>Introduction to VR System Architecture</h2>
            <p style={styles.paragraph}>
                Virtual Reality (VR) system architecture refers to the design and integration of the various hardware and software components that work together to create immersive VR experiences. In this lesson, we will explore how these components interact to deliver high-quality VR simulations.
            </p>

            <h2 style={styles.subHeading}>1. Core Components of a VR System</h2>
            <p style={styles.paragraph}>
                A typical VR system consists of several key components, each playing a vital role in the overall experience:
            </p>

            <ul style={styles.list}>
                <li><span style={styles.strongText}>Input Devices:</span> These include the HMD, controllers, and motion sensors that capture user movements and interactions.</li>
                <li><span style={styles.strongText}>Processing Unit:</span> The computer or console that processes the data from the input devices and generates the virtual environment.</li>
                <li><span style={styles.strongText}>Rendering Pipeline:</span> A system for rendering 3D graphics in real-time to produce the virtual world.</li>
                <li><span style={styles.strongText}>Output Devices:</span> These include the HMD displays and speakers or headphones that deliver visual and audio feedback to the user.</li>
            </ul>

            <h2 style={styles.subHeading}>2. The Rendering Pipeline</h2>
            <p style={styles.paragraph}>
                The rendering pipeline is responsible for generating the graphics seen by the user in the VR environment. It includes several key stages:
            </p>

            <h3 style={styles.subHeading}>1. Scene Creation</h3>
            <p style={styles.paragraph}>
                The first step in rendering is creating the virtual world, which involves defining the 3D models, textures, and lighting used to build the environment.
            </p>

            <h3 style={styles.subHeading}>2. Transformation</h3>
            <p style={styles.paragraph}>
                Transformations are applied to objects in the 3D world to place them correctly in the user’s view based on the tracked head and hand positions.
            </p>

            <h3 style={styles.subHeading}>3. Rendering</h3>
            <p style={styles.paragraph}>
                After transformation, the scene is rendered using graphics techniques like shading, texturing, and lighting to create the final image displayed on the HMD.
            </p>

            <h2 style={styles.subHeading}>3. Latency and Frame Rate Considerations</h2>
            <p style={styles.paragraph}>
                For VR to feel immersive, the system must maintain a low latency and a high frame rate. Latency refers to the delay between a user’s action and the corresponding response in the virtual environment. Frame rates must typically exceed 90 FPS to ensure smooth motion and avoid motion sickness.
            </p>

            <h2 style={styles.subHeading}>Conclusion</h2>
            <p style={styles.paragraph}>
                The architecture of a VR system is complex, involving many interconnected components working together in real-time. By understanding these components and how they interact, developers can optimize VR experiences for performance and immersion.
            </p>
        </div>
    );
};

export default Lesson3VRSystemArchitecture;
