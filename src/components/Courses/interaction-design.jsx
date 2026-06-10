import { useNavigate } from 'react-router-dom';
import './styles.css';

const InteractionDesignLessons = () => {
  const navigate = useNavigate();

  const handleLessonClick = (lessonNumber) => {
    navigate(`/interaction-design-lesson${lessonNumber}`);
  };

  return (
    <div className="interaction-page">
      <div className="interaction-content">
        <h1 className="interaction-title">
          These are the lectures of <span>Interaction Design & UX in VR</span>
        </h1>

        <ul className="interaction-lesson-list">
          <li className="interaction-lesson-item">
            <span>Lesson 1: Introduction to Interaction Design</span>
            <button onClick={() => handleLessonClick(1)}>Start</button>
          </li>
          <li className="interaction-lesson-item">
            <span>Lesson 2: Human-Centered Design Principles</span>
            <button onClick={() => handleLessonClick(2)}>Start</button>
          </li>
          <li className="interaction-lesson-item">
            <span>Lesson 3: UX Challenges in VR Environments</span>
            <button onClick={() => handleLessonClick(3)}>Start</button>
          </li>
          <li className="interaction-lesson-item">
            <span>Lesson 4: Best Practices for VR Interfaces</span>
            <button onClick={() => handleLessonClick(4)}>Start</button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default InteractionDesignLessons;
