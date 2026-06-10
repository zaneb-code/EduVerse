import React from 'react';

const Lesson1VR = () => {
    const styles = {
        container: {
            backgroundColor: '#000',
            color: '#fff',
            fontFamily: 'Arial, sans-serif',
            padding: '40px',
        },
        heading: {
            color: '#00ffff',
        },
        subHeading: {
            color: '#ff6600',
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
            <h1 style={styles.heading}>Lesson 1: Overview of VR Hardware</h1>

            <h2 style={styles.subHeading}>Introduction to Virtual Reality Hardware</h2>
            <p style={styles.paragraph}>
                Virtual Reality (VR) hardware refers to the devices and technologies that enable users to experience immersive, computer-generated environments. VR systems typically involve a combination of hardware components that work together to deliver a fully interactive experience. Some of the core hardware components include:
            </p>

            <h2 style={styles.subHeading}>1. Head-Mounted Displays (HMDs)</h2>
            <p style={styles.paragraph}>
                Head-Mounted Displays (HMDs) are the most prominent device used in VR. These displays cover the eyes and often contain multiple sensors to track head movement, allowing the user to look around in a 360-degree space. Popular examples include the Oculus Rift, HTC Vive, and PlayStation VR. The HMDs are typically equipped with high-definition displays that offer a wide field of view, ensuring an immersive experience.
            </p>

            <h2 style={styles.subHeading}>2. Sensors and Motion Trackers</h2>
            <p style={styles.paragraph}>
                Sensors play a crucial role in tracking the user’s movement. VR systems use a variety of tracking methods, including:
            </p>
            <ul style={styles.list}>
                <li>Optical tracking</li>
                <li>Infrared sensors</li>
                <li>Inertial measurement units (IMUs)</li>
                <li>Magnetic tracking</li>
            </ul>
            <p style={styles.paragraph}>
                These sensors help determine the position and orientation of the user’s head, hands, and other objects within the VR environment. Accurate tracking is essential for creating realistic interactions within VR spaces.
            </p>

            <h2 style={styles.subHeading}>3. Controllers</h2>
            <p style={styles.paragraph}>
                Controllers allow users to interact with virtual environments. These devices typically feature buttons, triggers, and motion-sensing capabilities, enabling actions like grabbing objects or navigating through menus. Popular VR controllers include the Oculus Touch controllers and the HTC Vive controllers, which offer precision and responsiveness for a seamless experience.
            </p>

            <h2 style={styles.subHeading}>4. Audio Systems</h2>
            <p style={styles.paragraph}>
                Audio is a key component of VR immersion. VR systems typically include built-in headphones or integrate with external audio equipment to provide 3D spatial sound. The audio plays an important role in providing directional cues and enhancing the sense of presence within the virtual world.
            </p>

            <h2 style={styles.subHeading}>Conclusion</h2>
            <p style={styles.paragraph}>
                In this lesson, we've covered the essential components that make up VR hardware. Each of these elements works in harmony to provide an immersive experience, which is crucial for applications such as gaming, training, education, and therapy. Understanding how these components work together is key to developing and using VR systems effectively.
            </p>
        </div>
    );
};

export default Lesson1VR;
