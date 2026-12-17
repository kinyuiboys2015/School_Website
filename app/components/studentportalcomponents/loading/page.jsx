'use client';

import { useState, useEffect } from "react";

// Modern Loading Screen Component for Kinyui Boys' Senior School
const ModernLoadingScreen = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [glowIntensity, setGlowIntensity] = useState(0);
  const [progress, setProgress] = useState(0);
  
  const motto = "Soaring to Excellence";
  const schoolName = "KINYUI BOYS' SENIOR SCHOOL";
  const loadingMessages = [
    "Preparing an Exceptional Experience..",
    "Loading Student Dashboard",
    "Securing your Student Portal",
    "Almost ready..."
  ];

  // Animated text effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Pulsing glow effect
  useEffect(() => {
    const glowInterval = setInterval(() => {
      setGlowIntensity((prev) => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(glowInterval);
  }, []);

  // Progress animation
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 80);
    return () => clearInterval(progressInterval);
  }, []);

  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center overflow-hidden">
      
      {/* Clean Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Decorative effects removed */}
        
        {/* Decorative beams removed */}
        <div className="hidden absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-600 to-transparent animate-beam"></div>
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-600 to-transparent animate-beam animation-delay-500"></div>
          <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-indigo-600 to-transparent animate-beam-vertical"></div>
          <div className="absolute right-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-purple-600 to-transparent animate-beam-vertical animation-delay-300"></div>
        </div>

        
        {/* Decorative particles removed */}
        {[].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-500/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.2}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-2xl px-6">
        
        {/* Logo Container - Enhanced */}
        <div className="relative mb-8 md:mb-10">
          {/* Logo Container */}
          <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full bg-white border border-slate-200 shadow-sm">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden relative">
              
              <img 
                src="/SchoolLogo.png" 
                alt="Kinyui Boys Senior School Logo" 
                className="w-20 h-20 md:w-28 md:h-28 object-contain p-2 relative z-10"
              />
            </div>
          </div>
        </div>

        {/* School Name - Kinyui Branding */}
        <div className="text-center mb-5 md:mb-6">
          <h1 className="text-2xl md:text-3xl lg:text-3xl font-black tracking-wider text-gray-800">
            {schoolName.split("'").map((part, i) => (
              <span key={i}>
                {part}
                {i === 0 && "'"}
              </span>
            ))}
          </h1>
          
          <div className="mx-auto mt-3 h-px w-16 bg-slate-200"></div>
          
          <p className="text-gray-600 text-xs md:text-sm mt-3 tracking-wider font-semibold">
            EST. 1965 | CENTRE OF EXCELLENCE
          </p>
        </div>

        {/* Motto - School Motto */}
        <div className="text-center mb-8 md:mb-10">
          <p className="text-md md:text-xl lg:text-2xl font-bold italic tracking-wide text-gray-700">
            "{motto}"
          </p>
        </div>

        {/* Loading Indicators - Professional */}
        <div className="flex flex-col items-center gap-4 w-full max-w-md">
          
          {/* Progress display removed */}
          <div className="hidden w-full">
            <div className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
              </div>
            </div>
            <p className="text-right text-xs text-gray-500 mt-1 font-mono">
              {progress}%
            </p>
          </div>

          {/* Loading Message */}
          <div className="flex items-center gap-2 text-gray-600 text-sm md:text-base font-medium">
            <span>{loadingMessages[textIndex]}</span>
            <span className="flex gap-0.5">
              <span className="animate-bounce-dot" style={{ animationDelay: '0s' }}>.</span>
              <span className="animate-bounce-dot" style={{ animationDelay: '0.2s' }}>.</span>
              <span className="animate-bounce-dot" style={{ animationDelay: '0.4s' }}>.</span>
            </span>
          </div>

          {/* Spinner removed */}
          <div className="hidden relative w-8 h-8 md:w-10 md:h-10 mt-2">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="2"
                className="opacity-50"
              />
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="2"
                strokeLinecap="round"
                className="animate-progress-ring"
                style={{
                  strokeDasharray: 283,
                  strokeDashoffset: `calc(283 - (283 * ${(Date.now() % 3000) / 3000}))`
                }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="50%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#4f46e5" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

      </div>

      {/* Custom Animations */}
      <style jsx global>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        
        @keyframes beam {
          0% { transform: translateX(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        
        @keyframes beam-vertical {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0; }
          25% { transform: translateY(-20px) translateX(10px); opacity: 0.5; }
          50% { transform: translateY(-40px) translateX(-10px); opacity: 0.3; }
          75% { transform: translateY(-20px) translateX(5px); opacity: 0.2; }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes underline {
          0% { width: 0%; opacity: 0; left: 50%; }
          50% { width: 100%; opacity: 1; left: 0%; }
          100% { width: 0%; opacity: 0; left: 50%; }
        }
        
        @keyframes progress-ring {
          0% { stroke-dashoffset: 283; }
          100% { stroke-dashoffset: 0; }
        }
        
        @keyframes bounce-dot {
          0%, 100% { transform: translateY(0); opacity: 0.5; }
          50% { transform: translateY(-4px); opacity: 1; }
        }
        
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.1; }
          100% { transform: scale(1); opacity: 0.3; }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        
        .animate-ping-slow {
          animation: ping-slow 2s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        
        .animation-delay-300 {
          animation-delay: 0.3s;
        }
        
        .animation-delay-500 {
          animation-delay: 0.5s;
        }
        
        .animate-beam {
          animation: beam 3s ease-in-out infinite;
        }
        
        .animate-beam-vertical {
          animation: beam-vertical 3s ease-in-out infinite;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        
        .animate-underline {
          animation: underline 2s ease-in-out infinite;
        }
        
        .animate-progress-ring {
          animation: progress-ring 2s linear infinite;
        }
        
        .animate-bounce-dot {
          animation: bounce-dot 0.6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default ModernLoadingScreen;
