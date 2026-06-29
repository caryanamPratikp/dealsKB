import { useState, useEffect } from 'react';
import { formatTimeLeft } from '../utils/formatDate';

export const useCountdown = (endTimeString) => {
  const [timeLeft, setTimeLeft] = useState(() => formatTimeLeft(endTimeString));
  const [isEnded, setIsEnded] = useState(false);

  useEffect(() => {
    if (!endTimeString) {
      setIsEnded(true);
      return;
    }

    const timer = setInterval(() => {
      const formatted = formatTimeLeft(endTimeString);
      setTimeLeft(formatted);

      if (formatted === 'Ended' || formatted === 'Closed') {
        setIsEnded(true);
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endTimeString]);

  return { timeLeft, isEnded };
};
