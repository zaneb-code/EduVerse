import { useNavigate } from 'react-router-dom';
import './styles.css';

const AdvancedVRProgrammingLessons = () => {
  const navigate = useNavigate();

  const handleLessonClick = (lessonNumber) => {
    navigate(`/advanced-programming-lesson${lessonNumber}`);
  };

  return (
    <div className="interaction-page">
      <div className="interaction-content">
        <h1 className="interaction-title">
          These are the lectures of <span>Advanced VR Programming and Optimization</span>
        </h1>

        <ul className="interaction-lesson-list">
          <li className="interaction-lesson-item">
            <span>Lesson 1: Custom Shaders - Writing VR shaders</span>
            <button onClick={() => handleLessonClick(1)}>Start</button>
          </li>
          <li className="interaction-lesson-item">
            <span>Lesson 2: Performance - Profiling & Optimization</span>
            <button onClick={() => handleLessonClick(2)}>Start</button>
          </li>
          <li className="interaction-lesson-item">
            <span>Lesson 3: Networking - Multiplayer VR</span>
            <button onClick={() => handleLessonClick(3)}>Start</button>
          </li>
          <li className="interaction-lesson-item">
            <span>Lesson 4: Advanced Inputs - Gloves, Trackers</span>
            <button onClick={() => handleLessonClick(4)}>Start</button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default AdvancedVRProgrammingLessons;
