import React from 'react';
import { useNavigate } from 'react-router-dom';
const HumanCenteredDesignLesson2 = () => {
  const styles = {
    body: {
      backgroundColor: '#000',
      color: '#fff',
      fontFamily: 'Arial, sans-serif',
      padding: '40px',
    },
    title: {
      color: '#00ff99',
    },
    subtitle: {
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
      <div className="interaction-content">
        <h1 style={styles.title}>Lesson 2: Human-Centered Design Principles</h1>
        <h2 style={styles.subtitle}>What is Human-Centered Design?</h2>
        <p style={styles.paragraph}>
          Human-Centered Design (HCD) is an approach to design that prioritizes the needs, preferences, and behaviors of the end user throughout the entire design process. The goal is to create products that are not only functional but also intuitive and satisfying to use. By focusing on the user's experience, HCD aims to improve usability and accessibility in a way that resonates with the people who interact with the design.
        </p>

        <h2 style={styles.subtitle}>Why is Human-Centered Design Important?</h2>
        <p style={styles.paragraph}>
          The importance of human-centered design lies in its focus on users' real-world needs. By understanding and addressing these needs early in the design process, companies can create products that are more likely to succeed in the market. In VR, where user experiences can be quite immersive and emotionally engaging, human-centered design ensures that users feel comfortable and confident in their interactions within the virtual space.
        </p>

        <h2 style={styles.subtitle}>The Core Principles of HCD</h2>
        <p style={styles.paragraph}>Human-centered design is built on several core principles:</p>
        <ul style={styles.list}>
          <li style={styles.listItem}><strong>Empathy:</strong> Understanding the needs, desires, and challenges of the user.</li>
          <li style={styles.listItem}><strong>Iteration:</strong> Repeatedly refining the design based on user feedback to improve the product over time.</li>
          <li style={styles.listItem}><strong>Collaboration:</strong> Engaging users and other stakeholders in the design process to gather diverse insights.</li>
          <li style={styles.listItem}><strong>Contextual Design:</strong> Designing with a full understanding of the user’s environment, culture, and situation.</li>
        </ul>

        <h2 style={styles.subtitle}>Implementing HCD in VR</h2>
        <p style={styles.paragraph}>
          In VR, human-centered design requires that designers understand how users interact with both the virtual world and the physical world. This means taking into account factors like movement, ergonomics, and cognitive load. VR designers must also consider the unique challenges VR presents, such as motion sickness and the need for clear, responsive feedback. The goal is to create an experience where the virtual world feels as natural as the real one.
        </p>

        <h2 style={styles.subtitle}>Steps in Human-Centered Design</h2>
        <p style={styles.paragraph}>The process of human-centered design typically includes the following steps:</p>
        <ul style={styles.list}>
          <li style={styles.listItem}><strong>Research:</strong> Understanding the users, their needs, and the context of use.</li>
          <li style={styles.listItem}><strong>Ideation:</strong> Brainstorming and generating ideas for solutions based on research.</li>
          <li style={styles.listItem}><strong>Prototyping:</strong> Creating low-fidelity prototypes to test the design concepts.</li>
          <li style={styles.listItem}><strong>Testing:</strong> Evaluating the prototypes with real users and refining the design based on feedback.</li>
        </ul>

        <h2 style={styles.subtitle}>Conclusion</h2>
        <p style={styles.paragraph}>
          Human-centered design is an essential approach to creating products that resonate with users. In VR, it is crucial to ensure that the design addresses not only functionality but also user comfort and engagement. By applying the principles of HCD, designers can create VR experiences that are both immersive and user-friendly.
        </p>
      </div>
    </div>
  );
};

export default HumanCenteredDesignLesson2;
