import React from 'react';
import { useNavigate } from 'react-router-dom';
const Lesson2 = () => {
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
            <h1 style={styles.pageTitle}>Lesson 2: Core Concepts of Virtual Reality</h1>
            <h2 style={styles.subheading}>Introduction</h2>
            <p style={styles.paragraph}>
                In this lesson, we'll dive into the core concepts that make up virtual reality, including the hardware and software components that create immersive experiences.
            </p>

            <h2 style={styles.subheading}>Hardware Components</h2>
            <p style={styles.paragraph}>
                VR systems typically consist of several key components: a headset, controllers, and sometimes additional accessories like gloves or treadmills. The headset provides visual and audio feedback, while controllers allow the user to interact with the virtual environment.
            </p>

            <h2 style={styles.subheading}>Software Components</h2>
            <p style={styles.paragraph}>
                VR software creates the virtual environment that users experience. This includes 3D modeling, simulation, and interaction systems. VR applications often use game engines like Unity or Unreal Engine to build immersive environments.
            </p>

            <h2 style={styles.subheading}>Immersion and Interaction</h2>
            <p style={styles.paragraph}>
                Immersion refers to the feeling of being "inside" the virtual world, while interaction refers to how users engage with that world. Together, these factors define the quality of a VR experience.
            </p>
        </div>
    );
};

export default Lesson2;
