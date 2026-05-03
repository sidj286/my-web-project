import React, { useState, useEffect } from 'react';
import { getStressLevelStyles } from '../utils/stressPredictor';

const Results = ({ prediction, inputData }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (prediction) {
      setIsVisible(false);
      setTimeout(() => setIsVisible(true), 50);
    }
  }, [prediction]);

  if (!prediction && !inputData) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 h-full flex flex-col items-center justify-center min-h-[500px] transition-all duration-500">
        <div className="text-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
            <div className="relative text-8xl animate-bounce">🤔</div>
          </div>
          <p className="text-gray-600 text-xl font-medium mt-4">Ready for Analysis</p>
          <p className="text-gray-400 text-center mt-3 max-w-sm">
            Enter your biometric data above and click "Predict" to see your stress level assessment
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse delay-150"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse delay-300"></div>
          </div>
        </div>
      </div>
    );
  }

  const styles = getStressLevelStyles(prediction.level);
  
  return (
    <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <div className={`${styles.bg} p-6 border-b ${styles.border}`}>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span>📊</span>
            Analysis Results
          </h2>
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
          </div>
        </div>
      </div>
      
      <div className="p-6 space-y-6">
        {/* Main Result Card with Animation */}
        <div className={`${styles.bg} rounded-xl p-6 text-center border-2 ${styles.border} transform transition-all duration-300 hover:scale-[1.02]`}>
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 animate-shimmer"></div>
            <div className="text-7xl mb-3 animate-float">{styles.icon}</div>
          </div>
          <div className={`text-3xl font-bold ${styles.color} mb-2`}>
            {prediction.label}
          </div>
          <div className="text-gray-600 text-lg">
            Stress Level {prediction.level}
          </div>
          {prediction.confidence === 'medium' && (
            <div className="mt-2 inline-flex items-center gap-1 text-xs bg-white/50 px-3 py-1 rounded-full">
              <span className="text-yellow-600">⚠️</span>
              <span className="text-gray-600">Edge case • Nearest match</span>
            </div>
          )}
        </div>

        {/* Input Summary with Progress Bars */}
        <div className="border-t border-gray-100 pt-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <span>📋</span>
            Input Summary
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-gray-600 text-sm">💧 Humidity</span>
                <span className="font-medium text-gray-800">{inputData.humidity}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${(inputData.humidity / 30) * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-gray-600 text-sm">🌡️ Temperature</span>
                <span className="font-medium text-gray-800">{inputData.temperature}°F</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-orange-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${((inputData.temperature - 79) / 20) * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-gray-600 text-sm">👣 Step Count</span>
                <span className="font-medium text-gray-800">{inputData.steps}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${(inputData.steps / 200) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommendation with Icon */}
        <div className={`${styles.bg} rounded-xl p-4 transition-all duration-300 hover:shadow-md`}>
          <div className="flex items-start gap-3">
            <div className="text-2xl animate-pulse">💡</div>
            <div className="flex-1">
              <div className="font-semibold text-gray-800 mb-1">Personalized Recommendation</div>
              <p className="text-gray-600 text-sm leading-relaxed">{styles.description}</p>
            </div>
          </div>
        </div>

        {/* Model Info with Stats */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">100%</div>
              <div className="text-xs text-gray-600 mt-1">Accuracy</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">2001</div>
              <div className="text-xs text-gray-600 mt-1">Samples</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">3</div>
              <div className="text-xs text-gray-600 mt-1">Stress Levels</div>
            </div>
          </div>
          <div className="mt-3 text-center text-xs text-gray-500">
            🤖 Powered by Decision Tree Classifier
          </div>
        </div>

        {/* Share/Save Buttons */}
        <div className="flex gap-3">
          <button 
            onClick={() => {
              const text = `My stress level is ${prediction.level} (${prediction.label}) based on ${inputData.humidity}% humidity, ${inputData.temperature}°F temperature, and ${inputData.steps} steps.`;
              navigator.clipboard.writeText(text);
              alert('Results copied to clipboard!');
            }}
            className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-all"
          >
            📋 Copy Results
          </button>
          <button 
            onClick={() => window.print()}
            className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-all"
          >
            🖨️ Print Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;