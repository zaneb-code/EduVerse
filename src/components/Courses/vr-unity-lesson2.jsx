import React from 'react';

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
        list: {
            marginLeft: '20px',
            listStyleType: 'disc',
        },
    };

    return (
        <div style={styles.body}>
            <h1 style={styles.pageTitle}>Lesson 2: Unity Editor & Basic Tools</h1>
            
            <p style={styles.paragraph}>
                The Unity Editor is the primary tool used to create and modify your game or VR experiences. It provides an integrated environment for designing scenes, adjusting object properties, and coding. In this lesson, we'll explore the key components of the Unity Editor and some essential tools that will help you in your development journey.
            </p>

            <h2 style={styles.subheading}>Unity Editor Interface</h2>
            <p style={styles.paragraph}>The Unity Editor is made up of several panels, each serving a unique function:</p>
            <ul style={styles.list}>
                <li><strong>Scene View:</strong> This is where you visually design your VR scene, moving and positioning objects.</li>
                <li><strong>Game View:</strong> The Game view shows a preview of the final output, how the game or VR experience will look when played.</li>
                <li><strong>Hierarchy:</strong> This panel lists all objects in your scene, including lights, cameras, and 3D models.</li>
                <li><strong>Inspector:</strong> Here, you can view and edit the properties of selected objects, such as their position, rotation, and scale.</li>
                <li><strong>Project Panel:</strong> This panel shows all your assets, such as textures, 3D models, and scripts, allowing you to import, organize, and manage them.</li>
            </ul>

            <h2 style={styles.subheading}>Basic Tools for Scene Creation</h2>
            <p style={styles.paragraph}>Unity comes with a set of powerful tools for scene creation:</p>
            <ul style={styles.list}>
                <li><strong>Transform Tool:</strong> This tool lets you move, rotate, and scale objects in the Scene view.</li>
                <li><strong>Prefab Tool:</strong> Prefabs are reusable GameObjects, allowing you to create an object once and instantiate it multiple times throughout the scene.</li>
                <li><strong>Material and Shader Tool:</strong> Unity provides built-in materials and shaders to customize the appearance of your objects, making them look realistic and immersive.</li>
                <li><strong>Lighting Tools:</strong> Lighting is crucial in VR to set the mood of the environment. Unity provides tools to adjust light sources and their properties.</li>
            </ul>

            <h2 style={styles.subheading}>Setting Up a Simple Scene</h2>
            <p style={styles.paragraph}>Creating a simple VR scene involves adding objects, applying materials, and setting up the camera. You can use the Unity Asset Store to import 3D models or create simple geometric shapes directly within Unity.</p>

            <h2 style={styles.subheading}>Tips for Efficient Workflow</h2>
            <p style={styles.paragraph}>Here are some tips to help you navigate the Unity Editor more efficiently:</p>
            <ul style={styles.list}>
                <li>Use the hotkeys to quickly switch between tools.</li>
                <li>Organize your assets into folders to keep the project tidy.</li>
                <li>Leverage Unity’s snapping tools to precisely position objects in the scene.</li>
            </ul>

            <p style={styles.paragraph}>With these tools, you are ready to begin creating VR scenes in Unity. The more you practice, the more proficient you'll become in using these essential features of the Unity Editor.</p>
        </div>
    );
};

export default Lesson2;
