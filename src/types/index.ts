export interface User {
  id: string;
  name: string;
  email: string;
  photo?: string;
  college?: string;
  points: number;
  skillsInProgress: string[];
  completedTasks: string[];
  completedProjects: string[];
  joinedCommunities: string[];
  createdAt: string; // ISO string
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  mentorId: string;
  roadmapStages: string[]; // references roadmapStage IDs
}

export interface RoadmapStage {
  id: string;
  skillId: string;
  stageNumber: number;
  title: string;
  tasks: string[]; // task IDs
}

export interface Task {
  id: string;
  title: string;
  description: string;
  resourceType: 'video' | 'article' | 'link';
  resourceLink: string;
  pointsReward: number;
}

export interface Project {
  id: string;
  userId: string;
  skillId: string;
  title: string;
  description: string;
  projectLink: string;
  screenshotUrl?: string;
  mentorFeedback?: string;
  status: 'submitted' | 'reviewed';
  pointsEarned: number;
}

export interface LeaderboardEntry {
  userId: string;
  skillId?: string; // If undefined, represents global leaderboard
  points: number;
  rank: number;
}

export interface Mentor {
  id: string;
  name: string;
  photo: string;
  skill: string;
  bio: string;
  introVideo: string;
  achievements: string[];
  studentsGuided: number;
}
