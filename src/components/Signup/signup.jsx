import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles.css';

const Signup = () => {
  const [role, setRole] = useState('');
  const [formData, setFormData] = useState({
    userid: '',
    fullname: '',
    email: '',
    password: '',
  });

  const navigate = useNavigate();

  const showForm = (selectedRole) => {
    setRole(selectedRole);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = { ...formData };

    if (role === 'Student') {
      const courseid = prompt('Enter Course ID for the student:');
      data.courseid = courseid;
    }

    const endpoint = role === 'Teacher' ? '/signup/teacher' : '/signup/student';

    const response = await fetch(`http://localhost:3000${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    alert(result.message);
    
    navigate('/courses');

    setFormData({
      userid: '',
      fullname: '',
      email: '',
      password: '',
    });
    setRole('');
  };

  return (
    <div className="background-wrapper">
      <div className="signup-container fade-in">
        <h1 className="eduverse-text">EDUVERSE</h1>
        <p className="signup-text">What do you want to sign up as?</p>
        
        <div className="button-container">
          <button className="signup-button" onClick={() => showForm('Teacher')}>
            Teacher
          </button>
          <button className="signup-button" onClick={() => showForm('Student')}>
            Student
          </button>
        </div>

        {role && (
          <div className="form-container" id="signup-form">
            <h2 id="form-title">Sign Up as {role}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="userid"
                placeholder="User ID"
                value={formData.userid}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="fullname"
                placeholder="Full Name"
                value={formData.fullname}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button type="submit">SUBMIT</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Signup;
