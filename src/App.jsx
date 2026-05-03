import React, { useState } from 'react';
import Header from './components/Header';
import Form from './components/Form';
import Results from './components/Results';
import { predictStressLevel } from './utils/stressPredictor';

const App = () => {
  const [prediction, setPrediction] = useState(null);
  const [inputData, setInputData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePrediction = (parsedValues) => {
    setIsLoading(true);
    
    setTimeout(() => {
      const result = predictStressLevel(
        parsedValues.temperature,
        parsedValues.humidity,
        parsedValues.steps
      );
      
      setPrediction(result);
      setInputData(parsedValues);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
      </div>

      <Header />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          <Form onSubmit={handlePrediction} isLoading={isLoading} />
          <Results prediction={prediction} inputData={inputData} />
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-500 border-t border-gray-200 pt-8">
          <p className="flex items-center justify-center gap-2">
            <span>© 2025</span>
            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
            <span>Stress Level Predictor</span>
            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
            <span>Powered by ML</span>
          </p>
          <p className="mt-2 text-xs">
            For informational purposes only • Consult a healthcare professional for medical advice
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;