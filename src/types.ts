export interface UserProfile {
  uid: string;
  email: string;
  selectedSubjects: string[];
  interestResponses: Record<string, string>;
  predictedCareers: string[];
  updatedAt: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
}

export interface Career {
  name: string;
  description: string;
  subjects: string[];
  interests: string[];
}

export const SUBJECTS = [
  "Math",
  "Science",
  "Computer Science",
  "Biology",
  "Commerce",
  "Arts",
  "History",
  "Literature",
  "Economics",
  "Physics",
  "Chemistry",
  "Design"
];

export const QUESTIONS: Question[] = [
  {
    id: "problem_solving",
    text: "Do you enjoy problem-solving?",
    options: ["Yes", "No", "Sometimes"]
  },
  {
    id: "computers",
    text: "Do you like working with computers?",
    options: ["Yes", "No", "Sometimes"]
  },
  {
    id: "creative",
    text: "Do you prefer creative tasks?",
    options: ["Yes", "No", "Sometimes"]
  },
  {
    id: "helping_others",
    text: "Do you enjoy helping others?",
    options: ["Yes", "No", "Sometimes"]
  },
  {
    id: "numbers",
    text: "Are you comfortable working with numbers?",
    options: ["Yes", "No", "Sometimes"]
  }
];

export const CAREERS: Career[] = [
  {
    name: "Software Engineer",
    description: "Build and maintain software applications and systems.",
    subjects: ["Math", "Computer Science"],
    interests: ["computers", "problem_solving"]
  },
  {
    name: "Data Scientist",
    description: "Analyze complex data sets to help organizations make better decisions.",
    subjects: ["Math", "Computer Science", "Economics"],
    interests: ["problem_solving", "numbers"]
  },
  {
    name: "Doctor",
    description: "Diagnose and treat illnesses and injuries.",
    subjects: ["Biology", "Science", "Chemistry"],
    interests: ["helping_others", "problem_solving"]
  },
  {
    name: "Pharmacist",
    description: "Dispense medications and provide health advice to patients.",
    subjects: ["Biology", "Chemistry", "Science"],
    interests: ["helping_others", "numbers"]
  },
  {
    name: "Graphic Designer",
    description: "Create visual concepts to communicate ideas that inspire and inform.",
    subjects: ["Arts", "Design"],
    interests: ["creative", "computers"]
  },
  {
    name: "Writer",
    description: "Create content for books, articles, and other media.",
    subjects: ["Literature", "Arts", "History"],
    interests: ["creative"]
  },
  {
    name: "Economist",
    description: "Study the production and distribution of resources, goods, and services.",
    subjects: ["Economics", "Math", "Commerce"],
    interests: ["numbers", "problem_solving"]
  },
  {
    name: "Architect",
    description: "Plan and design buildings and other structures.",
    subjects: ["Design", "Math", "Arts"],
    interests: ["creative", "problem_solving"]
  }
];
