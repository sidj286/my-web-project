export const validateInput = (humidity, temperature, steps) => {
  const errors = [];
  
  const hum = parseFloat(humidity);
  const temp = parseFloat(temperature);
  const stepCount = parseInt(steps, 10);
  
  if (isNaN(hum)) {
    errors.push('Humidity must be a valid number');
  } else if (hum < 10 || hum > 30) {
    errors.push('Humidity must be between 10% and 30%');
  }
  
  if (isNaN(temp)) {
    errors.push('Temperature must be a valid number');
  } else if (temp < 79 || temp > 99) {
    errors.push('Temperature must be between 79°F and 99°F');
  }
  
  if (isNaN(stepCount)) {
    errors.push('Step count must be a valid number');
  } else if (stepCount < 0 || stepCount > 200) {
    errors.push('Step count must be between 0 and 200');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    parsedValues: {
      humidity: hum,
      temperature: temp,
      steps: stepCount
    }
  };
};

export const normalizeValue = (value, min, max) => {
  return ((value - min) / (max - min)) * 100;
};