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
            <h1 style={styles.pageTitle}>Lesson 2: Understanding Textures and Materials</h1>
            <p style={styles.paragraph}>
                In this lesson, we’ll explore how textures and materials work in 3D modeling. Textures are images applied to 3D models to give them detailed appearances, while materials define the physical properties of those textures.
            </p>

            <h2 style={styles.subheading}>What are Textures?</h2>
            <p style={styles.paragraph}>
                Textures are 2D images mapped onto the surface of a 3D object. These images provide color, details, and realism to models. Textures are used in a wide variety of ways, including:
            </p>
            <ul style={styles.list}>
                <li><strong>Diffuse Maps:</strong> Provide the base color of an object.</li>
                <li><strong>Normal Maps:</strong> Simulate surface detail and texture without increasing polygon count.</li>
                <li><strong>Specular Maps:</strong> Control how shiny or reflective the surface is.</li>
            </ul>

            <h2 style={styles.subheading}>What are Materials?</h2>
            <p style={styles.paragraph}>
                Materials are used to define the way surfaces react to light. By combining different textures with specific settings, materials help create realistic surfaces. Key material properties include:
            </p>
            <ul style={styles.list}>
                <li><strong>Diffuse:</strong> The color or texture applied to the object.</li>
                <li><strong>Specularity:</strong> The shininess of the object’s surface.</li>
                <li><strong>Transparency:</strong> Determines how transparent or opaque an object is.</li>
            </ul>

            <h2 style={styles.subheading}>Applying Textures and Materials</h2>
            <p style={styles.paragraph}>
                In this lesson, you’ll learn how to apply textures to your models, adjust material properties, and create realistic effects using maps. This is crucial for adding visual appeal to your 3D creations.
            </p>

            <p style={styles.paragraph}>
                By the end of this lesson, you’ll have a good understanding of how to apply and modify textures and materials in your 3D models.
            </p>
        </div>
    );
};

export default Lesson2;
