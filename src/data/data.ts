// Types & Interfaces
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'faculty' | 'industry';
  avatar?: string;
}

export interface Student extends User {
  role: 'student';
  isNewStudent: boolean;
  currentStreak: number;
  totalPoints: number;
  cluster?: string;
  achievements: Achievement[];
  roadmap: RoadmapLevel[];
  completedTest: boolean;
  completedInterestForm: boolean;
}

export interface Faculty extends User {
  role: 'faculty';
  department: string;
}

export interface Industry extends User {
  role: 'industry';
  company: string;
  companyLogo?: string;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
}

export interface InterestFormField {
  id: string;
  label: string;
  type: 'select' | 'multiselect' | 'text';
  options?: string[];
  placeholder?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
}

export interface RoadmapLevel {
  id: number;
  title: string;
  description: string;
  status: 'locked' | 'unlocked' | 'completed';
  progress: number;
  videos: Video[];
  assignments: Assignment[];
  challenges: Challenge[];
}

export interface Video {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  url?: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded';
  score?: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'mcq' | 'coding' | 'puzzle';
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  completed: boolean;
}

export interface DailyChallenge extends Challenge {
  date: string;
}

export interface LeaderboardEntry {
  rank: number;
  studentId: string;
  name: string;
  avatar?: string;
  points: number;
  streak: number;
  cluster: string;
}

export interface Internship {
  id: string;
  company: string;
  companyLogo?: string;
  position: string;
  description: string;
  duration: string;
  stipend: string;
  skills: string[];
  cluster: string[];
  location: string;
  type: 'remote' | 'hybrid' | 'onsite';
  applicants: number;
  postedDate: string;
  postedBy: string;
}

export interface Application {
  id: string;
  internshipId: string;
  studentId: string;
  studentName: string;
  cluster: string;
  appliedDate: string;
  status: 'applied' | 'shortlisted' | 'rejected' | 'hired';
  resumeUrl?: string;
}

// Mock Data

