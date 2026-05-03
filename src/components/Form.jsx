import React, { useState } from 'react';
import { validateInput } from '../utils/validators';

const Form = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    humidity: '',
    temperature: '',
    steps: ''
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setFocused(null);
  };

  const handleFocus = (name) => {
    setFocused(name);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateInput(formData.humidity, formData.temperature, formData.steps);
    
    if (validation.isValid) {
      onSubmit(validation.parsedValues);
    } else {
      const fieldErrors = {};
      validation.errors.forEach(error => {
        if (error.includes('Humidity')) fieldErrors.humidity = error;
        else if (error.includes('Temperature')) fieldErrors.temperature = error;
        else if (error.includes('Step')) fieldErrors.steps = error;
      });
      setErrors(fieldErrors);
      setTouched({ humidity: true, temperature: true, steps: true });
    }
  };

  const handleReset = () => {
    setFormData({ humidity: '', temperature: '', steps: '' });
    setErrors({});
    setTouched({});
    setFocused(null);
  };

  const inputFields = [
    { name: 'humidity', label: 'Humidity', unit: '%', min: 10, max: 30, step: 0.01, placeholder: '21.33', icon: '💧', color: 'blue' },
    { name: 'temperature', label: 'Temperature', unit: '°F', min: 79, max: 99, step: 0.01, placeholder: '90.33', icon: '🌡️', color: 'orange' },
    { name: 'steps', label: 'Step Count', unit: 'steps', min: 0, max: 200, step: 1, placeholder: '123', icon: '👣', color: 'green' }
  ];

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 md:p-8 transition-all duration-300 hover:shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
          Biometric Data
        </h2>
        <div className="flex gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-100"></div>
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce delay-200"></div>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {inputFields.map((field) => (
          <div key={field.name} className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <span className="mr-1">{field.icon}</span>
              {field.label}
              <span className="text-gray-400 font-normal ml-2">({field.min} - {field.max}{field.unit})</span>
            </label>
            <div className="relative">
              <input
                type="number"
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                onBlur={handleBlur}
                onFocus={() => handleFocus(field.name)}
                step={field.step}
                min={field.min}
                max={field.max}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 bg-white/50 ${
                  errors[field.name] && touched[field.name] 
                    ? 'border-red-500 bg-red-50' 
                    : focused === field.name
                    ? `border-${field.color}-500 shadow-lg scale-[1.01]`
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder={field.placeholder}
                disabled={isLoading}
              />
              {formData[field.name] && !errors[field.name] && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </div>
            {errors[field.name] && touched[field.name] && (
              <p className="mt-1 text-sm text-red-600 animate-slide-down">
                ⚠️ {errors[field.name]}
              </p>
            )}
            {!errors[field.name] && touched[field.name] && formData[field.name] && (
              <p className="mt-1 text-xs text-green-600 animate-fade-in">
                ✓ Valid range
              </p>
            )}
          </div>
        ))}

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-xl"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                🚀 Predict Stress Level
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-6 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
            disabled={isLoading}
          >
            ↺ Reset
          </button>
        </div>
      </form>

      {/* Quick tips */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
        <div className="flex items-start gap-3">
          <span className="text-lg">💡</span>
          <div>
            <p className="text-sm font-semibold text-gray-700">Quick Tips</p>
            <p className="text-xs text-gray-600 mt-1">
              Lower humidity and moderate steps correlate with lower stress levels.<br/>
              Keep your data within the recommended ranges for accurate predictions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Form;