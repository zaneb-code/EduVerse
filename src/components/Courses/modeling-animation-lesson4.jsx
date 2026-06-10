import React from 'react';
import { useNavigate } from 'react-router-dom';

const Lesson4 = () => {
    const navigate = useNavigate(); 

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
        nextButton: {
            backgroundColor: '#00ff99',
            color: '#000',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px',
            marginTop: '20px',
        },
    };

    const handleNextClick = () => {
        navigate('/assessment-modeling-animation'); 
    };

    return (
        <div style={styles.body}>
            <h1 style={styles.pageTitle}>Lesson 4: Lighting and Rendering in 3D</h1>
            <p style={styles.paragraph}>
                In this lesson, we will focus on the importance of lighting and rendering techniques in 3D modeling. Proper lighting can greatly enhance the visual appeal of your models, while rendering is the process of generating the final image or animation.
            </p>

            <h2 style={styles.subheading}>Lighting in 3D</h2>
            <p style={styles.paragraph}>
                Lighting is crucial in 3D modeling as it helps set the mood and atmosphere of a scene. There are several types of lights commonly used in 3D rendering:
            </p>
            <ul style={styles.list}>
                <li><strong>Point Light:</strong> Emits light in all directions from a single point.</li>
                <li><strong>Directional Light:</strong> Emits parallel rays, often used for simulating sunlight.</li>
                <li><strong>Spotlight:</strong> A cone of light that illuminates a specific area.</li>
            </ul>

            <h2 style={styles.subheading}>Rendering in 3D</h2>
            <p style={styles.paragraph}>
                Rendering is the process of generating an image from your 3D scene. The renderer calculates how light interacts with objects, materials, and textures to produce a final image or animation.
            </p>

            <h2 style={styles.subheading}>Rendering Techniques</h2>
            <ul style={styles.list}>
                <li><strong>Ray Tracing:</strong> A technique that simulates the way light travels and interacts with objects.</li>
                <li><strong>Global Illumination:</strong> A method that simulates indirect lighting.</li>
                <li><strong>Real-time Rendering:</strong> Rendering that happens in real-time, often used in games and interactive environments.</li>
            </ul>

            <p style={styles.paragraph}>
                By the end of this lesson, you’ll understand how to set up lighting and render your 3D scenes to create realistic and visually stunning images and animations.
            </p>

            <button 
                style={styles.nextButton} 
                onClick={handleNextClick}
            >
                Next
            </button>
        </div>
    );
};

export default Lesson4;