// Mock Users
export const mockStudents: Student[] = [
  {
    id: "student-1",
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    role: "student",
    avatar: "👩‍🎓",
    isNewStudent: false,
    currentStreak: 12,
    totalPoints: 2850,
    cluster: "AI/ML Specialist",
    completedTest: true,
    completedInterestForm: true,
    achievements: [
      {
        id: "ach-1",
        title: "First Steps",
        description: "Complete your first level",
        icon: "🎯",
        unlocked: true,
        unlockedDate: "2025-09-15",
      },
      {
        id: "ach-2",
        title: "Week Warrior",
        description: "Maintain 7-day streak",
        icon: "🔥",
        unlocked: true,
        unlockedDate: "2025-09-22",
      },
      {
        id: "ach-3",
        title: "Challenge Master",
        description: "Complete 50 challenges",
        icon: "⚡",
        unlocked: true,
        unlockedDate: "2025-09-28",
      },
      {
        id: "ach-4",
        title: "Coding Ninja",
        description: "Complete all coding challenges",
        icon: "🥷",
        unlocked: false,
      },
    ],
    roadmap: [
      {
        id: 1,
        title: "Python Fundamentals",
        description: "Master the basics of Python programming",
        status: "completed",
        progress: 100,
        videos: [
          {
            id: "v1-1",
            title: "Introduction to Python",
            duration: "15:30",
            completed: true,
          },
          {
            id: "v1-2",
            title: "Variables and Data Types",
            duration: "20:15",
            completed: true,
          },
          {
            id: "v1-3",
            title: "Control Structures",
            duration: "25:00",
            completed: true,
          },
        ],
        assignments: [
          {
            id: "a1-1",
            title: "Python Basics Quiz",
            description: "Test your knowledge",
            dueDate: "2025-09-10",
            status: "graded",
            score: 95,
          },
          {
            id: "a1-2",
            title: "Simple Calculator",
            description: "Build a calculator app",
            dueDate: "2025-09-12",
            status: "graded",
            score: 90,
          },
        ],
        challenges: [
          {
            id: "c1-1",
            title: "FizzBuzz Challenge",
            description: "Classic programming puzzle",
            type: "coding",
            difficulty: "easy",
            points: 50,
            completed: true,
          },
        ],
      },
      {
        id: 2,
        title: "Data Structures",
        description: "Learn essential data structures",
        status: "completed",
        progress: 100,
        videos: [
          {
            id: "v2-1",
            title: "Lists and Arrays",
            duration: "18:45",
            completed: true,
          },
          {
            id: "v2-2",
            title: "Stacks and Queues",
            duration: "22:30",
            completed: true,
          },
        ],
        assignments: [
          {
            id: "a2-1",
            title: "Implement Stack",
            description: "Create a stack from scratch",
            dueDate: "2025-09-20",
            status: "graded",
            score: 88,
          },
        ],
        challenges: [
          {
            id: "c2-1",
            title: "Reverse a List",
            description: "Reverse without built-in methods",
            type: "coding",
            difficulty: "medium",
            points: 100,
            completed: true,
          },
        ],
      },
      {
        id: 3,
        title: "Machine Learning Basics",
        description: "Introduction to ML concepts",
        status: "completed",
        progress: 100,
        videos: [
          {
            id: "v3-1",
            title: "What is Machine Learning?",
            duration: "20:00",
            completed: true,
          },
          {
            id: "v3-2",
            title: "Linear Regression",
            duration: "30:15",
            completed: true,
          },
        ],
        assignments: [
          {
            id: "a3-1",
            title: "House Price Prediction",
            description: "Build a simple ML model",
            dueDate: "2025-09-28",
            status: "graded",
            score: 92,
          },
        ],
        challenges: [
          {
            id: "c3-1",
            title: "Model Accuracy Quiz",
            description: "Test your ML knowledge",
            type: "mcq",
            difficulty: "medium",
            points: 150,
            completed: true,
          },
        ],
      },
      {
        id: 4,
        title: "Deep Learning Fundamentals",
        description: "Explore neural networks",
        status: "unlocked",
        progress: 35,
        videos: [
          {
            id: "v4-1",
            title: "Neural Network Basics",
            duration: "25:30",
            completed: true,
          },
          {
            id: "v4-2",
            title: "Activation Functions",
            duration: "18:20",
            completed: false,
          },
        ],
        assignments: [
          {
            id: "a4-1",
            title: "Build a Simple Neural Network",
            description: "Implement from scratch",
            dueDate: "2025-10-10",
            status: "pending",
          },
        ],
        challenges: [
          {
            id: "c4-1",
            title: "Backpropagation Quiz",
            description: "Understanding gradient descent",
            type: "mcq",
            difficulty: "hard",
            points: 200,
            completed: false,
          },
        ],
      },
      {
        id: 5,
        title: "Advanced AI Projects",
        description: "Real-world AI applications",
        status: "locked",
        progress: 0,
        videos: [
          {
            id: "v5-1",
            title: "Computer Vision Projects",
            duration: "40:00",
            completed: false,
          },
          {
            id: "v5-2",
            title: "NLP Applications",
            duration: "35:15",
            completed: false,
          },
        ],
        assignments: [
          {
            id: "a5-1",
            title: "Capstone Project",
            description: "Build your own AI project",
            dueDate: "2025-11-01",
            status: "pending",
          },
        ],
        challenges: [
          {
            id: "c5-1",
            title: "Final Challenge",
            description: "Complete AI mastery test",
            type: "coding",
            difficulty: "hard",
            points: 500,
            completed: false,
          },
        ],
      },
    ],
  },
  {
    id: "student-2",
    name: "Rahul Verma",
    email: "rahul.verma@example.com",
    role: "student",
    avatar: "👨‍🎓",
    isNewStudent: true,
    currentStreak: 0,
    totalPoints: 0,
    completedTest: false,
    completedInterestForm: false,
    achievements: [
      {
        id: "ach-1",
        title: "First Steps",
        description: "Complete your first level",
        icon: "🎯",
        unlocked: false,
      },
      {
        id: "ach-2",
        title: "Week Warrior",
        description: "Maintain 7-day streak",
        icon: "🔥",
        unlocked: false,
      },
      {
        id: "ach-3",
        title: "Challenge Master",
        description: "Complete 50 challenges",
        icon: "⚡",
        unlocked: false,
      },
      {
        id: "ach-4",
        title: "Coding Ninja",
        description: "Complete all coding challenges",
        icon: "🥷",
        unlocked: false,
      },
    ],
    roadmap: [
      {
        id: 1,
        title: "Python Fundamentals",
        description: "Master the basics of Python programming",
        status: "unlocked",
        progress: 0,
        videos: [],
        assignments: [],
        challenges: [],
      },
      {
        id: 2,
        title: "Data Structures",
        description: "Learn essential data structures",
        status: "locked",
        progress: 0,
        videos: [],
        assignments: [],
        challenges: [],
      },
      {
        id: 3,
        title: "Machine Learning Basics",
        description: "Introduction to ML concepts",
        status: "locked",
        progress: 0,
        videos: [],
        assignments: [],
        challenges: [],
      },
      {
        id: 4,
        title: "Deep Learning Fundamentals",
        description: "Explore neural networks",
        status: "locked",
        progress: 0,
        videos: [],
        assignments: [],
        challenges: [],
      },
      {
        id: 5,
        title: "Advanced AI Projects",
        description: "Real-world AI applications",
        status: "locked",
        progress: 0,
        videos: [],
        assignments: [],
        challenges: [],
      },
    ],
  },
];

