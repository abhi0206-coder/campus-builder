import { collection, doc, getDoc, getDocs, query, setDoc, updateDoc, where, orderBy, limit } from 'firebase/firestore';
import { db } from './config';
import { Skill, Mentor, RoadmapStage, Task, Project, LeaderboardEntry } from '@/types';

// Fetch all skills
export const getSkills = async (): Promise<Skill[]> => {
  const skillsCol = collection(db, 'skills');
  const skillSnapshot = await getDocs(skillsCol);
  return skillSnapshot.docs.map(doc => doc.data() as Skill);
};

// Fetch a single skill
export const getSkillById = async (skillId: string): Promise<Skill | null> => {
  const docRef = doc(db, 'skills', skillId);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? (docSnap.data() as Skill) : null;
};

// Fetch mentor by ID
export const getMentorById = async (mentorId: string): Promise<Mentor | null> => {
  const docRef = doc(db, 'mentors', mentorId);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? (docSnap.data() as Mentor) : null;
};

// Fetch all mentors
export const getMentors = async (): Promise<Mentor[]> => {
  const mentorsCol = collection(db, 'mentors');
  const mentorSnapshot = await getDocs(mentorsCol);
  return mentorSnapshot.docs.map(doc => doc.data() as Mentor);
};

// Fetch roadmap stages for a skill
export const getRoadmapStages = async (skillId: string): Promise<RoadmapStage[]> => {
  const q = query(collection(db, 'roadmapStages'), where('skillId', '==', skillId), orderBy('stageNumber'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as RoadmapStage);
};

// Fetch tasks for a stage
export const getTasksByIds = async (taskIds: string[]): Promise<Task[]> => {
  if (taskIds.length === 0) return [];
  const q = query(collection(db, 'tasks'), where('id', 'in', taskIds));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as Task);
};

// Mark task as completed
export const markTaskCompleted = async (userId: string, taskId: string, points: number) => {
  const userRef = doc(db, 'users', userId);
  const userSnap = await getDoc(userRef);
  
  if (userSnap.exists()) {
    const userData = userSnap.data();
    if (!userData.completedTasks.includes(taskId)) {
      await updateDoc(userRef, {
        completedTasks: [...userData.completedTasks, taskId],
        points: (userData.points || 0) + points
      });
      // Additional logic to update leaderboard can go here
    }
  }
};

// Upload project
export const submitProject = async (projectData: Project) => {
  const projectRef = doc(collection(db, 'projects'));
  const newProject = { ...projectData, id: projectRef.id };
  await setDoc(projectRef, newProject);
  
  // Update user's completed projects
  const userRef = doc(db, 'users', newProject.userId);
  const userSnap = await getDoc(userRef);
  if (userSnap.exists()) {
    const userData = userSnap.data();
    await updateDoc(userRef, {
      completedProjects: [...userData.completedProjects, newProject.id]
    });
  }
  return newProject;
};

// Get Global Leaderboard
export const getGlobalLeaderboard = async (): Promise<LeaderboardEntry[]> => {
  const q = query(collection(db, 'users'), orderBy('points', 'desc'), limit(50));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc, index) => {
    const data = doc.data();
    return {
      userId: doc.id,
      points: data.points || 0,
      rank: index + 1
    };
  });
};
