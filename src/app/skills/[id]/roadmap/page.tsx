'use client';

import { use, useEffect, useState, useMemo, useCallback } from 'react';
import { getSkillById, getRoadmapStages, getTasksByIds } from '@/lib/firebase/firestore';
import { Skill, Task } from '@/types';
import Link from 'next/link';
import { CheckCircle2, Lock, ArrowLeft, Trophy, Target, Star, PlayCircle, FileText, CheckSquare, Square, Link as LinkIcon } from 'lucide-react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { AnimatePresence, motion } from 'framer-motion';

// --- DATA STRUCTURES ---
interface LevelProject {
  title: string;
  completed: boolean;
}

interface EnrichedTask extends Task {
  completed: boolean;
}

interface LevelData {
  id: string;
  title: string;
  description: string;
  tasks: EnrichedTask[];
  project: LevelProject;
  status: 'completed' | 'in-progress' | 'locked';
}

interface GlobalProgress {
  [skillId: string]: {
    completedTasks: string[];
    completedLevels: string[];
    xp: number;
  };
}

// Fallback Demo Data
const DEMO_LEVELS: LevelData[] = [
  {
    id: 'demo1',
    title: 'Level 1: Fundamentals',
    description: 'Understanding the core concepts and fundamentals of this skill.',
    status: 'locked',
    tasks: [
      { id: 't1', title: 'Color Theory', description: 'Learn basics', resourceLink: '#', resourceType: 'article', pointsReward: 50, completed: false },
      { id: 't2', title: 'Typography', description: 'Fonts usage', resourceLink: '#', resourceType: 'video', pointsReward: 50, completed: false }
    ],
    project: { title: 'Basic Poster Design', completed: false }
  },
  {
    id: 'demo2',
    title: 'Level 2: Tools',
    description: 'Mastering the essential tools and environment setup.',
    status: 'locked',
    tasks: [
      { id: 't3', title: 'Workspace Setup', description: 'Learn basics', resourceLink: '#', resourceType: 'article', pointsReward: 50, completed: false }
    ],
    project: { title: 'Edit a Short Video', completed: false }
  },
  {
    id: 'demo3',
    title: 'Level 3: Projects',
    description: 'Applying your knowledge to build a real-world project.',
    status: 'locked',
    tasks: [
      { id: 't4', title: 'Architecture Planning', description: 'Learn basics', resourceLink: '#', resourceType: 'article', pointsReward: 50, completed: false }
    ],
    project: { title: 'Build a Portfolio Site', completed: false }
  }
];

