import React from 'react';

const Lesson1 = () => {
    const styles = {
        body: {
            backgroundColor: '#000',
            color: '#fff',
            fontFamily: 'Arial, sans-serif',
            padding: '40px',
        },
        pageTitle: {
            color: '#00ffff',
        },
        subheading: {
            color: '#ff6600',
        },
        paragraph: {
            fontSize: '18px',
            lineHeight: '1.6',
        },
        list: {
            marginLeft: '20px',
            listStyleType: 'disc',
        },
    };

    return (
        <div style={styles.body}>
            <h1 style={styles.pageTitle}>Lesson 1: Introduction to Unity Engine</h1>
            
            <p style={styles.paragraph}>
                Unity is a leading game engine widely used in the development of both 2D and 3D applications, especially for virtual reality (VR). Its robust tools and asset store make it a preferred choice for VR content development. In this lesson, we will learn the fundamentals of Unity, its features, and how it helps in creating immersive VR experiences.
            </p>

            <h2 style={styles.subheading}>Key Features of Unity Engine</h2>
            <ul style={styles.list}>
                <li><strong>Cross-platform development:</strong> Unity supports a wide range of platforms, from desktops to mobile devices to consoles and VR headsets.</li>
                <li><strong>Real-time rendering:</strong> Unity allows real-time rendering, making it ideal for interactive VR applications where user input changes the environment in real-time.</li>
                <li><strong>Asset store:</strong> Unity has an integrated asset store where you can purchase or download free assets such as 3D models, textures, sounds, and scripts, helping you speed up development.</li>
                <li><strong>Extensibility:</strong> With Unity’s scripting capabilities, you can customize nearly every aspect of the engine to suit your project needs.</li>
            </ul>

            <h2 style={styles.subheading}>Unity Interface</h2>
            <p style={styles.paragraph}>The Unity interface consists of various panels, each serving a specific purpose:</p>
            <ul style={styles.list}>
                <li><strong>Scene View:</strong> The Scene view lets you navigate and modify the environment where you build your game or VR experience.</li>
                <li><strong>Game View:</strong> The Game view shows a live preview of your game or VR scene as it would appear to the user.</li>
                <li><strong>Hierarchy:</strong> The Hierarchy panel lists all the objects in your scene, from cameras to lights to 3D models.</li>
                <li><strong>Inspector:</strong> The Inspector panel allows you to modify the properties of selected objects, such as position, scale, and attached components.</li>
            </ul>

            <h2 style={styles.subheading}>Getting Started with Unity</h2>
            <p style={styles.paragraph}>
                To begin working with Unity, you first need to download and install the Unity Hub, which helps you manage different Unity versions and projects. Once you open Unity, you can create a new project or open an existing one. You'll be able to set the project’s settings, such as target platform (for VR, you would typically choose Android, iOS, or a VR-compatible platform).
            </p>

            <h2 style={styles.subheading}>Setting Up for VR Development</h2>
            <p style={styles.paragraph}>
                When developing for VR in Unity, you need to install additional SDKs like the Oculus SDK or SteamVR SDK, depending on the VR hardware you're targeting. These SDKs provide the necessary tools for interacting with the VR hardware and setting up the scene for virtual reality experiences.
            </p>

            <p style={styles.paragraph}>
                In this lesson, you’ve been introduced to the basic concepts of Unity. As you continue with the course, we will dive deeper into creating specific VR scenes, handling user input, and deploying your VR application for different platforms.
            </p>
        </div>
    );
};

export default Lesson1;