export const mockFaculty: Faculty[] = [
  {
    id: 'faculty-1',
    name: 'Dr. Anita Desai',
    email: 'anita.desai@example.com',
    role: 'faculty',
    department: 'Computer Science',
    avatar: '👩‍🏫',
  },
];

export const mockIndustry: Industry[] = [
  {
    id: 'industry-1',
    name: 'Tech Corp Recruiter',
    email: 'hr@techcorp.com',
    role: 'industry',
    company: 'Tech Corp',
    companyLogo: '🏢',
  },
];

// Objective Test Questions
export const objectiveTestQuestions: Question[] = [
  {
    id: 'q1',
    question: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
    correctAnswer: 1,
    category: 'Algorithms',
  },
  {
    id: 'q2',
    question: 'Which data structure uses LIFO principle?',
    options: ['Queue', 'Stack', 'Tree', 'Graph'],
    correctAnswer: 1,
    category: 'Data Structures',
  },
  {
    id: 'q3',
    question: 'What does AI stand for?',
    options: ['Automated Intelligence', 'Artificial Intelligence', 'Advanced Interface', 'Algorithmic Integration'],
    correctAnswer: 1,
    category: 'AI/ML',
  },
  {
    id: 'q4',
    question: 'Which programming language is known for machine learning?',
    options: ['Java', 'C++', 'Python', 'Ruby'],
    correctAnswer: 2,
    category: 'Programming',
  },
  {
    id: 'q5',
    question: 'What is supervised learning?',
    options: [
      'Learning without labeled data',
      'Learning with labeled training data',
      'Learning through rewards',
      'Learning by clustering',
    ],
    correctAnswer: 1,
    category: 'AI/ML',
  },
  {
    id: 'q6',
    question: 'Which of these is NOT a type of database?',
    options: ['Relational', 'NoSQL', 'Linear', 'Graph'],
    correctAnswer: 2,
    category: 'Database',
  },
  {
    id: 'q7',
    question: 'What does HTML stand for?',
    options: [
      'Hyper Text Markup Language',
      'High Tech Modern Language',
      'Home Tool Markup Language',
      'Hyperlinks and Text Markup Language',
    ],
    correctAnswer: 0,
    category: 'Web Development',
  },
  {
    id: 'q8',
    question: 'Which is used for styling web pages?',
    options: ['HTML', 'JavaScript', 'CSS', 'Python'],
    correctAnswer: 2,
    category: 'Web Development',
  },
  {
    id: 'q9',
    question: 'What is the primary purpose of Git?',
    options: ['Testing code', 'Version control', 'Code compilation', 'Database management'],
    correctAnswer: 1,
    category: 'Tools',
  },
  {
    id: 'q10',
    question: 'Which cloud provider offers AWS services?',
    options: ['Google', 'Microsoft', 'Amazon', 'IBM'],
    correctAnswer: 2,
    category: 'Cloud Computing',
  },
];

