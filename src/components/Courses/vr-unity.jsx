import { useNavigate } from 'react-router-dom';
import './styles.css';

const VRUnityLessons = () => {
  const navigate = useNavigate();

  const handleLessonClick = (lessonNumber) => {
    navigate(`/vr-unity-lesson${lessonNumber}`);
  };

  return (
    <div className="unity-page">
      <div className="unity-content">
        <h1 className="unity-title">
          These are the lectures of <span>VR Content Development with Unity</span>
        </h1>

        <ul className="unity-lesson-list">
          <li className="unity-lesson-item">
            <span>Lesson 1: Introduction to Unity Engine</span>
            <button onClick={() => handleLessonClick(1)}>Start</button>
          </li>
          <li className="unity-lesson-item">
            <span>Lesson 2: Unity Editor & Basic Tools</span>
            <button onClick={() => handleLessonClick(2)}>Start</button>
          </li>
          <li className="unity-lesson-item">
            <span>Lesson 3: Building VR Scenes</span>
            <button onClick={() => handleLessonClick(3)}>Start</button>
          </li>
          <li className="unity-lesson-item">
            <span>Lesson 4: Publishing VR Projects</span>
            <button onClick={() => handleLessonClick(4)}>Start</button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default VRUnityLessons;
