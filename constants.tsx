
import React from 'react';
import { User, Shield, Zap, TrendingUp, DollarSign, CheckCircle } from 'lucide-react';
import { Worker, Testimonial, Task, Stat } from './types';

export const HERO_SLIDES = [
  {
    title: "Earn Money from Anywhere",
    heading: "Micro-Tasks for Maximum Impact",
    description: "Join thousands of users completing small tasks and earning real rewards every day.",
    bg: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=2070"
  },
  {
    title: "Boost Your Income",
    heading: "Simple Tasks, Instant Payouts",
    description: "From data entry to app testing, find tasks that match your skills and get paid instantly.",
    bg: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2015"
  },
  {
    title: "Trusted Global Platform",
    heading: "Work Securely, Earn Confidently",
    description: "Our secure platform ensures your data is safe and your earnings are guaranteed.",
    bg: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2070"
  }
];

export const TOP_WORKERS: Worker[] = [
  { id: '1', name: 'Sarah Jenkins', avatar: 'https://picsum.photos/200?random=1', coins: 12540, tasksCompleted: 450 },
  { id: '2', name: 'David Chen', avatar: 'https://picsum.photos/200?random=2', coins: 11200, tasksCompleted: 380 },
  { id: '3', name: 'Maria Garcia', avatar: 'https://picsum.photos/200?random=3', coins: 9850, tasksCompleted: 310 },
  { id: '4', name: 'James Wilson', avatar: 'https://picsum.photos/200?random=4', coins: 8900, tasksCompleted: 290 },
  { id: '5', name: 'Aisha Khan', avatar: 'https://picsum.photos/200?random=5', coins: 8200, tasksCompleted: 245 },
  { id: '6', name: 'Elena Petrova', avatar: 'https://picsum.photos/200?random=6', coins: 7600, tasksCompleted: 210 },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    role: 'Freelancer',
    photo: 'https://picsum.photos/100?random=10',
    quote: "This platform changed how I utilize my spare time. I can earn enough for my daily coffee in just 15 minutes!"
  },
  {
    id: '2',
    name: 'Jessica Lee',
    role: 'Student',
    photo: 'https://picsum.photos/100?random=11',
    quote: "As a student, the flexibility is key. I do tasks between lectures and the payouts are always on time."
  },
  {
    id: '3',
    name: 'Michael Scott',
    role: 'Data Analyst',
    photo: 'https://picsum.photos/100?random=12',
    quote: "The interface is so intuitive. I've tried many micro-task sites, but this one is by far the most polished and rewarding."
  }
];

export const FEATURED_TASKS: Task[] = [
  { id: 't1', title: 'Test Navigation in E-commerce App', reward: 50, category: 'Testing', timeEstimate: '5 mins' },
  { id: 't2', title: 'Verify Street Addresses via Satellite', reward: 15, category: 'Data Entry', timeEstimate: '2 mins' },
  { id: 't3', title: 'Write a Product Review for Smartphone', reward: 120, category: 'Review', timeEstimate: '10 mins' },
  { id: 't4', title: 'Follow & Share Brand on Social Media', reward: 25, category: 'Social', timeEstimate: '1 min' },
];

export const PLATFORM_STATS: Stat[] = [
  { label: 'Total Tasks Done', value: '1.2M+', icon: <CheckCircle className="w-6 h-6" /> },
  { label: 'Active Workers', value: '85K+', icon: <User className="w-6 h-6" /> },
  { label: 'Total Payouts', value: '$450K+', icon: <DollarSign className="w-6 h-6" /> },
  { label: 'Success Rate', value: '99.9%', icon: <Shield className="w-6 h-6" /> },
];
