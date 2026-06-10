import React from 'react';
import './score.css';

const CongratulationPage = ({ score }) => {
  return (
    <div className="congratulation-container">
      <div className="message-container">
        <h1 className="congratulation-text">Congratulations!</h1>
        <p className="score-text">Your Score: {score}</p>
      </div>
    </div>
  );
};

export default CongratulationPage;