// Interest Form Fields
export const interestFormFields: InterestFormField[] = [
  {
    id: 'domain',
    label: 'Primary Domain of Interest',
    type: 'select',
    options: [
      'Artificial Intelligence / Machine Learning',
      'Web Development',
      'Mobile App Development',
      'Data Science',
      'Cybersecurity',
      'Cloud Computing',
      'Blockchain',
      'IoT (Internet of Things)',
      'Game Development',
      'DevOps',
    ],
  },
  {
    id: 'skills',
    label: 'Current Skills (Select all that apply)',
    type: 'multiselect',
    options: [
      'Python',
      'Java',
      'JavaScript',
      'C++',
      'SQL',
      'React',
      'Node.js',
      'Machine Learning',
      'Data Analysis',
      'HTML/CSS',
      'Git',
      'Docker',
    ],
  },
  {
    id: 'experience',
    label: 'Programming Experience Level',
    type: 'select',
    options: ['Beginner (0-1 years)', 'Intermediate (1-3 years)', 'Advanced (3+ years)'],
  },
  {
    id: 'goal',
    label: 'What is your primary learning goal?',
    type: 'select',
    options: [
      'Get an internship',
      'Prepare for placements',
      'Build personal projects',
      'Contribute to open source',
      'Start a startup',
      'Enhance existing skills',
    ],
  },
  {
    id: 'time',
    label: 'How much time can you dedicate daily?',
    type: 'select',
    options: ['Less than 1 hour', '1-2 hours', '2-4 hours', 'More than 4 hours'],
  },
];

// Daily Challenge
export const dailyChallenges: DailyChallenge[] = [
  {
    id: 'dc-1',
    title: 'Array Rotation',
    description: 'Rotate an array by k positions',
    type: 'coding',
    difficulty: 'medium',
    points: 100,
    completed: false,
    date: '2025-10-01',
  },
  {
    id: 'dc-2',
    title: 'ML Concepts Quiz',
    description: 'Test your machine learning knowledge',
    type: 'mcq',
    difficulty: 'medium',
    points: 50,
    completed: false,
    date: '2025-10-01',
  },
];

// Leaderboard
export const leaderboard: LeaderboardEntry[] = [
  {
    rank: 1,
    studentId: 'student-3',
    name: 'Aarav Patel',
    avatar: '🏆',
    points: 3200,
    streak: 25,
    cluster: 'Full Stack Developer',
  },
  {
    rank: 2,
    studentId: 'student-4',
    name: 'Ishita Singh',
    avatar: '⭐',
    points: 3050,
    streak: 20,
    cluster: 'Data Science',
  },
  {
    rank: 3,
    studentId: 'student-5',
    name: 'Arjun Mehta',
    avatar: '💎',
    points: 2950,
    streak: 18,
    cluster: 'Cloud Engineer',
  },
  {
    rank: 4,
    studentId: 'student-1',
    name: 'Priya Sharma',
    avatar: '👩‍🎓',
    points: 2850,
    streak: 12,
    cluster: 'AI/ML Specialist',
  },
  {
    rank: 5,
    studentId: 'student-6',
    name: 'Kavya Reddy',
    avatar: '🌟',
    points: 2700,
    streak: 15,
    cluster: 'Cybersecurity',
  },
  {
    rank: 6,
    studentId: 'student-7',
    name: 'Rohan Kumar',
    avatar: '🚀',
    points: 2500,
    streak: 10,
    cluster: 'Mobile Developer',
  },
  {
    rank: 7,
    studentId: 'student-8',
    name: 'Sneha Gupta',
    avatar: '✨',
    points: 2300,
    streak: 8,
    cluster: 'UI/UX Developer',
  },
  {
    rank: 8,
    studentId: 'student-9',
    name: 'Vikram Joshi',
    avatar: '🎯',
    points: 2100,
    streak: 7,
    cluster: 'DevOps Engineer',
  },
  {
    rank: 9,
    studentId: 'student-10',
    name: 'Ananya Iyer',
    avatar: '💫',
    points: 1900,
    streak: 5,
    cluster: 'Blockchain Developer',
  },
  {
    rank: 10,
    studentId: 'student-2',
    name: 'Rahul Verma',
    avatar: '👨‍🎓',
    points: 0,
    streak: 0,
    cluster: 'New Student',
  },
];

