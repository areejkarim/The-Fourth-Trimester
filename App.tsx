
import React, { useState, useEffect } from 'react';
import { PostpartumState, MotherProfile, CheckIn, CommunityPost, AIAdvice, MeetupEvent } from './types';
import { analyzePostpartumHealth } from './services/geminiService';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import Community from './components/Community';
import MedicalHub from './components/MedicalHub';
import { Heart, Home, Users, Clipboard } from 'lucide-react';

const INITIAL_STATE: PostpartumState = {
  profile: null,
  checkIns: [],
  streak: 0,
  communityPosts: [
    { id: '1', author: 'Sarah J.', location: 'Brooklyn, NY', content: 'The Fourth Trimester has been so helpful. My iron levels are finally up thanks to those smoothie recipes! 🥤', timestamp: '2h ago', category: 'Win', likes: 14 },
    { id: '2', author: 'Maria L.', location: 'Queens, NY', content: 'Anyone free for a walk in Prospect Park tomorrow morning? My 3-month-old needs some fresh air! 🌳', timestamp: '5h ago', category: 'Meetup', likes: 8 }
  ],
  meetups: [
    { id: 'm1', placeName: 'Prospect Park', placeType: 'Park', address: '95 Prospect Park West', date: 'Oct 25', time: '10:00 AM', hostName: 'Maria L.', attendeesCount: 2 }
  ]
};

const NestedHeartLogo = ({ size = 24 }: { size?: number }) => (
  <div className="relative flex items-center justify-center">
    <Heart size={size} className="text-[#FFB6C1]" fill="#FFB6C1" />
    <div className="absolute">
      <Heart size={size * 0.5} className="text-white" fill="white" />
    </div>
  </div>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'village' | 'records'>('home');
  const [state, setState] = useState<PostpartumState>(() => {
    const saved = localStorage.getItem('fourth_trimester_data');
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });

  const [aiAdvice, setAiAdvice] = useState<AIAdvice | null>(null);
  const [isAnalysing, setIsAnalysing] = useState(false);

  useEffect(() => {
    localStorage.setItem('fourth_trimester_data', JSON.stringify(state));
    if (state.profile && state.checkIns.length > 0) {
      triggerAnalysis();
    }
  }, [state.checkIns, state.profile]);

  const triggerAnalysis = async () => {
    if (!state.profile || state.checkIns.length === 0) return;
    setIsAnalysing(true);
    try {
      const advice = await analyzePostpartumHealth(state.profile, state.checkIns);
      setAiAdvice(advice);
    } catch (e) {
      console.error("Analysis Error", e);
    } finally {
      setIsAnalysing(false);
    }
  };

  const handleOnboarding = (profile: MotherProfile) => {
    setState(prev => ({ ...prev, profile }));
  };

  const handleCheckIn = (checkIn: CheckIn) => {
    const newCheckIns = [...state.checkIns, checkIn];
    let newStreak = 1;
    if (state.checkIns.length > 0) {
      const last = new Date(state.checkIns[state.checkIns.length - 1].date);
      const current = new Date(checkIn.date);
      const diff = (current.getTime() - last.getTime()) / (1000 * 3600 * 24);
      newStreak = diff <= 1.5 ? state.streak + 1 : 1;
    }
    setState(prev => ({ ...prev, checkIns: newCheckIns, streak: newStreak }));
  };

  const handleAddMeetup = (meetup: MeetupEvent) => {
    setState(prev => ({ ...prev, meetups: [meetup, ...prev.meetups] }));
  };

  if (!state.profile) {
    return <Onboarding onComplete={handleOnboarding} />;
  }

  return (
    <div className="min-h-screen bg-[#FFFEF9] flex flex-col pb-24">
      <header className="bg-white/90 backdrop-blur-md border-b border-[#FFE4E1] sticky top-0 z-50">
        <div className="max-w-xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <NestedHeartLogo size={32} />
            <h1 className="text-xl font-bold text-[#5D4037]">the fourth trimester</h1>
          </div>
          <div className="bg-[#FFF4BD] px-4 py-1.5 rounded-full border border-[#FFE082]">
            <span className="text-[10px] font-bold text-[#795548] tracking-widest uppercase">🔥 Streak: {state.streak}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-xl w-full mx-auto px-6 py-6 overflow-x-hidden">
        {activeTab === 'home' && (
          <Dashboard 
            state={state} 
            onCheckIn={handleCheckIn} 
            aiAdvice={aiAdvice}
            isAnalysing={isAnalysing}
          />
        )}
        {activeTab === 'village' && (
          <Community 
            posts={state.communityPosts} 
            meetups={state.meetups} 
            location={state.profile.location} 
            userName={state.profile.name}
            onAddMeetup={handleAddMeetup}
          />
        )}
        {activeTab === 'records' && (
          <MedicalHub 
            profile={state.profile} 
            onUpdate={(p) => setState(prev => ({ ...prev, profile: p }))} 
          />
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#FFE4E1] px-6 py-5 flex justify-around items-center z-50 shadow-[0_-10px_20px_-15px_rgba(255,182,193,0.1)]">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'home' ? 'text-[#FFB6C1] scale-110' : 'text-[#D1C4C4]'}`}
        >
          <Home size={26} strokeWidth={activeTab === 'home' ? 3 : 2} />
          <span className="text-[9px] font-bold uppercase tracking-[0.2em]">Home</span>
        </button>
        <button 
          onClick={() => setActiveTab('village')}
          className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'village' ? 'text-[#FFB6C1] scale-110' : 'text-[#D1C4C4]'}`}
        >
          <Users size={26} strokeWidth={activeTab === 'village' ? 3 : 2} />
          <span className="text-[9px] font-bold uppercase tracking-[0.2em]">Village</span>
        </button>
        <button 
          onClick={() => setActiveTab('records')}
          className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'records' ? 'text-[#FFB6C1] scale-110' : 'text-[#D1C4C4]'}`}
        >
          <Clipboard size={26} strokeWidth={activeTab === 'records' ? 3 : 2} />
          <span className="text-[9px] font-bold uppercase tracking-[0.2em]">Medical</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
