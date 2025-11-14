// Utility Functions
// Purpose: Common utility functions for the application
// Effect: Provides reusable helper functions
// Decision: Use clsx and tailwind-merge for className management

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

