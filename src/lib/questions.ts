import { type Question } from '@/lib/types';

export const questions: Question[] = [
  {
    id: 'mood',
    type: 'multiple-choice',
    text: 'How are you feeling today?',
    options: ['Excellent', 'Good', 'Neutral', 'Not so good', 'Struggling'],
  },
  {
    id: 'energy',
    type: 'sliding-bar',
    text: 'On a scale of 0 to 100, how would you rate your energy level?',
  },
  {
    id: 'productivity',
    type: 'multiple-choice',
    text: 'How productive do you feel you have been recently?',
    options: [
      'Extremely productive',
      'Very productive',
      'Moderately productive',
      'Slightly productive',
      'Not productive at all',
    ],
  },
  {
    id: 'focus',
    type: 'sliding-bar',
    text: 'Rate your ability to focus and concentrate on tasks from 0 to 100.',
  },
  {
    id: 'balance',
    type: 'multiple-choice',
    text: 'How would you describe your current work-life balance?',
    options: [
      'Perfectly balanced',
      'Mostly balanced',
      'Slightly unbalanced',
      'Very unbalanced',
      'No balance at all',
    ],
  },
];
