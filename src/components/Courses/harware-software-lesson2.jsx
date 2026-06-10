import React from 'react';

const Lesson2VR = () => {
    const styles = {
        container: {
            backgroundColor: '#000',
            color: '#fff',
            fontFamily: 'Arial, sans-serif',
            padding: '40px',
        },
        heading: {
            color: '#00ff99',
        },
        subHeading: {
            color: '#ffcc00',
        },
        paragraph: {
            fontSize: '18px',
            lineHeight: '1.6',
        },
        list: {
            listStyleType: 'disc',
            marginLeft: '20px',
        }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>Lesson 2: Motion Tracking and Sensors</h1>

            <h2 style={styles.subHeading}>Introduction to Motion Tracking in VR</h2>
            <p style={styles.paragraph}>
                Motion tracking is a critical aspect of Virtual Reality (VR) systems, allowing users to interact naturally with virtual environments. In this lesson, we’ll explore the various types of motion tracking technologies and sensors used in VR, and how they work together to create an immersive experience.
            </p>

            <h2 style={styles.subHeading}>1. Types of Motion Tracking</h2>
            <p style={styles.paragraph}>
                Motion tracking systems detect and track the movement of the user or objects within the VR environment. These tracking systems can be categorized into the following types:
            </p>
            
            <h3 style={styles.subHeading}>Positional Tracking</h3>
            <p style={styles.paragraph}>
                Positional tracking tracks the physical position of the user’s head, hands, or other body parts within a specific space. It helps provide a sense of depth and distance within the VR world. It can be achieved using a variety of technologies, including:
            </p>
            <ul style={styles.list}>
                <li>Infrared sensors</li>
                <li>Optical cameras</li>
                <li>Magnetic sensors</li>
            </ul>

            <h3 style={styles.subHeading}>Rotational Tracking</h3>
            <p style={styles.paragraph}>
                Rotational tracking detects changes in orientation or the rotational movement of the user's head or body. This is often accomplished using gyroscopes or accelerometers. These sensors track angular movements, such as tilting the head or rotating the body.
            </p>

            <h2 style={styles.subHeading}>2. Key Sensors Used in VR</h2>
            <p style={styles.paragraph}>
                Several types of sensors are employed to gather data on user movement, providing precise feedback to the VR system. Common sensors used for motion tracking include:
            </p>
            
            <h3 style={styles.subHeading}>Inertial Measurement Units (IMUs)</h3>
            <p style={styles.paragraph}>
                IMUs consist of accelerometers, gyroscopes, and magnetometers, which work together to track both linear and rotational motion. They provide fast and accurate data on the orientation and position of the tracked object or user.
            </p>

            <h3 style={styles.subHeading}>Optical Sensors</h3>
            <p style={styles.paragraph}>
                Optical sensors are used in systems such as the HTC Vive’s external base stations. These sensors use infrared light to detect the position of sensors on the HMD or controllers, allowing for precise tracking.
            </p>

            <h3 style={styles.subHeading}>Magnetic Sensors</h3>
            <p style={styles.paragraph}>
                Magnetic tracking uses a magnetic field to track the movement of objects. This system is less affected by environmental conditions, making it useful in large-scale tracking applications.
            </p>

            <h2 style={styles.subHeading}>3. Advanced Tracking Systems</h2>
            <p style={styles.paragraph}>
                In more advanced VR systems, additional sensors and tracking technologies are used to enhance the experience:
            </p>
            <ul style={styles.list}>
                <li>Hand-tracking gloves that detect the movements of individual fingers</li>
                <li>Full-body tracking suits for full-body immersion</li>
                <li>Eye-tracking systems that detect eye movements for enhanced interaction</li>
            </ul>

            <h2 style={styles.subHeading}>Conclusion</h2>
            <p style={styles.paragraph}>
                Motion tracking is an essential part of creating realistic VR environments. The integration of sensors like IMUs, optical sensors, and magnetic tracking systems helps create a sense of presence and immersion, enhancing user interaction with the virtual world. Understanding the principles of motion tracking is key to designing and optimizing VR systems.
            </p>
        </div>
    );
};

export default Lesson2VR;