// Internships
export const internships: Internship[] = [
  {
    id: 'int-1',
    company: 'Tech Innovators',
    companyLogo: '🚀',
    position: 'AI/ML Intern',
    description: 'Work on cutting-edge machine learning projects with real-world impact',
    duration: '3 months',
    stipend: '₹15,000/month',
    skills: ['Python', 'TensorFlow', 'Machine Learning', 'Data Analysis'],
    cluster: ['AI/ML Specialist', 'Data Science'],
    location: 'Bangalore',
    type: 'hybrid',
    applicants: 45,
    postedDate: '2025-09-25',
    postedBy: 'industry-1',
  },
  {
    id: 'int-2',
    company: 'Web Solutions',
    companyLogo: '💻',
    position: 'Full Stack Developer Intern',
    description: 'Build modern web applications using React and Node.js',
    duration: '6 months',
    stipend: '₹12,000/month',
    skills: ['React', 'Node.js', 'JavaScript', 'MongoDB'],
    cluster: ['Full Stack Developer', 'Web Development'],
    location: 'Mumbai',
    type: 'remote',
    applicants: 67,
    postedDate: '2025-09-20',
    postedBy: 'industry-1',
  },
  {
    id: 'int-3',
    company: 'Cloud Systems',
    companyLogo: '☁️',
    position: 'Cloud Engineering Intern',
    description: 'Learn AWS, Azure, and DevOps practices',
    duration: '4 months',
    stipend: '₹18,000/month',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Linux'],
    cluster: ['Cloud Engineer', 'DevOps Engineer'],
    location: 'Hyderabad',
    type: 'onsite',
    applicants: 32,
    postedDate: '2025-09-18',
    postedBy: 'industry-1',
  },
  {
    id: 'int-4',
    company: 'Data Analytics Corp',
    companyLogo: '📊',
    position: 'Data Science Intern',
    description: 'Analyze large datasets and build predictive models',
    duration: '3 months',
    stipend: '₹14,000/month',
    skills: ['Python', 'SQL', 'Data Analysis', 'Statistics'],
    cluster: ['Data Science', 'AI/ML Specialist'],
    location: 'Pune',
    type: 'hybrid',
    applicants: 52,
    postedDate: '2025-09-15',
    postedBy: 'industry-1',
  },
  {
    id: 'int-5',
    company: 'SecureNet',
    companyLogo: '🔒',
    position: 'Cybersecurity Intern',
    description: 'Learn ethical hacking and security practices',
    duration: '5 months',
    stipend: '₹16,000/month',
    skills: ['Network Security', 'Penetration Testing', 'Linux', 'Python'],
    cluster: ['Cybersecurity'],
    location: 'Delhi',
    type: 'onsite',
    applicants: 28,
    postedDate: '2025-09-10',
    postedBy: 'industry-1',
  },
];

// Mock Applications
export const mockApplications: Application[] = [
  {
    id: 'app-1',
    internshipId: 'int-1',
    studentId: 'student-1',
    studentName: 'Priya Sharma',
    cluster: 'AI/ML Specialist',
    appliedDate: '2025-09-26',
    status: 'shortlisted',
  },
  {
    id: 'app-2',
    internshipId: 'int-2',
    studentId: 'student-3',
    studentName: 'Aarav Patel',
    cluster: 'Full Stack Developer',
    appliedDate: '2025-09-22',
    status: 'applied',
  },
];

// Cluster mapping based on test results
export const clusterMapping = (score: number, interests: any): string => {
  const domain = interests.domain || '';
  
  if (domain.includes('Artificial Intelligence') || domain.includes('Machine Learning')) {
    return 'AI/ML Specialist';
  } else if (domain.includes('Web Development')) {
    return 'Full Stack Developer';
  } else if (domain.includes('Data Science')) {
    return 'Data Science';
  } else if (domain.includes('Cybersecurity')) {
    return 'Cybersecurity';
  } else if (domain.includes('Cloud Computing')) {
    return 'Cloud Engineer';
  } else if (domain.includes('Mobile')) {
    return 'Mobile Developer';
  } else if (domain.includes('DevOps')) {
    return 'DevOps Engineer';
  } else if (domain.includes('Blockchain')) {
    return 'Blockchain Developer';
  }
  
  return 'General Technology';
};
