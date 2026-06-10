import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Signup from './components/Signup/signup';
import Eduverse from './components/Signup/edu-verse';
import Courses from './components/Courses/courses';
import VRUnity from './components/Courses/vr-unity';
import VRUnityLesson1 from './components/Courses/vr-unity-lesson1';
import VRUnityLesson2 from './components/Courses/vr-unity-lesson2';
import VRUnityLesson3 from './components/Courses/vr-unity-lesson3';
import VRUnityLesson4 from './components/Courses/vr-unity-lesson4';
import VRHardwareSoftware from './components/Courses/vr-hardware-software';
import InteractionDesign from './components/Courses/interaction-design';
import IntroVR from './components/Courses/intro-vr';
import ModelingAnimationVR from './components/Courses/modeling-animation-vr';
import AdvancedVRProgramming from './components/Courses/Advanced_VR_Programming_and_Optimization';
import HardwareSoftwareLesson1 from './components/Courses/harware-software-lesson1';
import HardwareSoftwareLesson2 from './components/Courses/harware-software-lesson2';
import HardwareSoftwareLesson3 from './components/Courses/harware-software-lesson3';
import HardwareSoftwareLesson4 from './components/Courses/harware-software-lesson4';
import InteractionDesignLesson1 from './components/Courses/interaction-design-lesson1';
import InteractionDesignLesson2 from './components/Courses/interaction-design-lesson2';
import InteractionDesignLesson3 from './components/Courses/interaction-design-lesson3';
import InteractionDesignLesson4 from './components/Courses/interaction-design-lesson4';
import IntroVRLesson1 from './components/Courses/intro-vr-lesson1';
import IntroVRLesson2 from './components/Courses/intro-vr-lesson2';
import IntroVRLesson3 from './components/Courses/intro-vr-lesson3';
import IntroVRLesson4 from './components/Courses/intro-vr-lesson4';
import ModelingAnimationLesson1 from './components/Courses/modeling-animation-lesson1';
import ModelingAnimationLesson2 from './components/Courses/modeling-animation-lesson2';
import ModelingAnimationLesson3 from './components/Courses/modeling-animation-lesson3';
import ModelingAnimationLesson4 from './components/Courses/modeling-animation-lesson4';

// NEW imports for advanced programming lessons
import AdvancedProgrammingLesson1 from './components/Courses/advanced-programming-lesson1';
import AdvancedProgrammingLesson2 from './components/Courses/advanced-programming-lesson2';
import AdvancedProgrammingLesson3 from './components/Courses/advanced-programming-lesson3';
import AdvancedProgrammingLesson4 from './components/Courses/advanced-programming-lesson4';

// NEW imports for assessments
import VRAssessment from './components/Courses/assessment-advanced-programming-optimization';
import IntroVRAssessment from './components/Courses/assessment-intro-vr';  
import AdvancedProgrammingAssessment from './components/Courses/assessment-vr-unity';  
import ModelingAnimationAssessment from './components/Courses/assessment-modeling-animation'; 
import InteractionDesignAssessment from './components/Courses/assessment-interaction-design'; 
import HardwareSoftwareAssessment from './components/Courses/assessment-hardware-software';  



import ScorePage from './components/Courses/score';


function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
        <Route path="/score" element={<ScorePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/edu-verse" element={<Eduverse />} />
        <Route path="/courses" element={<Courses />} />

         
          <Route path="/vr-unity" element={<VRUnity />} />
          <Route path="/vr-unity-lesson1" element={<VRUnityLesson1 />} />
          <Route path="/vr-unity-lesson2" element={<VRUnityLesson2 />} />
          <Route path="/vr-unity-lesson3" element={<VRUnityLesson3 />} />
          <Route path="/vr-unity-lesson4" element={<VRUnityLesson4 />} />
          <Route path="/vr-hardware-software" element={<VRHardwareSoftware />} />
          <Route path="/interaction-design" element={<InteractionDesign />} />
          <Route path="/interaction-design-lesson1" element={<InteractionDesignLesson1 />} />
          <Route path="/interaction-design-lesson2" element={<InteractionDesignLesson2 />} />
          <Route path="/interaction-design-lesson3" element={<InteractionDesignLesson3 />} />
          <Route path="/interaction-design-lesson4" element={<InteractionDesignLesson4 />} />
          <Route path="/intro-vr" element={<IntroVR />} />
          <Route path="/modeling-animation-vr" element={<ModelingAnimationVR />} />
          <Route path="/advanced-vr-programming-and-optimization" element={<AdvancedVRProgramming />} />
          <Route path="/harware-software-lesson1" element={<HardwareSoftwareLesson1 />} />
          <Route path="/harware-software-lesson2" element={<HardwareSoftwareLesson2 />} />
          <Route path="/harware-software-lesson3" element={<HardwareSoftwareLesson3 />} />
          <Route path="/harware-software-lesson4" element={<HardwareSoftwareLesson4 />} />
          <Route path="/intro-vr-lesson1" element={<IntroVRLesson1 />} />
          <Route path="/intro-vr-lesson2" element={<IntroVRLesson2 />} />
          <Route path="/intro-vr-lesson3" element={<IntroVRLesson3 />} />
          <Route path="/intro-vr-lesson4" element={<IntroVRLesson4 />} />
          <Route path="/modeling-animation-lesson1" element={<ModelingAnimationLesson1 />} />
          <Route path="/modeling-animation-lesson2" element={<ModelingAnimationLesson2 />} />
          <Route path="/modeling-animation-lesson3" element={<ModelingAnimationLesson3 />} />
          <Route path="/modeling-animation-lesson4" element={<ModelingAnimationLesson4 />} />
          
          {/* NEW lesson routes for Advanced Programming */}
          <Route path="/advanced-programming-lesson1" element={<AdvancedProgrammingLesson1 />} />
          <Route path="/advanced-programming-lesson2" element={<AdvancedProgrammingLesson2 />} />
          <Route path="/advanced-programming-lesson3" element={<AdvancedProgrammingLesson3 />} />
          <Route path="/advanced-programming-lesson4" element={<AdvancedProgrammingLesson4 />} />

          {/* NEW assessment routes */}
          <Route path="/assessment-advanced-programming-optimization" element={<VRAssessment />} />
          <Route path="/assessment-intro-vr" element={<IntroVRAssessment />} />
          <Route path="/assessment-vr-unity" element={<AdvancedProgrammingAssessment />} />
          <Route path="/assessment-modeling-animation" element={<ModelingAnimationAssessment />} />
          <Route path="/assessment-interaction-design" element={<InteractionDesignAssessment />} />
          <Route path="/assessment-hardware-software" element={<HardwareSoftwareAssessment />} />

          
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
