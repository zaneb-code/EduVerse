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
        },
        listItem: {
            marginBottom: '10px',
        },
    };

    return (
        <div style={styles.body}>
            <h1 style={styles.pageTitle}>Lesson 3: Networking - Multiplayer VR</h1>

            <h2 style={styles.subheading}>Introduction to Multiplayer VR</h2>
            <p style={styles.paragraph}>
                Multiplayer VR allows multiple users to interact with each other in a shared virtual environment.
                This adds a social dimension to VR experiences and enhances immersion.
                However, creating a seamless multiplayer VR experience presents several challenges, including latency,
                synchronization, and bandwidth management.
            </p>

            <h2 style={styles.subheading}>Networking Architecture for VR</h2>
            <p style={styles.paragraph}>
                The most common network architectures for multiplayer VR are:
            </p>
            <ul style={styles.list}>
                <li style={styles.listItem}>
                    <strong>Peer-to-Peer (P2P):</strong> In P2P, each player’s device communicates directly with others.
                    While it can be simpler to implement, it may suffer from network issues such as packet loss and latency.
                </li>
                <li style={styles.listItem}>
                    <strong>Client-Server:</strong> In a client-server model, one central server manages all player
                    connections and game state. This model offers better synchronization and scalability but can introduce server latency.
                </li>
            </ul>

            <h2 style={styles.subheading}>Key Considerations for Multiplayer VR</h2>
            <p style={styles.paragraph}>
                When developing a multiplayer VR application, several factors need to be considered:
            </p>
            <ul style={styles.list}>
                <li style={styles.listItem}>
                    <strong>Latency:</strong> Minimizing latency is critical for real-time interaction in VR.
                    Techniques such as client-side prediction and lag compensation are used to smooth out the experience.
                </li>
                <li style={styles.listItem}>
                    <strong>Synchronization:</strong> Keeping all players in sync with the same game state is vital.
                    Using a deterministic model for game logic can help maintain consistency across all clients.
                </li>
                <li style={styles.listItem}>
                    <strong>Bandwidth Optimization:</strong> In VR, large amounts of data are transmitted,
                    especially for real-time visual updates. Techniques like data compression and only sending essential data
                    can help optimize bandwidth usage.
                </li>
            </ul>

            <h2 style={styles.subheading}>Conclusion</h2>
            <p style={styles.paragraph}>
                Building multiplayer VR experiences requires careful planning and implementation of networking protocols.
                By understanding the key challenges and employing best practices for latency, synchronization,
                and bandwidth management, developers can create smooth and engaging multiplayer VR environments.
            </p>
        </div>
    );
};

export default Lesson3;
