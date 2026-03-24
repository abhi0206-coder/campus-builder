'use client';

import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = ({
  className,
  label,
  error,
  ...props
}: InputProps) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label className="text-sm font-bold text-gray-700 ml-1">
          {label}
        </label>
      )}
      <input
        className={cn(
          "w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 text-gray-900",
          "placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500",
          "transition-all duration-200 font-medium",
          error ? "border-danger-500 focus:ring-danger-500/20 focus:border-danger-500" : "",
          className
        )}
        {...props}
      />
      {error && (
        <span className="text-xs font-bold text-red-500 ml-1">
          {error}
        </span>
      )}
    </div>
  );
};
