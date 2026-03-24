'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { MessageSquare, Heart, MessageCircle, Share2, Flame, TrendingUp } from 'lucide-react';

const MOCK_POSTS = [
  {
    id: '1',
    author: 'Alex J.',
    avatar: 'https://i.pravatar.cc/150?u=alex',
    skillCategory: 'Video Editing',
    title: 'How do you handle color grading LOG footage efficiently?',
    message: 'I am struggling to keep skin tones natural when grading S-Log3. Does anyone have a preferred LUT or workflow they use before matching shots? Any advice from the mentor would be great.',
    likes: 42,
    comments: 12,
    timeAgo: '2h ago'
  },
  {
    id: '2',
    author: 'Samira Ali',
    avatar: 'https://i.pravatar.cc/150?u=samira',
    skillCategory: 'Graphic Designing',
    title: 'My submission for Task 3: Brand Identity Prototype',
    message: 'Hey everyone, I just uploaded my recent project for the Graphic Design roadmap. I tried going for a brutalist aesthetic but not sure if the typography is legible enough. Feedback appreciated!',
    likes: 128,
    comments: 34,
    timeAgo: '5h ago'
  },
  {
    id: '3',
    author: 'Dev Sharma',
    avatar: 'https://i.pravatar.cc/150?u=dev',
    skillCategory: 'Full Stack Dev',
    title: 'Next.js App Router vs Pages Router for dashboard?',
    message: 'I am at stage 2 of the roadmap. The tutorial uses Pages router but I want to use App router. Will I miss out on any specific concepts if I diverge here?',
    likes: 15,
    comments: 8,
    timeAgo: '1d ago'
  }
];

const CATEGORIES = ['All', 'Video Editing', 'Graphic Designing', 'Full Stack Dev', 'Soft Skills'];

export default function CommunityPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = activeCategory === 'All' 
    ? MOCK_POSTS 
    : MOCK_POSTS.filter(p => p.skillCategory === activeCategory);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background text-gray-900 selection:bg-primary-200">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-8">
          
          {/* Main Feed */}
          <div className="flex-1">
            <h1 className="text-4xl font-extrabold mb-2 text-gray-900">Community Discussions</h1>
            <p className="text-gray-500 mb-8 font-medium">Connect with peers, share your projects, and ask for help.</p>

            {/* Category Tabs */}
            <div className="flex overflow-x-auto pb-4 mb-6 gap-2 no-scrollbar">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-bold transition-all shadow-sm ${
                    activeCategory === cat 
                    ? 'bg-gray-900 text-white' 
                    : 'bg-white border border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Posts */}
            <div className="space-y-6">
              {filteredPosts.map(post => (
                <div key={post.id} className="glass-card p-6 hover:border-primary-300 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full border border-gray-200 shadow-sm" />
                    <div>
                      <p className="font-bold text-gray-900">{post.author}</p>
                      <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                        <span>{post.timeAgo}</span>
                        <span>•</span>
                        <span className="text-primary-600">{post.skillCategory}</span>
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-black mb-2 text-gray-900 leading-tight">{post.title}</h3>
                  <p className="text-gray-700 leading-relaxed mb-6 font-medium">
                    {post.message}
                  </p>

                  <div className="flex items-center gap-6 border-t border-gray-100 pt-4 text-sm text-gray-500 font-bold">
                    <button className="flex items-center gap-2 hover:text-red-500 transition-colors">
                      <Heart className="w-5 h-5" />
                      {post.likes}
                    </button>
                    <button className="flex items-center gap-2 hover:text-primary-500 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                      {post.comments} Comments
                    </button>
                    <button className="flex items-center gap-2 hover:text-gray-900 transition-colors ml-auto">
                      <Share2 className="w-5 h-5" />
                      Share
                    </button>
                  </div>
                </div>
              ))}
              
              {filteredPosts.length === 0 && (
                <div className="text-center py-20 bg-white border border-gray-200 shadow-sm rounded-3xl border-dashed">
                  <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2 text-gray-900">No discussions yet</h3>
                  <p className="text-gray-500 font-medium">Be the first to start a topic in {activeCategory}.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-80 shrink-0 space-y-6">
            <button className="w-full btn-primary py-4 shadow-lg flex items-center justify-center gap-2">
              <MessageSquare className="w-5 h-5" />
              New Discussion
            </button>

            <div className="glass-card p-6">
              <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
                <TrendingUp className="w-5 h-5 text-green-500" />
                Trending Topics
              </h3>
              <div className="space-y-3 pt-1">
                <a href="#" className="block hover:bg-gray-50 p-2 -mx-2 rounded-xl transition-colors border border-transparent hover:border-gray-100">
                  <p className="text-sm font-bold text-gray-900 mb-1 leading-snug">Portfolio Reviews Vol. 4</p>
                  <p className="text-xs font-semibold text-gray-500">124 replies</p>
                </a>
                <a href="#" className="block hover:bg-gray-50 p-2 -mx-2 rounded-xl transition-colors border border-transparent hover:border-gray-100">
                  <p className="text-sm font-bold text-gray-900 mb-1 leading-snug">Figma Auto-layout Tricks</p>
                  <p className="text-xs font-semibold text-gray-500">89 replies</p>
                </a>
                <a href="#" className="block hover:bg-gray-50 p-2 -mx-2 rounded-xl transition-colors border border-transparent hover:border-gray-100">
                  <p className="text-sm font-bold text-gray-900 mb-1 leading-snug">Mentor AMA: Himansh Joshi</p>
                  <div className="flex items-center gap-1 mt-1 text-xs font-bold text-red-500 tracking-wider">
                    <Flame className="w-3 h-3" />
                    LIVE NOW
                  </div>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </ProtectedRoute>
  );
}
