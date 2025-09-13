export type Question = {
  id: string;
  type: 'multiple-choice' | 'sliding-bar';
  text: string;
  options?: string[];
};

export type Answers = Record<string, any>;
