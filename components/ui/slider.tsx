"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SliderProps {
  min: number;
  max: number;
  step: number;
  value: [number, number];
  onValueChange: (value: [number, number]) => void;
  className?: string;
}

export function Slider({
  min,
  max,
  step,
  value,
  onValueChange,
  className,
}: SliderProps) {
  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = Math.min(Number(e.target.value), value[1] - step);
    onValueChange([newVal, value[1]]);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = Math.max(Number(e.target.value), value[0] + step);
    onValueChange([value[0], newVal]);
  };

  // Calculate percentage for the Teal highlight bar
  const minPos = ((value[0] - min) / (max - min)) * 100;
  const maxPos = ((value[1] - min) / (max - min)) * 100;

  return (
    <div className={cn("relative w-full h-10 flex items-center", className)}>
      {/* The Track Background */}
      <div className="absolute w-full h-3 bg-gray-200 border-2 border-black rounded-full" />

      {/* The Brand Teal Range Highlight */}
      <div
        className="absolute h-3 bg-brand border-y-2 border-black"
        style={{ left: `${minPos}%`, width: `${maxPos - minPos}%` }}
      />

      {/* Real Input: Min */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value[0]}
        onChange={handleMinChange}
        className="absolute w-full appearance-none bg-transparent pointer-events-none z-20 
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:pointer-events-auto 
          [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full 
          [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-black 
          [&::-webkit-slider-thumb]:shadow-[2px_2px_0px_black] [&::-webkit-slider-thumb]:cursor-pointer
          [&::-webkit-slider-thumb]:hover:bg-brand active:[&::-webkit-slider-thumb]:scale-90 transition-transform"
      />

      {/* Real Input: Max */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value[1]}
        onChange={handleMaxChange}
        className="absolute w-full appearance-none bg-transparent pointer-events-none z-30 
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:pointer-events-auto 
          [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full 
          [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-black 
          [&::-webkit-slider-thumb]:shadow-[2px_2px_0px_black] [&::-webkit-slider-thumb]:cursor-pointer
          [&::-webkit-slider-thumb]:hover:bg-brand active:[&::-webkit-slider-thumb]:scale-90 transition-transform"
      />
    </div>
  );
}
