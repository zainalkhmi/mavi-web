export interface BootcampProgram {
  id: string;
  title: string;
  category: string;
  tagline: string;
  durationWeeks: number;
  studyMode: string;
  scheduleType: string;
  level: string;
  priceCash: number;
  priceInstallmentMonth: number;
  isaEligible: boolean;
  nextBatchDate: string;
  nextBatchNumber: number;
  averageStartingSalary: string;
  rating: number;
  alumniCount: number;
  techStack: string[];
  description: string;
  outcomes: string[];
  curriculumPhases: {
    phase: string;
    duration: string;
    title: string;
    topics: string[];
  }[];
}

export interface LogicQuestion {
  id: number;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface RegistrationFormData {
  programId: string;
  programTitle: string;
  batchNumber: number;
  batchDate: string;
  studyMode: string;
  paymentMethod: 'cash' | 'installment' | 'isa';
  fullName: string;
  email: string;
  phone: string;
  education: string;
  employmentStatus: string;
  reason: string;
  quizScore: number;
  quizCompleted: boolean;
  idCardSimulatedUrl?: string;
  agreedToTerms: boolean;
}

export interface StudentModule {
  id: string;
  phase: number;
  phaseName: string;
  title: string;
  description: string;
  lessonsCount: number;
  completedLessons: number;
  isLocked: boolean;
  estimatedHours: number;
  lessons: {
    id: string;
    title: string;
    type: 'video' | 'reading' | 'quiz' | 'coding';
    duration: string;
    completed: boolean;
  }[];
}

export interface CodeExercise {
  id: string;
  title: string;
  difficulty: string;
  description: string;
  initialCode: string;
  testCases: {
    input: string;
    expectedOutput: string;
    description: string;
  }[];
}

export interface StudentProfile {
  studentId: string;
  name: string;
  email: string;
  avatar: string;
  enrolledBootcamp: string;
  batch: string;
  startDate: string;
  currentPhase: number;
  totalProgressPercent: number;
  attendancePercent: number;
  streakDays: number;
  totalPoints: number;
  avgAssignmentScore: number;
  modules: StudentModule[];
  exercises: CodeExercise[];
  mentor: {
    name: string;
    role: string;
    avatar: string;
    email: string;
  };
  upcomingEvents: {
    id: string;
    title: string;
    date: string;
    time: string;
    type: 'live-class' | '1on1-mentoring' | 'code-review' | 'career-talk';
    mentorName: string;
    link: string;
  }[];
  careerPrep: {
    resumeScore: number;
    githubPortfolioUrl: string;
    mockInterviewCompleted: boolean;
    applicationsCount: number;
    partnerJobMatches: {
      id: string;
      company: string;
      logo: string;
      role: string;
      location: string;
      salaryRange: string;
      matchPercentage: number;
    }[];
  };
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'aira';
  text: string;
  timestamp: string;
  groundingLinks?: { title: string; url: string }[];
}
