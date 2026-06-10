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
        },
        listItem: {
            marginBottom: '10px',
        },
    };

    return (
        <div style={styles.body}>
            <h1 style={styles.pageTitle}>Lesson 2: Performance - Profiling & Optimization</h1>

            <h2 style={styles.subheading}>Introduction to Performance in VR</h2>
            <p style={styles.paragraph}>
                In VR, performance is critical for creating smooth, immersive experiences. High performance ensures that users experience minimal latency and maintain a high frame rate, which is essential to prevent VR sickness and discomfort.
            </p>

            <h2 style={styles.subheading}>Profiling VR Applications</h2>
            <p style={styles.paragraph}>
                Profiling is the process of measuring and analyzing the performance of your VR application. It helps identify bottlenecks and areas where optimization is needed. Common profiling tools for VR development include:
            </p>
            <ul style={styles.list}>
                <li style={styles.listItem}>
                    <strong>GPU Profiler:</strong> Measures the time spent on the GPU rendering frames, which helps identify whether the GPU is the bottleneck.
                </li>
                <li style={styles.listItem}>
                    <strong>CPU Profiler:</strong> Helps detect CPU-bound operations, such as physics simulations or AI calculations, that may slow down performance.
                </li>
                <li style={styles.listItem}>
                    <strong>Frame Rate Monitor:</strong> Provides real-time data about the application's frame rate, enabling developers to ensure it stays above the VR minimum threshold (typically 90 fps).
                </li>
            </ul>

            <h2 style={styles.subheading}>Optimization Techniques</h2>
            <p style={styles.paragraph}>
                Once profiling identifies the performance bottlenecks, the next step is optimization. Here are some techniques to improve VR performance:
            </p>
            <ul style={styles.list}>
                <li style={styles.listItem}>
                    <strong>Level of Detail (LOD):</strong> Reduce the complexity of distant objects using simplified models or textures to improve rendering performance.
                </li>
                <li style={styles.listItem}>
                    <strong>Instancing:</strong> Use instancing to render multiple copies of an object with minimal overhead, especially for scenes with many identical objects.
                </li>
                <li style={styles.listItem}>
                    <strong>Efficient Lighting:</strong> Use light baking and avoid real-time dynamic lighting when possible to reduce GPU load.
                </li>
                <li style={styles.listItem}>
                    <strong>Asynchronous Loading:</strong> Load assets in the background to avoid blocking the main thread and causing frame drops.
                </li>
            </ul>

            <h2 style={styles.subheading}>Conclusion</h2>
            <p style={styles.paragraph}>
                Profiling and optimization are essential for ensuring that VR applications run smoothly and provide users with an immersive experience. By identifying performance bottlenecks and applying optimization techniques, developers can maintain high frame rates and avoid VR sickness.
            </p>
        </div>
    );
};

export default Lesson2;
