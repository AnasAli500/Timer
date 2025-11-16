import React, { useState, useEffect } from 'react'

function Time() {
  const [isRunning, setIsRunning] = useState(false)
  const [time, setTime] = useState(0) // Time in seconds

  useEffect(() => {
    let interval = null

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1)
      }, 1000)
    }

    return () => {
      if (interval) {
        clearInterval(interval)
      }
    }
  }, [isRunning])

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  const handleStart = () => {
    if (!isRunning) {
      setIsRunning(true)
    }
  }

  const handleStop = () => {
    if (isRunning) {
      setIsRunning(false)
    }
  }

  const handleReset = () => {
    setIsRunning(false)
    setTime(0)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-3 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-60 h-60 bg-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-60 h-60 bg-amber-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-4 md:p-6 w-full max-w-xl border border-orange-200/50">
        {/* Title with Glow Effect */}
        <div className="text-center mb-4">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-2 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent animate-pulse">
            ⏱️ Timer
          </h1>
          <div className="h-0.5 w-24 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 mx-auto rounded-full"></div>
        </div>

        {/* Display Area with Glow */}
        <div className={`relative bg-gradient-to-br ${isRunning ? 'from-orange-500 via-amber-500 to-yellow-500' : 'from-orange-300 via-amber-300 to-yellow-300'} rounded-2xl p-6 md:p-8 mb-5 shadow-2xl transform transition-all duration-500 ${isRunning ? 'scale-105 shadow-orange-500/50' : 'scale-100'}`}>
          {/* Glowing Ring Effect */}
          <div className={`absolute inset-0 rounded-2xl ${isRunning ? 'bg-gradient-to-r from-orange-400/40 via-amber-400/40 to-yellow-400/40 animate-pulse' : ''}`}></div>
          
          <div className="relative text-center z-10">
            <p className={`text-white/95 text-xs md:text-sm mb-2 font-semibold uppercase tracking-widest ${isRunning ? 'animate-pulse' : ''}`}>
              {isRunning ? '▶ Running...' : '⏸ Stopped'}
            </p>
            <div className={`text-4xl md:text-6xl font-black text-white font-mono drop-shadow-2xl ${isRunning ? 'animate-pulse' : ''}`}>
              {formatTime(time)}
            </div>
            {/* Decorative dots */}
            <div className="flex justify-center gap-1.5 mt-3">
              <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-orange-200 animate-bounce' : 'bg-white/70'} animation-delay-0`}></div>
              <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-amber-200 animate-bounce' : 'bg-white/70'} animation-delay-200`}></div>
              <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-yellow-200 animate-bounce' : 'bg-white/70'} animation-delay-400`}></div>
            </div>
          </div>
        </div>

        {/* Buttons with Enhanced Design */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={handleStart}
            className={`group relative px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 transform overflow-hidden ${
              isRunning
                ? 'bg-gray-300/50 text-gray-500 cursor-not-allowed opacity-50'
                : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-xl hover:shadow-green-500/50 hover:scale-105 active:scale-95 cursor-pointer'
            }`}
          >
            {!isRunning && (
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            )}
            <span className="relative z-10 flex items-center justify-center gap-1.5">
              ▶ Start
            </span>
          </button>

          <button
            onClick={handleStop}
            className={`group relative px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 transform overflow-hidden ${
              !isRunning
                ? 'bg-gray-300/50 text-gray-500 cursor-not-allowed opacity-50'
                : 'bg-gradient-to-r from-red-500 to-orange-600 text-white shadow-xl hover:shadow-red-500/50 hover:scale-105 active:scale-95 cursor-pointer'
            }`}
          >
            {isRunning && (
              <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            )}
            <span className="relative z-10 flex items-center justify-center gap-1.5">
              ⏸ Stop
            </span>
          </button>

          <button
            onClick={handleReset}
            className="group relative px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 transform overflow-hidden bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-xl hover:shadow-amber-500/50 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10 flex items-center justify-center gap-1.5">
              🔄 Reset
            </span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animation-delay-0 {
          animation-delay: 0s;
        }
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
      `}</style>
    </div>
  )
}

export default Time
