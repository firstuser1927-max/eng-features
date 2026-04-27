"use client";

import { useState, useEffect } from "react";

interface ProgressRingProps {
  progress: number;
  size?: "sm" | "md" | "lg";
  color?: string;
}

export default function ProgressRing({
  progress,
  size = "md",
  color = "text-primary",
}: ProgressRingProps) {
  const [currentProgress, setCurrentProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentProgress(progress);
    }, 100);
    return () => clearTimeout(timer);
  }, [progress]);

  const sizes = {
    sm: 40,
    md: 80,
    lg: 120,
  };

  const sizeVal = sizes[size];
  const radius = sizeVal / 2 - 8;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (currentProgress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: sizeVal, height: sizeVal }}>
      <svg className="transform -rotate-90 w-full h-full">
        <circle
          className="text-slate-200"
          strokeWidth="8"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={sizeVal / 2}
          cy={sizeVal / 2}
        />
        <circle
          className={`${color} transition-all duration-1000 ease-out`}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={sizeVal / 2}
          cy={sizeVal / 2}
        />
      </svg>
      <div className="absolute flex items-center justify-center">
        <span className="text-lg font-bold text-text-primary">{currentProgress}%</span>
      </div>
    </div>
  );
}
