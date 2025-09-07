
import Galaxy from "./components/Galaxy";  
import Shuffle from './components/Shuffle';
import './components/Shuffle.css';
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-screen bg-cover bg-center flex items-start justify-center pt-120"
      style={{ backgroundImage: "url('/bg1.png')" }}
    >
      {/* Galaxy overlay */}
      <Galaxy />

      <button
        onClick={() => navigate('/mint')}
        className="
          cursor-target 
          relative z-10      /* 👈 ensure button is above Galaxy */
          px-12 py-6 
          text-4xl font-extrabold 
          text-white 
          rounded-2xl 
          backdrop-blur-md 
          border border-purple-400 
          shadow-[0_0_30px_rgba(168,85,247,0.8)]
          hover:shadow-[0_0_50px_rgba(168,85,247,1)]
          hover:scale-105 
          transition 
          bg-gradient-to-r from-purple-600/80 to-indigo-600/80
        "
      >
        <Shuffle
          text="Mint NFT"
          shuffleDirection="right"
          duration={0.35}
          animationMode="evenodd"
          shuffleTimes={1}
          ease="power3.out"
          stagger={0.03}
          threshold={0.1}
          triggerOnce={true}
          triggerOnHover={true}
          respectReducedMotion={true}
        />
      </button>
     
    </div>
  );
}