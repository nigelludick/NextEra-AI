"use client";

import { useEffect, useState } from "react";

export default function AnimatedDashboardHeader() {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const startAnimation = () => {
      setIsAnimating(true);
      
      // After the full animation cycle (39 seconds), restart
      setTimeout(() => {
        setIsAnimating(false);
        // Small delay before restarting
        setTimeout(startAnimation, 100);
      }, 39000);
    };

    startAnimation();
  }, []);

  return (
    <div className="relative w-full h-32 mb-8 overflow-hidden bg-gradient-to-r from-blue-50 to-orange-50 rounded-lg">
      {/* Road */}
      <div className="absolute bottom-8 w-full h-2 bg-gray-400 opacity-30"></div>
      <div className="absolute bottom-8 w-full h-0.5 bg-yellow-400 opacity-60" 
           style={{
             backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 10px, #FCD34D 10px, #FCD34D 20px)',
           }}>
      </div>

      {/* Bus with Banner Container */}
      <div 
        className={`absolute bottom-10 ${isAnimating ? 'animate-bus-journey' : ''}`}
        style={{ transform: 'translateX(-100%)' }}
      >
        <div className="relative flex items-center">
          {/* Banner attached to back of bus - No flag pole */}
          <div 
            className={`relative mr-2 ${isAnimating ? 'animate-wave-during-stop' : ''}`}
            style={{ transformOrigin: 'right center' }}
          >
            {/* Banner */}
            <div className="w-56 h-12 bg-gradient-to-r from-brand-navy to-brand-orange text-white flex items-center justify-center font-bold rounded-l-lg shadow-lg relative">
              <span className="text-sm">Welcome to NEXTERA AI</span>
              {/* Banner tail */}
              <div className="absolute left-0 top-0 w-0 h-0 border-t-6 border-b-6 border-r-6 border-transparent border-r-orange-600"></div>
            </div>
          </div>

          {/* School Bus - With proper bonnet */}
          <div className="relative">
            {/* Main Bus Body */}
            <div className="w-44 h-24 bg-orange-400 relative shadow-lg rounded-lg">
              
              {/* Bus Front Bonnet - More prominent and realistic */}
              <div className="absolute -right-4 top-1 w-8 h-22 bg-orange-500 shadow-md" style={{ borderRadius: '0 12px 12px 0' }}>
                {/* Front grille */}
                <div className="absolute top-4 left-2 w-4 h-0.5 bg-gray-700"></div>
                <div className="absolute top-5 left-2 w-4 h-0.5 bg-gray-700"></div>
                <div className="absolute top-6 left-2 w-4 h-0.5 bg-gray-700"></div>
                <div className="absolute top-7 left-2 w-4 h-0.5 bg-gray-700"></div>
                
                {/* Bonnet edge line */}
                <div className="absolute top-0 left-0 w-full h-0.5 bg-orange-600"></div>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-600"></div>
              </div>
              
              {/* Windshield */}
              <div className="absolute top-2 right-10 w-7 h-8 bg-cyan-300 border-2 border-gray-800 rounded"></div>
              
              {/* Side Windows - 5 windows exactly like your image */}
              <div className="absolute top-2 left-2 w-6 h-8 bg-cyan-300 border-2 border-gray-800 rounded"></div>
              <div className="absolute top-2 left-9 w-6 h-8 bg-cyan-300 border-2 border-gray-800 rounded"></div>
              <div className="absolute top-2 left-16 w-6 h-8 bg-cyan-300 border-2 border-gray-800 rounded"></div>
              <div className="absolute top-2 left-23 w-6 h-8 bg-cyan-300 border-2 border-gray-800 rounded"></div>
              <div className="absolute top-2 left-30 w-6 h-8 bg-cyan-300 border-2 border-gray-800 rounded"></div>
              
              {/* Door */}
              <div className="absolute top-11 right-8 w-5 h-11 bg-orange-600 border-2 border-gray-800 rounded">
                <div className="absolute top-4 right-1 w-1 h-2 bg-gray-700 rounded"></div>
              </div>
              
              {/* SCHOOL BUS Text */}
              <div className="absolute top-12 left-12 text-base font-bold text-gray-900">SCHOOL BUS</div>
              
              {/* Black stripe */}
              <div className="absolute bottom-3 left-0 w-full h-1 bg-gray-900"></div>
              
              {/* Wheels */}
              <div className="absolute -bottom-4 left-8 w-10 h-10 bg-gray-900 rounded-full">
                <div className="absolute inset-1 bg-gray-700 rounded-full">
                  <div className="absolute inset-1 bg-gray-400 rounded-full">
                    <div className="absolute inset-1 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 right-12 w-10 h-10 bg-gray-900 rounded-full">
                <div className="absolute inset-1 bg-gray-700 rounded-full">
                  <div className="absolute inset-1 bg-gray-400 rounded-full">
                    <div className="absolute inset-1 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
              
              {/* Headlights - on the bonnet */}
              <div className="absolute top-10 -right-3 w-3 h-3 bg-white rounded-full border border-gray-400"></div>
              <div className="absolute top-14 -right-3 w-3 h-3 bg-white rounded-full border border-gray-400"></div>
              
              {/* Tail lights */}
              <div className="absolute top-10 -left-1 w-2 h-2 bg-red-500 rounded-full"></div>
              <div className="absolute top-14 -left-1 w-2 h-2 bg-red-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Clouds */}
      <div className="absolute top-2 left-10 w-8 h-4 bg-white rounded-full opacity-60 animate-float"></div>
      <div className="absolute top-4 right-20 w-6 h-3 bg-white rounded-full opacity-50 animate-float-delayed"></div>

      {/* Subtitle when stopped */}
      {isAnimating && (
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-center animate-subtitle-show">
          <p className="text-sm text-gray-600 font-medium">Your AI-powered career assistant</p>
        </div>
      )}

      <style jsx>{`
        @keyframes bus-journey {
          0% { transform: translateX(-100%); }
          7.7% { transform: translateX(calc(50vw - 100px)); }
          84.6% { transform: translateX(calc(50vw - 100px)); }
          92.3% { transform: translateX(calc(100vw + 50px)); }
          100% { transform: translateX(calc(100vw + 50px)); }
        }
        
        @keyframes wave-during-stop {
          0%, 7.7%, 84.6%, 100% { transform: rotate(0deg); }
          10% { transform: rotate(4deg); }
          15% { transform: rotate(0deg); }
          20% { transform: rotate(-4deg); }
          25% { transform: rotate(0deg); }
          30% { transform: rotate(4deg); }
          35% { transform: rotate(0deg); }
          40% { transform: rotate(-4deg); }
          45% { transform: rotate(0deg); }
          50% { transform: rotate(4deg); }
          55% { transform: rotate(0deg); }
          60% { transform: rotate(-4deg); }
          65% { transform: rotate(0deg); }
          70% { transform: rotate(4deg); }
          75% { transform: rotate(0deg); }
          80% { transform: rotate(-4deg); }
        }
        
        @keyframes subtitle-show {
          0%, 7.7% { opacity: 0; transform: translateX(-50%) translateY(10px); }
          15.4% { opacity: 1; transform: translateX(-50%) translateY(0px); }
          76.9% { opacity: 1; transform: translateX(-50%) translateY(0px); }
          84.6%, 100% { opacity: 0; transform: translateX(-50%) translateY(10px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        
        .animate-bus-journey {
          animation: bus-journey 39s linear infinite;
        }
        
        .animate-wave-during-stop {
          animation: wave-during-stop 39s ease-in-out infinite;
        }
        
        .animate-subtitle-show {
          animation: subtitle-show 39s ease-out infinite;
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 5s ease-in-out infinite 1s;
        }
      `}</style>
    </div>
  );
}