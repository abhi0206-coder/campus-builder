'use client';

import { use, useEffect, useState } from 'react';
import { getTasksByIds, markTaskCompleted, getSkillById } from '@/lib/firebase/firestore';
import { useAuth } from '@/hooks/useAuth';
import { Task, Skill } from '@/types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, ArrowLeft, Trophy, PlayCircle, FileText, ExternalLink } from 'lucide-react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

export default function TaskPage({ params }: { params: Promise<{ id: string, taskId: string }> }) {
  const { id: skillId, taskId } = use(params);
  const { userData } = useAuth();
  const router = useRouter();
  
  const [task, setTask] = useState<Task | null>(null);
  const [skill, setSkill] = useState<Skill | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMarking, setIsMarking] = useState(false);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const [fetchedTasks, fetchedSkill] = await Promise.all([
          getTasksByIds([taskId]),
          getSkillById(skillId)
        ]);
        
        if (fetchedTasks.length > 0) setTask(fetchedTasks[0]);
        if (fetchedSkill) setSkill(fetchedSkill);
      } catch (error) {
        console.error('Error fetching task details:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTask();
  }, [skillId, taskId]);

  const isCompleted = userData?.completedTasks?.includes(taskId) || false;

  const handleComplete = async () => {
    if (!userData || !task || isCompleted) return;
    setIsMarking(true);
    try {
      await markTaskCompleted(userData.id, task.id, task.pointsReward);
      // Wait a moment then redirect back to roadmap
      setTimeout(() => {
        router.push(`/skills/${skillId}/roadmap`);
      }, 1500);
    } catch (error) {
      console.error('Error marking task as complete:', error);
      setIsMarking(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-white">
        Task not found.
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background text-white selection:bg-primary-500/30 font-sans pb-24">
        
        {/* Header Section */}
        <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/10">
          <div className="max-w-4xl mx-auto px-6 py-6">
            <Link href={`/skills/${skillId}/roadmap`} className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4 text-sm font-medium">
              <ArrowLeft className="w-4 h-4" />
              Back to Roadmap
            </Link>
            
            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
              <div className="w-full">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-bold uppercase tracking-wider text-gray-400 border border-white/10">
                    {skill?.name}
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-secondary-400/10 text-secondary-400 text-xs font-bold uppercase rounded-lg border border-secondary-400/20">
                    <Trophy className="w-3.5 h-3.5" />
                    +{task.pointsReward} XP
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold">{task.title}</h1>
              </div>
            </div>
          </div>
        </div>

        {/* Resource Area */}
        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10 text-center relative overflow-hidden mb-10">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary-500/10 blur-[100px] rounded-full pointer-events-none" />
            
            <h2 className="text-2xl font-bold mb-4 flex items-center justify-center gap-3">
              {task.resourceType === 'video' ? <PlayCircle className="w-8 h-8 text-primary-400" /> : task.resourceType === 'article' ? <FileText className="w-8 h-8 text-primary-400" /> : <ExternalLink className="w-8 h-8 text-primary-400" />}
              Learning Resource
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-10">
              {task.description}
            </p>

            {task.resourceType === 'video' ? (
              <div className="relative aspect-video rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl bg-black">
                <iframe 
                  className="w-full h-full"
                  src={task.resourceLink} 
                  title={task.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <div className="bg-black/50 border border-white/10 p-8 rounded-2xl flex flex-col items-center justify-center">
                <p className="text-gray-400 mb-6">This task links to an external article or practice file.</p>
                <a 
                  href={task.resourceLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white text-black px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors shadow-xl"
                >
                  Open Resource
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            )}
          </div>

          {/* Action Area */}
          <div className="flex justify-center border-t border-white/10 pt-10">
            {isCompleted ? (
              <div className="flex flex-col items-center gap-4 bg-green-500/10 border border-green-500/30 px-10 py-8 rounded-3xl animate-in zoom-in duration-500 w-full max-w-md">
                <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.5)]">
                  <CheckCircle2 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-green-400">Task Completed!</h3>
                <p className="text-green-500/80 text-sm">You earned {task.pointsReward} XP for this task.</p>
              </div>
            ) : (
              <button
                onClick={handleComplete}
                disabled={isMarking}
                className="w-full max-w-md bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 text-white px-10 py-6 rounded-2xl font-bold text-xl transition-all shadow-[0_0_40px_rgba(99,102,241,0.3)] hover:shadow-[0_0_60px_rgba(99,102,241,0.5)] flex items-center justify-center gap-3 active:scale-95"
              >
                {isMarking ? (
                  <div className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Mark as Completed
                    <CheckCircle2 className="w-6 h-6" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

      </div>
    </ProtectedRoute>
  );
}
