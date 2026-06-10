import React from 'react';
import { useNavigate } from 'react-router-dom'; 

const Lesson4VRHardwareIntegration = () => {
    const navigate = useNavigate(); 

    const styles = {
        container: {
            backgroundColor: '#000',
            color: '#fff',
            fontFamily: 'Arial, sans-serif',
            padding: '40px',
            minHeight: '100vh', 
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
        },
        heading: {
            color: '#ff6699',
        },
        subHeading: {
            color: '#ffff00',
        },
        paragraph: {
            fontSize: '18px',
            lineHeight: '1.6',
        },
        nextButton: {
            marginTop: '30px',
            padding: '12px 24px',
            fontSize: '18px',
            backgroundColor: '#ff6699',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            alignSelf: 'center',
        }
    };

    const handleNext = () => {
        navigate('/assessment-hardware-software'); // Navigate to the assessment page
    };

    return (
        <div style={styles.container}>
            <div>
                <h1 style={styles.heading}>Lesson 4: Integration of VR Hardware</h1>

                <h2 style={styles.subHeading}>Introduction to Hardware Integration in VR</h2>
                <p style={styles.paragraph}>
                    Integrating hardware components is a crucial step in creating a functional and effective VR system. This lesson focuses on how to combine various hardware devices, such as HMDs, sensors, and controllers, into a seamless VR experience.
                </p>

                <h2 style={styles.subHeading}>1. Setting Up the System</h2>
                <p style={styles.paragraph}>
                    The first step in VR hardware integration is setting up the core components. This includes physically installing the HMD, placing sensors in the correct positions, and ensuring controllers are calibrated and synced with the VR system.
                </p>

                <h2 style={styles.subHeading}>2. Connecting Devices to the System</h2>
                <p style={styles.paragraph}>
                    To integrate hardware devices, it's necessary to connect them to the processing unit (computer or console). This often involves installing drivers and configuring software to ensure that each component communicates effectively with the others.
                </p>

                <h2 style={styles.subHeading}>3. Synchronizing the Sensors</h2>
                <p style={styles.paragraph}>
                    Sensor synchronization is essential for accurate tracking and smooth interaction within the VR environment. It involves calibrating external sensors to align with the HMD and controllers, ensuring that all devices are working in harmony.
                </p>

                <h2 style={styles.subHeading}>4. Troubleshooting and Calibration</h2>
                <p style={styles.paragraph}>
                    During integration, various issues may arise, such as misalignment of sensors, poor tracking performance, or system crashes. This section covers techniques for troubleshooting and calibrating hardware to ensure the VR system works optimally.
                </p>

                <h2 style={styles.subHeading}>Conclusion</h2>
                <p style={styles.paragraph}>
                    Hardware integration in VR is a multi-step process that requires attention to detail and thorough testing. By understanding the complexities of integrating different devices and sensors, developers can create robust and immersive VR experiences that deliver high-quality results for users.
                </p>
            </div>

            <button style={styles.nextButton} onClick={handleNext}>
                Next
            </button>
        </div>
    );
};

export default Lesson4VRHardwareIntegration;
