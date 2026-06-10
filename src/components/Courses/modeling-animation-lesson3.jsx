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
            <h1 style={styles.pageTitle}>Lesson 3: Rigging and Animation Techniques</h1>
            <p style={styles.paragraph}>
                This lesson introduces the concepts of rigging and animation. Rigging refers to the process of creating a skeleton for 3D models, which allows them to be posed and animated. Animation involves bringing these models to life by creating movements over time.
            </p>

            <h2 style={styles.subheading}>What is Rigging?</h2>
            <p style={styles.paragraph}>
                Rigging is the process of creating a skeleton structure for a 3D model. This skeleton consists of bones and joints that define the movement of the model. A rigged model can be manipulated more easily during animation.
            </p>
            
            <h2 style={styles.subheading}>Animation Techniques</h2>
            <p style={styles.paragraph}>
                Animation involves setting keyframes to define a model’s position at specific points in time. The computer then interpolates the motion between these keyframes to create smooth animation.
            </p>
            <ul style={styles.list}>
                <li><strong>Keyframe Animation:</strong> Setting keyframes at specific points in time to control the movement.</li>
                <li><strong>Skeletal Animation:</strong> Uses rigged skeletons to animate characters and objects.</li>
                <li><strong>Procedural Animation:</strong> Animation generated algorithmically rather than by hand-placing keyframes.</li>
            </ul>

            <h2 style={styles.subheading}>Creating Basic Animations</h2>
            <p style={styles.paragraph}>
                In this lesson, you’ll learn how to rig a simple character and animate it using basic techniques. You’ll also explore some advanced topics like inverse kinematics, which makes animation more realistic.
            </p>

            <p style={styles.paragraph}>
                By the end of this lesson, you will have a basic understanding of rigging and animating 3D models in your projects.
            </p>
        </div>
    );
};

export default Lesson3;
