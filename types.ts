import React from 'react';

export interface Worker {
  id: string;
  name: string;
  avatar: string;
  coins: number;
  tasksCompleted: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  photo: string;
  quote: string;
}

export interface Task {
  id: string;
  title: string;
  reward: number;
  category: 'Social' | 'Review' | 'Data Entry' | 'Testing';
  timeEstimate: string;
}

export interface Stat {
  label: string;
  value: string;
  // Fix: Added React import to resolve the namespace for React.ReactNode
  icon: React.ReactNode;
}