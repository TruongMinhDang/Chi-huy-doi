"use client";

import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = Math.min(100, Math.round((current / total) * 100));

  return (
    <div className="progress-bar-fixed">
      <div 
        className="progress-bar-fill" 
        style={{ width: `${percentage}%` }}
      />
      <div className="absolute top-3 right-4 px-2 py-0.5 rounded-full bg-white/80 text-[10px] font-bold text-primary shadow-sm border border-primary/20 backdrop-blur-sm">
        {percentage}% HOÀN THÀNH
      </div>
    </div>
  );
};