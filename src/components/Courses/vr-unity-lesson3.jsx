import React from 'react';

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
        list: {
            marginLeft: '20px',
            listStyleType: 'disc',
        },
    };

    return (
        <div style={styles.body}>
            <h1 style={styles.pageTitle}>Lesson 3: Building VR Scenes</h1>
            
            <p style={styles.paragraph}>
                Creating a VR scene in Unity involves several steps, such as adding objects, defining interactions, and optimizing the environment for immersive experiences. In this lesson, we’ll walk through the process of setting up a simple VR scene, incorporating objects, and preparing it for user interaction.
            </p>

            <h2 style={styles.subheading}>Adding Objects to Your Scene</h2>
            <p style={styles.paragraph}>The first step in building any scene is adding objects. Unity allows you to create basic 3D shapes like cubes, spheres, and planes, or you can import detailed models from the Asset Store. These objects serve as the foundation of your VR world.</p>
            <ul style={styles.list}>
                <li><strong>3D Models:</strong> You can import models from external tools like Blender or Maya, or download assets from the Unity Asset Store.</li>
                <li><strong>Lighting:</strong> Proper lighting helps create the atmosphere. Unity allows you to use directional, point, and spotlights to illuminate your scene.</li>
                <li><strong>Materials and Textures:</strong> Materials define the visual appearance of objects, while textures give them realistic detail. Both can be easily applied in Unity’s Inspector.</li>
            </ul>

            <h2 style={styles.subheading}>Setting Up the Camera for VR</h2>
            <p style={styles.paragraph}>In VR, the camera is especially important as it represents the user's point of view. Unity provides a default camera, but you need to modify it to work with your VR hardware. The camera must be set to a position that reflects the VR headset’s location.</p>

            <h2 style={styles.subheading}>Adding Interactivity</h2>
            <p style={styles.paragraph}>Interactivity is essential for VR experiences. Users should be able to interact with objects within the scene, whether it’s picking up items, triggering animations, or changing the environment.</p>
            <ul style={styles.list}>
                <li><strong>VR Controllers:</strong> Unity supports VR controllers, which allow users to interact with objects in 3D space.</li>
                <li><strong>Physics:</strong> You can use Unity's physics engine to apply realistic interactions, such as grabbing and throwing objects.</li>
            </ul>

            <h2 style={styles.subheading}>Optimizing the Scene for VR</h2>
            <p style={styles.paragraph}>VR scenes need to be optimized to ensure smooth performance. This includes optimizing the number of objects in the scene, reducing the polycount of models, and ensuring that textures are not too large to avoid performance issues in VR.</p>

            <p style={styles.paragraph}>Building a VR scene in Unity is both creative and technical. By combining objects, interactivity, and optimization, you can create an immersive experience for users.</p>
        </div>
    );
};

export default Lesson3;
