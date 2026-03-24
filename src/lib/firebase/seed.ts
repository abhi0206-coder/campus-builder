import { doc, setDoc } from 'firebase/firestore';
import { db } from './config';
import { Skill, Mentor, RoadmapStage, Task } from '@/types';

const MOCK_MENTORS: Mentor[] = [
  {
    id: 'mentor_1',
    name: 'Himansh Joshi',
    photo: 'https://i.pravatar.cc/150?u=himansh',
    skill: 'Video Editing',
    bio: 'Built my career in video editing and worked with top creators and brands.',
    introVideo: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    achievements: ['Edited for 1M+ subs channel', 'Premiere Pro Certified'],
    studentsGuided: 1250
  },
  {
    id: 'mentor_2',
    name: 'Sarah Chen',
    photo: 'https://i.pravatar.cc/150?u=sarah',
    skill: 'Graphic Designing',
    bio: 'Lead designer at Figma-enthusiasts, specializing in brand identity.',
    introVideo: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    achievements: ['Awwwards Winner', 'Published Author'],
    studentsGuided: 840
  }
];

const MOCK_SKILLS: Skill[] = [
  {
    id: 'video_editing',
    name: 'Video Editing',
    description: 'Master Premiere Pro, After Effects, and storytelling techniques to become a pro editor.',
    mentorId: 'mentor_1',
    roadmapStages: ['stage_ve_1', 'stage_ve_2']
  },
  {
    id: 'graphic_design',
    name: 'Graphic Designing',
    description: 'Learn color theory, typography, branding, and advanced Figma & Illustrator skills.',
    mentorId: 'mentor_2',
    roadmapStages: ['stage_gd_1']
  }
];

const MOCK_STAGES: RoadmapStage[] = [
  {
    id: 'stage_ve_1',
    skillId: 'video_editing',
    stageNumber: 1,
    title: 'The Basics of Premiere Pro',
    tasks: ['task_ve_1', 'task_ve_2']
  },
  {
    id: 'stage_ve_2',
    skillId: 'video_editing',
    stageNumber: 2,
    title: 'Advanced Storytelling',
    tasks: ['task_ve_3']
  }
];

const MOCK_TASKS: Task[] = [
  {
    id: 'task_ve_1',
    title: 'Introduction to the UI',
    description: 'Watch this tutorial to understand the Premiere Pro workspace.',
    resourceType: 'video',
    resourceLink: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    pointsReward: 10
  },
  {
    id: 'task_ve_2',
    title: 'Your First Cut',
    description: 'Download the material and make a basic cut on beat.',
    resourceType: 'article',
    resourceLink: 'https://example.com/first-cut',
    pointsReward: 20
  },
  {
    id: 'task_ve_3',
    title: 'Mini Project: Cinematic Montage',
    description: 'Create a 30-second montage using the provided footage.',
    resourceType: 'article',
    resourceLink: 'https://example.com/montage',
    pointsReward: 50
  }
];

export const seedDatabase = async () => {
  try {
    for (const mentor of MOCK_MENTORS) {
      await setDoc(doc(db, 'mentors', mentor.id), mentor);
    }
    for (const skill of MOCK_SKILLS) {
      await setDoc(doc(db, 'skills', skill.id), skill);
    }
    for (const stage of MOCK_STAGES) {
      await setDoc(doc(db, 'roadmapStages', stage.id), stage);
    }
    for (const task of MOCK_TASKS) {
      await setDoc(doc(db, 'tasks', task.id), task);
    }
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};
