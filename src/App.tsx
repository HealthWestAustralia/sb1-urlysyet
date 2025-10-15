import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, ChevronRight } from 'lucide-react';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentScene, setCurrentScene] = useState(0);
  const [progress, setProgress] = useState(0);

  const scenes = [
    {
      title: "What is Silver Ion?",
      content: "Silver ion (Ag⁺) is a positively charged silver atom that has lost one electron.",
      visual: "atom",
      duration: 4000
    },
    {
      title: "How It Forms",
      content: "When metallic silver loses an electron through oxidation, it becomes a silver ion with antimicrobial properties.",
      visual: "formation",
      duration: 5000
    },
    {
      title: "Antimicrobial Power",
      content: "Silver ions disrupt bacterial cell walls, interfere with DNA replication, and inhibit cellular respiration.",
      visual: "bacteria",
      duration: 5000
    },
    {
      title: "Common Applications",
      content: "Used in water purification, wound dressings, medical devices, and antibacterial fabrics.",
      visual: "applications",
      duration: 4000
    },
    {
      title: "Safe & Effective",
      content: "Silver ions have been used for centuries due to their powerful yet safe antimicrobial properties.",
      visual: "checkmark",
      duration: 4000
    }
  ];

  useEffect(() => {
    let interval: number;
    if (isPlaying && currentScene < scenes.length) {
      const sceneDuration = scenes[currentScene].duration;
      const updateInterval = 50;
      const progressIncrement = (updateInterval / sceneDuration) * 100;

      interval = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev + progressIncrement;
          if (newProgress >= 100) {
            if (currentScene < scenes.length - 1) {
              setCurrentScene((c) => c + 1);
              return 0;
            } else {
              setIsPlaying(false);
              return 100;
            }
          }
          return newProgress;
        });
      }, updateInterval);
    }

    return () => clearInterval(interval);
  }, [isPlaying, currentScene]);

  const handlePlayPause = () => {
    if (currentScene === scenes.length - 1 && progress >= 100) {
      setCurrentScene(0);
      setProgress(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setCurrentScene(0);
    setProgress(0);
    setIsPlaying(false);
  };

  const handleNext = () => {
    if (currentScene < scenes.length - 1) {
      setCurrentScene(currentScene + 1);
      setProgress(0);
    }
  };

  const renderVisual = (type: string) => {
    switch (type) {
      case "atom":
        return (
          <div className="relative w-48 h-48 mx-auto">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full shadow-lg flex items-center justify-center animate-pulse">
                <span className="text-2xl font-bold text-white">Ag⁺</span>
              </div>
            </div>
            <div className="absolute inset-0 border-4 border-blue-400 rounded-full animate-spin-slow opacity-50"></div>
            <div className="absolute inset-4 border-4 border-blue-300 rounded-full animate-spin-slower opacity-30"></div>
          </div>
        );
      case "formation":
        return (
          <div className="flex items-center justify-center gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full shadow-lg flex items-center justify-center mb-2">
                <span className="text-xl font-bold text-white">Ag</span>
              </div>
              <p className="text-sm text-gray-600">Silver Atom</p>
            </div>
            <div className="flex flex-col items-center">
              <ChevronRight className="w-8 h-8 text-blue-500 animate-pulse" />
              <span className="text-xs text-gray-500 mt-1">- 1e⁻</span>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full shadow-lg flex items-center justify-center mb-2 animate-pulse">
                <span className="text-xl font-bold text-white">Ag⁺</span>
              </div>
              <p className="text-sm text-gray-600">Silver Ion</p>
            </div>
          </div>
        );
      case "bacteria":
        return (
          <div className="relative w-64 h-48 mx-auto">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-32 h-20 bg-green-400 rounded-full opacity-50 animate-pulse"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-14 bg-green-500 rounded-full"></div>
            </div>
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-8 h-8 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full shadow-lg flex items-center justify-center text-xs font-bold text-white"
                style={{
                  top: `${50 + 40 * Math.sin((i * Math.PI * 2) / 8)}%`,
                  left: `${50 + 40 * Math.cos((i * Math.PI * 2) / 8)}%`,
                  transform: 'translate(-50%, -50%)',
                  animation: `ping 2s cubic-bezier(0, 0, 0.2, 1) infinite ${i * 0.2}s`
                }}
              >
                Ag⁺
              </div>
            ))}
          </div>
        );
      case "applications":
        return (
          <div className="grid grid-cols-2 gap-6 max-w-md mx-auto">
            {[
              { icon: "💧", label: "Water Purification" },
              { icon: "🩹", label: "Wound Care" },
              { icon: "🏥", label: "Medical Devices" },
              { icon: "👕", label: "Antibacterial Fabrics" }
            ].map((app, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-4 shadow-lg text-center transform hover:scale-105 transition-transform"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-4xl mb-2">{app.icon}</div>
                <p className="text-sm text-gray-700 font-medium">{app.label}</p>
              </div>
            ))}
          </div>
        );
      case "checkmark":
        return (
          <div className="flex items-center justify-center">
            <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-500 rounded-full shadow-2xl flex items-center justify-center animate-bounce-slow">
              <svg className="w-20 h-20 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Video Container */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Video Content Area */}
          <div className="relative bg-gradient-to-br from-blue-50 to-slate-100 p-12 min-h-[500px] flex flex-col justify-between">
            {/* Scene Content */}
            <div className="flex-1 flex flex-col justify-center">
              <h2 className="text-4xl font-bold text-slate-800 mb-6 text-center animate-fade-in">
                {scenes[currentScene].title}
              </h2>
              <div className="mb-8">
                {renderVisual(scenes[currentScene].visual)}
              </div>
              <p className="text-xl text-slate-700 text-center max-w-2xl mx-auto leading-relaxed">
                {scenes[currentScene].content}
              </p>
            </div>

            {/* Scene Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {scenes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentScene(index);
                    setProgress(0);
                    setIsPlaying(false);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    index === currentScene
                      ? 'w-12 bg-blue-600'
                      : index < currentScene
                      ? 'w-8 bg-blue-400'
                      : 'w-8 bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1 bg-gray-200">
            <div
              className="h-full bg-blue-600 transition-all duration-100"
              style={{ width: `${(currentScene / scenes.length) * 100 + (progress / scenes.length)}%` }}
            />
          </div>

          {/* Controls */}
          <div className="bg-slate-800 p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={handlePlayPause}
                className="w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors shadow-lg"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-white" fill="white" />
                ) : (
                  <Play className="w-6 h-6 text-white ml-1" fill="white" />
                )}
              </button>
              <button
                onClick={handleReset}
                className="w-12 h-12 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center transition-colors"
              >
                <RotateCcw className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={handleNext}
                disabled={currentScene === scenes.length - 1}
                className="w-12 h-12 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="text-white text-sm font-medium">
              Scene {currentScene + 1} / {scenes.length}
            </div>
          </div>
        </div>

        {/* Title Below */}
        <div className="text-center mt-6">
          <h1 className="text-3xl font-bold text-white mb-2">Understanding Silver Ion (Ag⁺)</h1>
          <p className="text-blue-200">An interactive explainer video</p>
        </div>
      </div>
    </div>
  );
}

export default App;
