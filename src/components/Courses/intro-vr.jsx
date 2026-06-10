import { useNavigate } from 'react-router-dom';
import './styles.css';

const IntroToVRLessons = () => {
  const navigate = useNavigate();

  const handleLessonClick = (lessonNumber) => {
    navigate(`/intro-vr-lesson${lessonNumber}`);
  };

  return (
    <div className="lesson-page">
      <div className="content">
        <h1 className="page-title">
          These are the lectures of <span>Introduction to Virtual Reality</span>
        </h1>

        <ul className="lesson-list">
          <li className="lesson-item">
            <span>Lesson 1: History and Evolution of VR</span>
            <button onClick={() => handleLessonClick(1)}>Start</button>
          </li>
          <li className="lesson-item">
            <span>Lesson 2: Core Concepts of Virtual Reality</span>
            <button onClick={() => handleLessonClick(2)}>Start</button>
          </li>
          <li className="lesson-item">
            <span>Lesson 3: Devices and Technologies in VR</span>
            <button onClick={() => handleLessonClick(3)}>Start</button>
          </li>
          <li className="lesson-item">
            <span>Lesson 4: Applications and Future of VR</span>
            <button onClick={() => handleLessonClick(4)}>Start</button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default IntroToVRLessons;
