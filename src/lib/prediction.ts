import { CAREERS, Question } from '../types';

export function predictCareers(selectedSubjects: string[], interestResponses: Record<string, string>): string[] {
  const scores: Record<string, number> = {};

  CAREERS.forEach(career => {
    scores[career.name] = 0;

    // Subject matching
    career.subjects.forEach(subject => {
      if (selectedSubjects.includes(subject)) {
        scores[career.name] += 2;
      }
    });

    // Interest matching
    career.interests.forEach(interest => {
      if (interestResponses[interest] === "Yes") {
        scores[career.name] += 3;
      } else if (interestResponses[interest] === "Sometimes") {
        scores[career.name] += 1;
      }
    });
  });

  // Sort by score and take top 3-5
  return Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .filter(([, score]) => score > 0)
    .slice(0, 5)
    .map(([name]) => name);
}
