// src/components/CountUp.jsx
import React, { useEffect, useState } from 'react';

const CountUp = ({ end = 0, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const target = Number(end) || 0;
    if (target <= 0) return;

    const stepTime = 25; // 40 updates per second
    const totalSteps = Math.max(1, Math.round(duration / stepTime));
    const increment = Math.max(1, Math.ceil(target / totalSteps));

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
};

export default CountUp;
