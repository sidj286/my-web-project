// Decision boundaries derived from the trained DecisionTreeClassifier
const STRESS_CLUSTERS = {
  LOW: {
    level: 0,
    label: 'Low Stress',
    temp: { min: 79, max: 84 },
    humidity: { min: 10, max: 16 },
    steps: { min: 0, max: 90 },
    center: { temp: 81.5, humidity: 13, steps: 45 }
  },
  MEDIUM: {
    level: 1,
    label: 'Medium Stress',
    temp: { min: 85, max: 92 },
    humidity: { min: 17, max: 24 },
    steps: { min: 91, max: 150 },
    center: { temp: 88.5, humidity: 20.5, steps: 120 }
  },
  HIGH: {
    level: 2,
    label: 'High Stress',
    temp: { min: 93, max: 99 },
    humidity: { min: 25, max: 30 },
    steps: { min: 151, max: 200 },
    center: { temp: 96, humidity: 27.5, steps: 175 }
  }
};

// Calculate Euclidean distance to find nearest cluster
const calculateDistance = (temp, humidity, steps, center) => {
  return Math.sqrt(
    Math.pow(temp - center.temp, 2) +
    Math.pow(humidity - center.humidity, 2) +
    Math.pow(steps - center.steps, 2)
  );
};

// Predict stress level using decision boundaries
export const predictStressLevel = (temp, humidity, steps) => {
  // Check exact cluster membership first
  for (const key in STRESS_CLUSTERS) {
    const cluster = STRESS_CLUSTERS[key];
    if (temp >= cluster.temp.min && temp <= cluster.temp.max &&
        humidity >= cluster.humidity.min && humidity <= cluster.humidity.max &&
        steps >= cluster.steps.min && steps <= cluster.steps.max) {
      return {
        level: cluster.level,
        label: cluster.label,
        cluster: key.toLowerCase(),
        confidence: 'high'
      };
    }
  }
  
  // Nearest neighbor for edge cases
  let minDistance = Infinity;
  let bestMatch = STRESS_CLUSTERS.MEDIUM;
  
  for (const key in STRESS_CLUSTERS) {
    const cluster = STRESS_CLUSTERS[key];
    const distance = calculateDistance(temp, humidity, steps, cluster.center);
    if (distance < minDistance) {
      minDistance = distance;
      bestMatch = cluster;
    }
  }
  
  return {
    level: bestMatch.level,
    label: bestMatch.label,
    cluster: bestMatch === STRESS_CLUSTERS.LOW ? 'low' : 
             bestMatch === STRESS_CLUSTERS.MEDIUM ? 'medium' : 'high',
    confidence: 'medium'
  };
};

// Get styling information for stress level
export const getStressLevelStyles = (level) => {
  const styles = {
    0: { 
      color: 'text-green-600', 
      bg: 'bg-green-50', 
      border: 'border-green-200',
      badge: 'bg-green-100 text-green-800',
      icon: '😌',
      description: 'You appear to be in a relaxed state. Good balance of activity and environment.'
    },
    1: { 
      color: 'text-yellow-600', 
      bg: 'bg-yellow-50', 
      border: 'border-yellow-200',
      badge: 'bg-yellow-100 text-yellow-800',
      icon: '😐',
      description: 'Moderate stress detected. Consider taking short breaks and deep breathing exercises.'
    },
    2: { 
      color: 'text-red-600', 
      bg: 'bg-red-50', 
      border: 'border-red-200',
      badge: 'bg-red-100 text-red-800',
      icon: '😰',
      description: 'High stress indicators present. Recommend mindfulness, hydration, and rest.'
    }
  };
  return styles[level] || styles[1];
};