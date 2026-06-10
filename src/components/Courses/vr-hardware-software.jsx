import { useNavigate } from 'react-router-dom';
import './styles.css';

const VRHardwareLessons = () => {
  const navigate = useNavigate();

  const handleLessonClick = (lessonNumber) => {
    navigate(`/harware-software-lesson${lessonNumber}`);
  };

  return (
    <div className="hardware-page">
      <div className="hardware-content">
        <h1 className="hardware-title">
          These are the lectures of <span>VR Hardware & System Integration</span>
        </h1>

        <ul className="hardware-lesson-list">
          <li className="hardware-lesson-item">
            <span>Lesson 1: Overview of VR Hardware</span>
            <button onClick={() => handleLessonClick(1)}>Start</button>
          </li>
          <li className="hardware-lesson-item">
            <span>Lesson 2: Motion Tracking and Sensors</span>
            <button onClick={() => handleLessonClick(2)}>Start</button>
          </li>
          <li className="hardware-lesson-item">
            <span>Lesson 3: VR System Architecture</span>
            <button onClick={() => handleLessonClick(3)}>Start</button>
          </li>
          <li className="hardware-lesson-item">
            <span>Lesson 4: Integration of VR Hardware</span>
            <button onClick={() => handleLessonClick(4)}>Start</button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default VRHardwareLessons;
