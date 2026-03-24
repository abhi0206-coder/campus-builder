'use client';

import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'solid' | 'bordered';
  padding?: 'sm' | 'md' | 'lg' | 'none';
}

export const Card = ({
  className,
  variant = 'solid',
  padding = 'md',
  ...props
}: CardProps) => {
  const baseStyles = "glass-card"; // This already includes our solid white background + shadow
  
  const variants = {
    solid: "",
    bordered: "bg-transparent border-border-color border-2 shadow-none hover:shadow-sm",
  };

  const paddings = {
    none: "p-0",
    sm: "p-4",
    md: "p-6 md:p-8",
    lg: "p-10",
  };

  return (
    <div
      className={cn(baseStyles, variants[variant], paddings[padding], className)}
      {...props}
    />
  );
};
