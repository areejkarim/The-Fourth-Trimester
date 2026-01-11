
import React, { useState } from 'react';
import { PostpartumState, CheckIn, AIAdvice } from '../types';
import Button from './ui/Button';
import { Sparkles, Activity, AlertCircle, CheckCircle2, Droplets, Thermometer, Smile, Heart, Zap, Soup, Info, Flame } from 'lucide-react';

interface Props {
  state: PostpartumState;
  onCheckIn: (checkIn: CheckIn) => void;
  aiAdvice: AIAdvice | null;
  isAnalysing: boolean;
}

interface DashboardProps {
  state: PostpartumState;
  onCheckIn: (checkIn: CheckIn) => void;
  aiAdvice: AIAdvice | null;
  isAnalysing: boolean;
}

const Dashboard: React.FC<Props> = ({ state, onCheckIn, aiAdvice, isAnalysing }) => {
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [formData, setFormData] = useState<Partial<CheckIn>>({
    mood: 3, pain: 1, nausea: 1, swelling: false, fatigue: 3, milkSupply: 'Moderate'
  });

  const hasCheckedInToday = state.checkIns.some(c => c.date === new Date().toISOString().split('T')[0]);

  const handleSubmit = () => {
    const checkIn: CheckIn = {
      ...formData as CheckIn,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0]
    };
    onCheckIn(checkIn);
    setShowCheckIn(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Recovery Bloom Header */}
      <section className="bg-gradient-to-br from-[#FFF4BD] via-[#FFF0F3] to-[#FFD1DC] rounded-[40px] p-8 text-[#5D4037] relative overflow-hidden shadow-xl shadow-pink-50/50 border border-white">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#FF80AB]">The Fourth Trimester</span>
          </div>
          <h2 className="text-3xl font-bold">Hello, {state.profile?.name}</h2>
          <p className="mt-2 text-[#8D6E63] font-medium italic pr-12 text-sm">
            {aiAdvice?.affirmation ? `"${aiAdvice.affirmation}"` : "You are doing an incredible job nurturing new life."}
          </p>
          
          <div className="mt-10 flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center shadow-lg border-4 border-white">
                <span className="text-3xl font-black text-[#FFB6C1]">{state.streak}</span>
              </div>
              <div className="absolute -top-2 -right-2 bg-[#FF80AB] p-2 rounded-full shadow-md animate-bounce border-2 border-white">
                <Flame size={16} className="text-white" fill="white" />

              
                {/* Sources / Evidence (RAG Grounding) */}
{aiAdvice.sources && aiAdvice.sources.length > 0 && (
  <div className="bg-[#FDF8F9] p-5 rounded-[24px] border border-[#FFE4E1]">
    <h4 className="text-[10px] font-black uppercase tracking-widest text-[#BCAAA4] mb-3 flex items-center gap-2">
      <Info size={14} /> Sources & Evidence
    </h4>
    <ul className="space-y-2 text-xs">
      {aiAdvice.sources.map((url, i) => (
        <li key={i}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FF80AB] underline hover:text-[#D81B60] transition-colors"
          >
            View medical reference
          </a>
        </li>
      ))}
    </ul>
  </div>
)}

              </div>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-[#BCAAA4]">Daily Streak</p>
              <p className="text-lg font-bold text-[#5D4037]">Your light is shining!</p>
              <p className="text-xs text-[#8D6E63] mt-1">Check in daily to build your recovery map.</p>
            </div>
          </div>
        </div>
        
        {/* Decorative Nested Hearts Background */}
        <div className="absolute -right-16 -bottom-16 opacity-10 pointer-events-none rotate-12">
           <div className="relative">
             <Heart size={280} fill="currentColor" className="text-[#FF80AB]" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Heart size={140} fill="white" />
             </div>
           </div>
        </div>
      </section>

      {!hasCheckedInToday && !showCheckIn && (
        <button 
          onClick={() => setShowCheckIn(true)}
          className="w-full bg-[#FFD1DC] text-[#D81B60] py-5 rounded-[24px] font-black flex items-center justify-center gap-3 shadow-lg shadow-pink-100 hover:scale-[1.02] active:scale-[0.98] transition-all border-b-4 border-[#F48FB1]"
        >
          <Zap size={20} fill="currentColor" /> TODAY'S CHECK-IN
        </button>
      )}

      {showCheckIn && (
        <section className="bg-white rounded-[32px] p-8 border border-[#FFE4E1] shadow-2xl space-y-8 animate-in zoom-in-95 duration-300">
          <div className="flex justify-between items-center">
            <h3 className="text-2xl font-bold">Daily Pulse</h3>
            <button onClick={() => setShowCheckIn(false)} className="text-[#BCAAA4] text-xs font-bold uppercase tracking-widest hover:text-[#FFB6C1]">Dismiss</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-[#BCAAA4] mb-3 block">Happiness (1-5)</label>
                <div className="flex justify-between px-1">
                  {[1,2,3,4,5].map(n => (
                    <button 
                      key={n}
                      onClick={() => setFormData({...formData, mood: n})}
                      className={`w-11 h-11 rounded-2xl border-2 transition-all font-bold ${formData.mood === n ? 'bg-[#FFD1DC] border-[#FFD1DC] text-white shadow-md' : 'border-[#FDF8F9] bg-[#FDF8F9] text-[#BCAAA4] hover:border-[#FFD1DC]'}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-[#BCAAA4] mb-3 block">Comfort Level (Pain)</label>
                <input type="range" min="1" max="5" className="w-full h-2 bg-[#FFF0F3] rounded-lg appearance-none cursor-pointer accent-[#FFB6C1]" onChange={e => setFormData({...formData, pain: parseInt(e.target.value)})}/>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-[#BCAAA4] mb-3 block">Nausea</label>
                <input type="range" min="1" max="5" className="w-full h-2 bg-[#FFF0F3] rounded-lg appearance-none cursor-pointer accent-[#FFB6C1]" onChange={e => setFormData({...formData, nausea: parseInt(e.target.value)})}/>
              </div>
            </div>
            <div className="space-y-6">
               <div className="flex items-center justify-between bg-[#FFF9FB] p-5 rounded-3xl border border-[#FFE4E1]">
                 <label className="text-sm font-bold flex items-center gap-2 text-[#5D4037]"><Thermometer size={18} className="text-[#FFB6C1]" /> New Swelling?</label>
                 <input type="checkbox" className="w-6 h-6 rounded-lg accent-[#FFB6C1] cursor-pointer" checked={formData.swelling} onChange={e => setFormData({...formData, swelling: e.target.checked})}/>
               </div>
               <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-[#BCAAA4] mb-3 block">Fatigue</label>
                <input type="range" min="1" max="5" className="w-full h-2 bg-[#FFF0F3] rounded-lg appearance-none cursor-pointer accent-[#FFB6C1]" onChange={e => setFormData({...formData, fatigue: parseInt(e.target.value)})}/>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-[#BCAAA4] mb-3 block">Milk Supply</label>
                <select 
                  className="w-full bg-[#FFF9FB] rounded-2xl px-5 py-4 text-sm font-bold border border-[#FFE4E1] focus:ring-2 focus:ring-[#FFB6C1] outline-none" 
                  value={formData.milkSupply}
                  onChange={e => setFormData({...formData, milkSupply: e.target.value as any})}
                >
                  <option value="Moderate">Moderate</option>
                  <option value="Good">Good</option>
                  <option value="Low">Low</option>
                  <option value="Oversupply">Oversupply</option>
                  <option value="Not Breastfeeding">Not Breastfeeding</option>
                </select>
              </div>
              <Button onClick={handleSubmit} className="w-full bg-[#FFD1DC] text-[#D81B60] rounded-2xl py-5 mt-4 font-black text-sm transition-all border-b-4 border-[#F48FB1]">SAVE & ANALYZE</Button>
            </div>
          </div>
        </section>
      )}

      {/* AI Wellness Insight Section */}
      <section className="bg-white rounded-[40px] p-8 border border-[#FFE4E1] shadow-lg shadow-pink-50/50 overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3 text-[#FF80AB]">
            <Sparkles size={24} />
            <h3 className="font-bold text-xl">Wellness Insight</h3>
          </div>
          {isAnalysing && <div className="h-4 w-4 rounded-full bg-[#FFD1DC] animate-ping"></div>}
        </div>

        {aiAdvice ? (
          <div className="space-y-8">
            <p className="text-[#5D4037] leading-relaxed text-sm font-medium">{aiAdvice.summary}</p>
            
            <div className="bg-[#FFFDF0] p-6 rounded-[32px] border border-[#FFE082]">
              <div className="flex items-center gap-2 text-[#FBC02D] mb-3 font-black text-xs uppercase tracking-widest">
                <Info size={16}/> Health Insight
              </div>
              <p className="text-[#795548] text-sm leading-relaxed font-semibold italic">{aiAdvice.healthInsight}</p>
            </div>

            {aiAdvice.recipes.length > 0 && (
              <div className="space-y-5">
                <h4 className="font-black text-xs flex items-center gap-2 text-[#BCAAA4] uppercase tracking-[0.2em]"><Soup size={18} className="text-[#FFB6C1]"/> Super-Easy Recovery Fuel</h4>
                <div className="grid grid-cols-1 gap-4">
                  {aiAdvice.recipes.map((recipe, i) => (
                    <div key={i} className="bg-[#FFF0F3] p-6 rounded-[32px] border border-[#FFE4E1] group transition-all hover:bg-[#FFD1DC]/10">
                      <h5 className="font-black text-[#D81B60] mb-2">{recipe.name}</h5>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {recipe.ingredients.map((ing, idx) => (
                          <span key={idx} className="bg-white/80 px-3 py-1 rounded-full text-[10px] font-bold text-[#FF80AB] border border-pink-100">{ing}</span>
                        ))}
                      </div>
                      <p className="text-xs text-[#8D6E63] leading-relaxed italic">"{recipe.instructions}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aiAdvice.selfCareTips.map((tip, i) => (
                <div key={i} className="flex items-start gap-3 bg-[#FDF8F9] p-5 rounded-[24px] border border-[#FFE4E1]">
                  <CheckCircle2 size={18} className="text-[#FFB6C1] shrink-0 mt-0.5" />
                  <span className="text-sm font-bold text-[#5D4037]">{tip}</span>
                </div>
              ))}
            </div>

            {aiAdvice.concerns.length > 0 && (
              <div className="bg-[#FFF0F0] p-5 rounded-[24px] border border-[#FFCDD2]">
                <h4 className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-2 flex items-center gap-2"><AlertCircle size={16}/> Medical Attention</h4>
                <ul className="text-xs text-red-700 space-y-2 font-medium">
                  {aiAdvice.concerns.map((c, i) => <li key={i} className="flex gap-2"><span>•</span> {c}</li>)}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div className="py-16 text-center text-[#D7CCC8] flex flex-col items-center gap-4">
            <Heart size={48} className="opacity-10" />
            <p className="italic text-sm">
              {hasCheckedInToday 
                ? "Nurturing your personalized insights... please wait." 
                : "Check in today to unlock AI-powered wellness guidance."}
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