export default function RoadmapPage({ params }: { params: Promise<{ id: string }> }) {
  // STEP 10 — ALL HOOKS AT TOP LEVEL
  const { id } = use(params);
  
  const [skill, setSkill] = useState<Skill | null>(null);
  const [baseLevels, setBaseLevels] = useState<LevelData[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isMarking, setIsMarking] = useState(false);
  const [rewardPopup, setRewardPopup] = useState<number | null>(null);

  // Local Storage Progress State
  const [progress, setProgress] = useState<{
    completedTasks: string[];
    completedLevels: string[];
    xp: number;
  }>({
    completedTasks: [],
    completedLevels: [],
    xp: 0
  });

  // Load progress from Local Storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('roadmap_progress');
      if (stored) {
        const parsed = JSON.parse(stored) as GlobalProgress;
        if (parsed[id]) {
          setProgress({
            completedTasks: parsed[id].completedTasks || [],
            completedLevels: parsed[id].completedLevels || [],
            xp: parsed[id].xp || 0
          });
        }
      }
    } catch (err) {
      // Run silently
    }
  }, [id]);

  // Fetch Firebase Data (Run only once per ID)
  useEffect(() => {
    let isMounted = true;
    
    const fetchRoadmapData = async () => {
      try {
        const fetchedSkill = await getSkillById(id);
        if (fetchedSkill && isMounted) {
          setSkill(fetchedSkill);
        }

        const fetchedStages = await getRoadmapStages(id);
        const safeData = fetchedStages?.length ? fetchedStages : DEMO_LEVELS;

        if (safeData === DEMO_LEVELS) {
          if (isMounted) setBaseLevels(DEMO_LEVELS);
        } else {
          const newLevels: LevelData[] = [];
          for (let i = 0; i < safeData.length; i++) {
            const stage = safeData[i] as Exclude<typeof safeData[0], LevelData>; // Cast to true RoadmapStage
            const rawTasks = await getTasksByIds(stage.tasks);
            newLevels.push({
              id: stage.id,
              title: `Level ${i + 1}: ${stage.title}`,
              description: `Complete tasks to master ${stage.title}`,
              tasks: rawTasks.map((t: any) => ({ ...t, completed: false })), // EnrichedTask baseline
              project: { title: 'Level Capstone Project', completed: false },
              status: 'locked'
            });
          }
          if (newLevels.length === 0 && isMounted) {
             setBaseLevels(DEMO_LEVELS);
          } else if (isMounted) {
             setBaseLevels(newLevels);
          }
        }
      } catch (err) {
        if (isMounted) {
          setBaseLevels(DEMO_LEVELS);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchRoadmapData();

    return () => { isMounted = false; };
  }, [id]);

  // Derived Merged Data
  const enrichedLevels = useMemo(() => {
    let previousLevelCompleted = true; // Level 1 is unlocked initially

    return baseLevels.map((lvl) => {
      const isLevelAlreadyCompleted = progress.completedLevels.includes(lvl.id);
      
      const hydratedTasks = lvl.tasks.map(t => ({
        ...t,
        completed: progress.completedTasks.includes(t.id)
      }));

      const allTasksCompleted = hydratedTasks.length > 0 && hydratedTasks.every(t => t.completed);
      
      let status: 'completed' | 'in-progress' | 'locked' = 'locked';
      if (allTasksCompleted || isLevelAlreadyCompleted) {
        status = 'completed';
      } else if (previousLevelCompleted) {
        status = 'in-progress';
      }

      previousLevelCompleted = (status === 'completed');

      return {
        ...lvl,
        tasks: hydratedTasks,
        project: {
          ...lvl.project,
          completed: status === 'completed'
        },
        status
      };
    });
  }, [baseLevels, progress]);

  const allMergedTasks = useMemo(() => enrichedLevels.flatMap(l => l.tasks), [enrichedLevels]);
  const progressPercent = useMemo(() => {
    if (enrichedLevels.length === 0) return 0;
    const completedLevelsCount = enrichedLevels.filter(l => l.status === 'completed').length;
    return Math.round((completedLevelsCount / enrichedLevels.length) * 100);
  }, [enrichedLevels]);

  const totalXP = progress.xp;

  // Completion Handler
  const handleCompleteTask = useCallback((taskId: string, levelId: string) => {
    if (isMarking || progress.completedTasks.includes(taskId)) return;
    setIsMarking(true);
    
    requestAnimationFrame(() => {
      setProgress(prev => {
        const newTasks = [...prev.completedTasks, taskId];
        let newXp = prev.xp + 10;
        const newLevels = [...prev.completedLevels];

        const targetLevel = baseLevels.find(l => l.id === levelId);
        let isLevelJustCompleted = false;

        if (targetLevel) {
          const allTasksForLevel = targetLevel.tasks.map(t => t.id);
          const isNowCompleted = allTasksForLevel.length > 0 && allTasksForLevel.every(id => newTasks.includes(id) || id === taskId);
          
          if (isNowCompleted && !newLevels.includes(levelId)) {
            newLevels.push(levelId);
            newXp += 50; // XP bonus for level complete
            isLevelJustCompleted = true;
          }
        }

        const newState = {
          completedTasks: newTasks,
          completedLevels: newLevels,
          xp: newXp
        };

        try {
          const stored = localStorage.getItem('roadmap_progress');
          let globalData: GlobalProgress = {};
          if (stored) {
            globalData = JSON.parse(stored);
          }
          globalData[id] = newState;
          localStorage.setItem('roadmap_progress', JSON.stringify(globalData));
        } catch (err) {}

        setRewardPopup(isLevelJustCompleted ? 60 : 10);
        setTimeout(() => setRewardPopup(null), 3000);

        setIsMarking(false);
        return newState;
      });
    });
  }, [baseLevels, id, progress.completedTasks, isMarking]);

  // STEP 11 — LOADING STATE
  if (loading) {
    return (
      <ProtectedRoute>
        <div className="pb-24 animate-pulse px-6 pt-10 max-w-6xl mx-auto">
          <div className="bg-gray-200 rounded-[2.5rem] mb-10 h-48 w-full border border-gray-100"></div>
          <div className="bg-gray-200 rounded-[2.5rem] mb-10 h-64 w-full border border-gray-100"></div>
          <div className="bg-gray-200 rounded-[2.5rem] h-96 w-full border border-gray-100"></div>
        </div>
      </ProtectedRoute>
    );
  }

  // Final Safely Rendered UI (No hooks inside loops)
  return (
    <ProtectedRoute>
      <div className="pb-24 max-w-6xl mx-auto px-6">
        
        {/* Reward Popup */}
        <AnimatePresence>
          {rewardPopup && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -50 }}
              className="fixed bottom-10 right-10 bg-green-500 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-2xl z-50"
            >
              <Trophy className="w-5 h-5" />
              +{rewardPopup} Skill Points!
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header Section */}
        <div className="p-8 rounded-[2.5rem] mt-10 mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden backdrop-blur-none bg-[#FFFFFF] border opacity-100 shadow-sm">
          <div className="relative z-10 w-full flex-1">
            <Link href="/skills" className="inline-flex items-center gap-2 text-[#475569] hover:text-[#0F172A] transition-colors mb-4 text-sm font-bold bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
              <ArrowLeft className="w-4 h-4" />
              Back to Skills
            </Link>
            <h1 className="text-3xl md:text-5xl font-extrabold flex items-center gap-4 text-[#0F172A] tracking-tight">
              {skill ? skill.name : 'Skill'} Curriculum
            </h1>
            <p className="text-[#475569] mt-3 text-lg font-medium max-w-2xl">
              Complete each level's tasks and the final project milestone to advance.
            </p>
          </div>
          
          <div className="bg-gray-50 border border-gray-100 shadow-sm px-8 py-6 rounded-[2rem] flex flex-col w-full md:w-80 relative z-10">
            <div className="flex justify-between items-end mb-3">
              <p className="text-sm font-bold text-[#475569] uppercase tracking-widest">Global XP Tracker</p>
              <p className="text-3xl font-black text-amber-500 flex items-center gap-1"><Star className="w-6 h-6 fill-amber-500" />{totalXP}</p>
            </div>
            <div className="flex justify-between items-end mb-3 mt-4">
              <p className="text-sm font-bold text-[#475569] uppercase tracking-widest">Level Progress</p>
              <p className="text-3xl font-black text-primary-600">{progressPercent}%</p>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mt-1">
              <div 
                className="h-full bg-primary-500 rounded-full transition-all duration-1000" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs font-bold text-[#475569] mt-3 text-right">{progress.completedLevels.length} of {enrichedLevels.length} Levels</p>
          </div>
        </div>

        {/* Levels List */}
        <div className="space-y-8">
          {enrichedLevels.map(level => {
            // Evaluated status from useMemo above ensures zero conditional hook leaks
            const isCompleted = level.status === 'completed';
            const isActive = level.status === 'in-progress';
            const isLocked = level.status === 'locked';

            let borderColor = 'border-gray-200';
            let bgColor = 'bg-white';
            let headerBg = 'bg-gray-50';
            let titleColor = 'text-[#0F172A]';

            if (isCompleted) {
              borderColor = 'border-green-200';
              headerBg = 'bg-green-50';
              titleColor = 'text-green-800';
            } else if (isActive) {
              borderColor = 'border-primary-200';
              headerBg = 'bg-primary-50';
              titleColor = 'text-primary-800';
              bgColor = 'bg-white shadow-[0_0_20px_rgba(99,102,241,0.1)]';
            } else if (isLocked) {
              bgColor = 'bg-gray-50 opacity-80';
              titleColor = 'text-gray-500';
            }

            return (
              <div key={level.id} className={`rounded-3xl border overflow-hidden transition-all duration-300 ${borderColor} ${bgColor}`}>
                {/* Level Header */}
                <div className={`p-6 border-b ${borderColor} ${headerBg} flex items-center justify-between`}>
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      {isCompleted ? <CheckCircle2 className="w-8 h-8 text-green-500" /> : 
                       isLocked ? <Lock className="w-8 h-8 text-gray-400" /> : 
                       <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center animate-pulse"><div className="w-3 h-3 bg-primary-500 rounded-full" /></div>}
                    </div>
                    <div>
                      <h2 className={`text-2xl font-bold tracking-tight ${titleColor}`}>{level.title}</h2>
                      <p className="text-sm text-[#475569] font-medium mt-1 pr-4">{level.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:block text-xs font-bold uppercase tracking-wider text-[#475569] bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100">
                    {level.status}
                  </div>
                </div>

                {/* Level Content */}
                {(!isLocked) && (
                  <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8">
                    
                    {/* Tasks List */}
                    <div className="flex-1">
                      <h3 className="text-xs font-bold text-[#475569] uppercase tracking-widest mb-4 flex items-center gap-2">
                        <FileText className="w-4 h-4" /> Tasks
                      </h3>
                      <div className="space-y-3">
                        {level.tasks.map(task => (
                          <div key={task.id} className={`flex items-start gap-4 p-4 border rounded-2xl transition-colors ${task.completed ? 'bg-green-50 border-green-100' : 'bg-gray-50/50 border-gray-100 hover:bg-gray-50'}`}>
                            <button 
                              onClick={() => handleCompleteTask(task.id, level.id)}
                              disabled={task.completed || isMarking}
                              className={`shrink-0 mt-0.5 transition-colors ${task.completed ? 'text-green-500 cursor-default' : 'text-gray-300 hover:text-primary-500 cursor-pointer'}`}
                            >
                              {task.completed ? <CheckSquare className="w-6 h-6" /> : <Square className="w-6 h-6" />}
                            </button>
                            <div className="flex-1">
                              <h4 className={`font-bold ${task.completed ? 'text-gray-500 line-through' : 'text-[#0F172A]'}`}>{task.title}</h4>
                              <p className="text-sm text-[#475569] mt-1 line-clamp-2">{task.description}</p>
                            </div>
                            <div className="shrink-0 flex flex-col items-end gap-2">
                              {task.resourceLink && task.resourceLink !== '#' && (
                                <a href={task.resourceLink} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded flex items-center gap-1 hover:bg-primary-100 transition-colors">
                                  {task.resourceType === 'video' ? <PlayCircle className="w-3 h-3" /> : <LinkIcon className="w-3 h-3" />}
                                  View
                                </a>
                              )}
                              <span className="text-xs font-bold flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded">
                                <Star className="w-3 h-3" /> 10 XP
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Level Project */}
                    <div className="md:w-1/3 shrink-0 flex flex-col">
                      <h3 className="text-xs font-bold text-[#475569] uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Target className="w-4 h-4" /> Level Milestone
                      </h3>
                      <div className={`p-6 rounded-2xl border flex-1 flex flex-col justify-center items-center text-center transition-colors ${level.project.completed ? 'bg-green-50 border-green-200' : 'bg-primary-50 border-primary-200'}`}>
                        <div className={`w-12 h-12 rounded-full mb-4 flex items-center justify-center shadow-sm ${level.project.completed ? 'bg-green-100 text-green-600' : 'bg-primary-100 text-primary-600'}`}>
                          {level.project.completed ? <CheckCircle2 className="w-6 h-6" /> : <Trophy className="w-6 h-6" />}
                        </div>
                        <p className="text-xs font-bold text-[#475569] uppercase tracking-widest mb-1">Level Project</p>
                        <h4 className={`text-xl font-bold px-2 ${level.project.completed ? 'text-green-800' : 'text-primary-900'}`}>{level.project.title}</h4>
                        {!level.project.completed && isActive && (
                           <Link href="/projects/upload" className="mt-6 text-sm font-bold bg-primary-600 text-white px-4 py-2 rounded-xl shadow-sm hover:bg-primary-700 transition-colors">
                             Submit Project
                           </Link>
                        )}
                        {level.project.completed && (
                           <>
                           <span className="mt-4 text-sm font-bold text-green-600 bg-green-100 px-3 py-1 rounded-full">Completed & Verified</span>
                           <span className="text-xs font-bold flex items-center gap-1 text-amber-600 mt-2">
                              <Star className="w-3 h-3" /> +50 XP Bonus
                           </span>
                           </>
                        )}
                      </div>
                    </div>

                  </div>
                )}

                {/* Locked Level Placeholder */}
                {isLocked && (
                  <div className="p-8 text-center bg-gray-50 flex flex-col items-center justify-center h-40">
                    <p className="text-[#475569] font-medium">Complete previous levels to unlock this curriculum.</p>
                  </div>
                )}

              </div>
            );
          })}
        </div>
      </div>
    </ProtectedRoute>
  );
}
