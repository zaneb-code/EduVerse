import { useNavigate } from 'react-router-dom';
import './styles.css';

const ModelingAndAnimationLessons = () => {
  const navigate = useNavigate();

  const handleLessonClick = (lessonNumber) => {
    navigate(`/modeling-animation-lesson${lessonNumber}`);
  };

  return (
    <div className="modeling-page">
      <div className="modeling-content">
        <h1 className="modeling-title">
          These are the lectures of <span>Modeling and Animation</span>
        </h1>

        <ul className="modeling-lesson-list">
          <li className="modeling-lesson-item">
            <span>Lesson 1: Basics of 3D Modeling</span>
            <button onClick={() => handleLessonClick(1)}>Start</button>
          </li>
          <li className="modeling-lesson-item">
            <span>Lesson 2: Understanding Textures and Materials</span>
            <button onClick={() => handleLessonClick(2)}>Start</button>
          </li>
          <li className="modeling-lesson-item">
            <span>Lesson 3: Rigging and Animation Techniques</span>
            <button onClick={() => handleLessonClick(3)}>Start</button>
          </li>
          <li className="modeling-lesson-item">
            <span>Lesson 4: Lighting and Rendering in 3D</span>
            <button onClick={() => handleLessonClick(4)}>Start</button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ModelingAndAnimationLessons;
