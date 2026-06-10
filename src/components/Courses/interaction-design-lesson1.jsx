import React from 'react';
import { useNavigate } from 'react-router-dom';

const InteractionDesignLesson1 = () => {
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
        <h1 style={styles.title}>Lesson 1: Introduction to Interaction Design</h1>
        <h2 style={styles.subtitle}>What is Interaction Design?</h2>
        <p style={styles.paragraph}>
          Interaction design (IxD) is the design of interactive digital products, environments, and services. The goal of interaction design is to create products that provide an experience where users can achieve their goals in the most efficient and enjoyable way. This process involves the design of user interfaces, buttons, icons, menus, and other interactive elements.
        </p>

        <h2 style={styles.subtitle}>The Evolution of Interaction Design</h2>
        <p style={styles.paragraph}>
          Interaction design has evolved alongside advances in technology. Early interfaces were simple and based on physical interactions (e.g., keyboards and mice). As technology advanced, interfaces became more complex, incorporating touchscreens, gestures, and voice commands. Today, interaction design also focuses on advanced user experiences like virtual reality (VR) and augmented reality (AR), where the user interacts with 3D environments.
        </p>

        <h2 style={styles.subtitle}>Key Principles of Interaction Design</h2>
        <p style={styles.paragraph}>Interaction design is based on several key principles:</p>
        <ul style={styles.list}>
          <li style={styles.listItem}><strong>Usability:</strong> How easy and intuitive the interface is to use.</li>
          <li style={styles.listItem}><strong>Feedback:</strong> Providing immediate and clear responses to user actions.</li>
          <li style={styles.listItem}><strong>Consistency:</strong> Maintaining uniformity in design to help users recognize patterns and understand functionality quickly.</li>
          <li style={styles.listItem}><strong>Accessibility:</strong> Designing for all users, including those with disabilities.</li>
        </ul>

        <h2 style={styles.subtitle}>Human-Computer Interaction (HCI)</h2>
        <p style={styles.paragraph}>
          HCI is a multidisciplinary field that focuses on the interaction between humans and computers. Interaction design is a major component of HCI. It emphasizes the importance of designing interfaces that are not only functional but also easy to use and aesthetically pleasing. Effective interaction design leads to a better user experience (UX) and is a key factor in the success of digital products.
        </p>

        <h2 style={styles.subtitle}>Interaction Design in VR</h2>
        <p style={styles.paragraph}>
          In virtual reality, interaction design faces unique challenges. Users do not just interact with flat, 2D interfaces; instead, they engage with immersive 3D environments. This requires a shift in design thinking. Interaction designers need to consider not only how users interact with virtual objects but also how they navigate the space and maintain a sense of immersion and presence. Feedback in VR is also critical, as it must be real-time and responsive to the user's actions in the virtual environment.
        </p>

        <h2 style={styles.subtitle}>Conclusion</h2>
        <p style={styles.paragraph}>
          In this lesson, we introduced the basics of interaction design, its evolution, and its application in modern technologies such as virtual reality. As we move forward, we'll explore more advanced techniques and concepts to improve interaction design, particularly in VR environments, where users demand even higher levels of engagement and immersion.
        </p>
      </div>
    </div>
  );
};

export default InteractionDesignLesson1;
