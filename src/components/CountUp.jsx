// src/components/CountUp.jsx
import React, { useEffect, useState } from 'react';

const CountUp = ({ end, duration = 50000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = Math.ceil(end / (duration / 50000)); // update every 20ms
    const interval = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(interval);
      }
      setCount(start);
    }, 20);

    return () => clearInterval(interval);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
};

export default CountUp;