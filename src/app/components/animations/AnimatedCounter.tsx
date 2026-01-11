'use client';

import { useEffect, useState } from 'react';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

export default function AnimatedCounter({ value, suffix = '', duration = 2000 }: AnimatedCounterProps) {
  const [displayDigits, setDisplayDigits] = useState<number[]>([]);

  useEffect(() => {
    const targetValue = value.toString();
    const targetDigits = targetValue.split('').map(Number);
    const digitCount = targetDigits.length;
    
    // Initialize with zeros
    setDisplayDigits(new Array(digitCount).fill(0));
    
    // Animate each digit independently
    const intervals: NodeJS.Timeout[] = [];
    const startTimes: number[] = [];
    
    targetDigits.forEach((finalDigit, digitIndex) => {
      startTimes[digitIndex] = Date.now();
      
      const interval = setInterval(() => {
        const elapsed = Date.now() - startTimes[digitIndex];
        const progress = Math.min(elapsed / duration, 1);
        
        if (progress < 1) {
          // Show random digit during animation
          const randomDigit = Math.floor(Math.random() * 10);
          
          setDisplayDigits(prev => {
            const newDigits = [...prev];
            newDigits[digitIndex] = randomDigit;
            return newDigits;
          });
        } else {
          // Set final digit value
          setDisplayDigits(prev => {
            const newDigits = [...prev];
            newDigits[digitIndex] = finalDigit;
            return newDigits;
          });
          clearInterval(interval);
        }
      }, 50); // Update every 50ms for smooth animation
      
      intervals.push(interval);
    });

    return () => {
      intervals.forEach(interval => clearInterval(interval));
    };
  }, [value, duration]);

  return (
    <span className="inline-block">
      {displayDigits.length > 0 ? displayDigits.join('') : '0'}{suffix}
    </span>
  );
}

