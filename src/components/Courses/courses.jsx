import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './course-styles.css';

const Courses = () => {
  const navigate = useNavigate();
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const courses = [
    {
      imgSrc: '/images/pic5.jpeg',
      altText: 'Intro VR',
      title: 'Introduction to Virtual Reality',
      link: '/intro-vr',
    },
    {
      imgSrc: '/images/pic1.jpg',
      altText: 'VR Content Development',
      title: 'VR Content Development with Unity',
      link: '/vr-unity',
    },
    {
      imgSrc: '/images/pic2.jpeg',
      altText: 'Interaction Design',
      title: 'Interaction Design & UX in VR',
      link: '/interaction-design',
    },
    {
      imgSrc: '/images/pic3.jpg',
      altText: 'Hardware Integration',
      title: 'VR Hardware & System Integration',
      link: '/vr-hardware-software',
    },
    {
      imgSrc: '/images/pic4.jpg',
      altText: 'Modeling Animation',
      title: 'Modeling and Animation',
      link: '/modeling-animation-vr',
    },
    {
      imgSrc: '/images/pic6.jpg',
      altText: 'Advanced VR',
      title: 'Advanced VR Programming and Optimization',
      link: '/advanced-vr-programming-and-optimization',
    },
  ];

  const handleStartClick = (course) => {
    setSelectedCourse(course);
    setShowDropdown(true);
  };

  const handleExperience = () => {
    setShowDropdown(false);
    if (selectedCourse) {
      navigate(selectedCourse.link);
    }
  };

  return (
    <div className="page">
      <h1 className="title">Courses</h1>
      <p className="subtitle">Choose the course you want to explore</p>

      <div className="courses-container">
        {courses.map((course, index) => (
          <div key={index} className="course-card">
            <img src={course.imgSrc} alt={course.altText} />
            <h2>{course.title}</h2>
            <button onClick={() => handleStartClick(course)}>Start</button>
          </div>
        ))}
      </div>

      {showDropdown && (
        <div className="dropdown-panel">
          <h2>Do you have past experience?</h2>
          <div className="dropdown-buttons">
            <button onClick={handleExperience}>Yes</button>
            <button onClick={handleExperience}>No</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;
