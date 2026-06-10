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
        },
        listItem: {
            marginBottom: '10px',
        },
    };

    return (
        <div style={styles.body}>
            <h1 style={styles.pageTitle}>Lesson 1: Custom Shaders - Writing VR Shaders</h1>

            <h2 style={styles.subheading}>Introduction to Custom Shaders</h2>
            <p style={styles.paragraph}>
                Shaders are small programs that run on the GPU to control various aspects of 3D rendering. In VR development, shaders are crucial for creating realistic environments and achieving high performance. Custom shaders give developers the flexibility to control the appearance of surfaces, lighting, and effects in their VR applications.
            </p>

            <h2 style={styles.subheading}>Types of Shaders</h2>
            <p style={styles.paragraph}>There are several types of shaders that are commonly used in VR development:</p>
            <ul style={styles.list}>
                <li style={styles.listItem}><strong>Vertex Shaders:</strong> These shaders handle the transformation of 3D vertices into 2D coordinates for display. They are critical for manipulating geometry and applying transformations to models.</li>
                <li style={styles.listItem}><strong>Fragment Shaders:</strong> Fragment shaders are responsible for calculating the color and intensity of each pixel. They determine the surface color, texture, and lighting at each point on the object.</li>
                <li style={styles.listItem}><strong>Compute Shaders:</strong> These shaders are used for more general-purpose GPU computing. They can be used for physics simulations, procedural generation, and other complex tasks that go beyond rendering.</li>
            </ul>

            <h2 style={styles.subheading}>Writing Custom Shaders</h2>
            <p style={styles.paragraph}>Writing custom shaders for VR requires a good understanding of the underlying graphics pipeline and the GLSL (OpenGL Shading Language) or HLSL (High-Level Shading Language) syntax. The key steps in writing shaders include:</p>
            <ul style={styles.list}>
                <li style={styles.listItem}><strong>Defining Inputs and Outputs:</strong> You need to specify the input data for your shaders, such as vertex positions, normals, and texture coordinates. Additionally, you need to define the outputs, such as pixel colors or transformed coordinates.</li>
                <li style={styles.listItem}><strong>Manipulating Geometry:</strong> For vertex shaders, you can manipulate the vertices of models by applying transformations, scaling, or rotating objects in the 3D space.</li>
                <li style={styles.listItem}><strong>Applying Lighting:</strong> In fragment shaders, you can simulate different types of lighting, such as ambient, diffuse, and specular lighting, to create realistic effects.</li>
                <li style={styles.listItem}><strong>Optimizing Performance:</strong> Custom shaders must be optimized for performance to run efficiently on VR hardware. Minimizing complex calculations and using efficient algorithms is crucial to maintain a smooth frame rate.</li>
            </ul>

            <h2 style={styles.subheading}>Conclusion</h2>
            <p style={styles.paragraph}>
                Custom shaders are essential for creating high-quality, visually appealing VR experiences. With the right knowledge of shading languages and performance optimization techniques, developers can enhance the realism and interactivity of VR applications.
            </p>
        </div>
    );
};

export default Lesson1;
