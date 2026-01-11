
import React, { useState } from 'react';
import { MotherProfile } from '../types';
// Add missing Calendar import from lucide-react
import { ClipboardList, Plus, FileText, Lock, Heart, Calendar } from 'lucide-react';
import Button from './ui/Button';

interface Props {
  profile: MotherProfile;
  onUpdate: (profile: MotherProfile) => void;
}

const MedicalHub: React.FC<Props> = ({ profile, onUpdate }) => {
  const [newNote, setNewNote] = useState('');

  const handleUpdateNotes = () => {
    onUpdate({
      ...profile,
      medicalNotes: profile.medicalNotes + '\n' + newNote
    });
    setNewNote('');
  };

  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-700">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-[#5D4037]">Medical Vault</h2>
        <div className="flex items-center gap-2 text-[#FFB6C1] text-[10px] font-black bg-white px-4 py-2 rounded-full border border-[#FFE4E1] shadow-sm uppercase tracking-widest">
          <Lock size={12} fill="currentColor" /> Private
        </div>
      </div>

      <section className="bg-white rounded-[40px] p-8 border border-[#FFE4E1] shadow-lg shadow-pink-50/50 overflow-hidden relative">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-4 bg-[#FFF4BD] text-[#FBC02D] rounded-[24px] shadow-sm">
            <ClipboardList size={28} />
          </div>
          <div>
            <h3 className="font-black text-lg text-[#5D4037]">Your History</h3>
            <p className="text-xs font-bold text-[#BCAAA4] uppercase tracking-widest">Permanent Records</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#FFFDF0] p-5 rounded-[28px] border border-[#FFE082]">
              <span className="text-[10px] font-black text-[#BCAAA4] uppercase tracking-widest block mb-1">Birth Method</span>
              <p className="font-black text-[#795548]">{profile.birthType}</p>
            </div>
            <div className="bg-[#FFFDF0] p-5 rounded-[28px] border border-[#FFE082]">
              <span className="text-[10px] font-black text-[#BCAAA4] uppercase tracking-widest block mb-1">Birth Date</span>
              <p className="font-black text-[#795548]">{profile.birthDate || 'Not specified'}</p>
            </div>
          </div>

          <div className="bg-white border-2 border-dashed border-[#FFE4E1] p-6 rounded-[32px]">
             <span className="text-[10px] font-black text-[#BCAAA4] uppercase tracking-widest block mb-3 ml-1">Clinical Context & Diary</span>
             <p className="text-sm text-[#8D6E63] whitespace-pre-line leading-relaxed font-medium italic">
               "{profile.medicalNotes}"
             </p>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-[40px] p-8 border border-[#FFE4E1] shadow-lg shadow-pink-50/50">
        <h3 className="font-black mb-6 flex items-center gap-3 text-[#D81B60] uppercase tracking-widest text-xs">
          <Plus size={18} className="text-[#FFB6C1]"/> Update Records
        </h3>
        <p className="text-xs font-medium text-[#8D6E63] mb-5 px-1 leading-relaxed italic">Did you receive new instructions or vitamins? Add them here to refresh your AI Health Insight.</p>
        <textarea 
          className="w-full bg-[#FFF9FB] border border-[#FFE4E1] rounded-[32px] px-6 py-5 h-40 resize-none text-sm font-medium focus:ring-2 focus:ring-[#FFB6C1] outline-none transition-all placeholder-[#D7CCC8]"
          placeholder="e.g. 6-week checkup today: Cleared for exercise. Iron looks normal, but doctor suggested keeping vitamin D intake high..."
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
        ></textarea>
        <Button 
          onClick={handleUpdateNotes} 
          className="mt-6 w-full bg-[#FFD1DC] text-[#D81B60] rounded-2xl py-5 font-black text-sm transition-all border-b-4 border-[#F48FB1]"
          disabled={!newNote.trim()}
        >
          SYNC TO VAULT
        </Button>
      </section>

      <section className="bg-[#5D4037] rounded-[40px] p-8 text-white overflow-hidden relative shadow-2xl">
        <div className="relative z-10">
          <h3 className="font-black text-xl mb-6 flex items-center gap-3">
             <Calendar size={24} className="text-[#FFB6C1]" /> Checkups
          </h3>
          <div className="space-y-4">
             <div className="flex items-center justify-between bg-white/5 backdrop-blur-sm p-5 rounded-[28px] border border-white/10 hover:bg-white/10 transition-all">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center font-black text-[#FFB6C1]">6W</div>
                   <div>
                      <p className="text-sm font-black">Final Recovery Check</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Obstetrics Clinic</p>
                   </div>
                </div>
                <Button variant="ghost" className="text-white hover:bg-white/10 p-2.5 rounded-full"><FileText size={20}/></Button>
             </div>
          </div>
        </div>
        
        <div className="absolute -right-16 -bottom-16 opacity-10 rotate-[25deg] pointer-events-none">
           <div className="relative">
             <Heart size={240} fill="currentColor" className="text-[#FFB6C1]" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Heart size={120} fill="white" />
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default MedicalHub;
