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
            <h1 style={styles.pageTitle}>Lesson 1: Basics of 3D Modeling</h1>
            <p style={styles.paragraph}>
                In this lesson, we will cover the fundamental concepts of 3D modeling. This includes understanding the key components that make up 3D objects in a digital space, as well as the tools and techniques commonly used in 3D modeling software.
            </p>

            <h2 style={styles.subheading}>What is 3D Modeling?</h2>
            <p style={styles.paragraph}>
                3D modeling is the process of creating a three-dimensional representation of any object or surface. Models are typically created using 3D software, where the model's geometry, textures, and materials are defined.
            </p>

            <h2 style={styles.subheading}>Types of 3D Models</h2>
            <p style={styles.paragraph}>There are several types of 3D models, including:</p>
            <ul style={styles.list}>
                <li><strong>Polygonal Modeling:</strong> The most common method for creating 3D models, involving the use of polygons to define the shape.</li>
                <li><strong>NURBS Modeling:</strong> Used for creating smooth, curved surfaces.</li>
                <li><strong>Sculpting:</strong> A technique that allows for detailed, organic modeling.</li>
            </ul>

            <h2 style={styles.subheading}>Common Tools and Techniques</h2>
            <p style={styles.paragraph}>In this lesson, we will focus on basic polygonal modeling, including:</p>
            <ul style={styles.list}>
                <li>Extruding and moving vertices</li>
                <li>Creating simple 3D objects (cubes, spheres, etc.)</li>
                <li>Basic transformations (scale, rotate, move)</li>
            </ul>

            <p style={styles.paragraph}>
                By the end of this lesson, you'll have a solid understanding of the basics of 3D modeling, setting the foundation for more advanced techniques.
            </p>
        </div>
    );
};

export default Lesson1;
