
import React, { useState } from 'react';
import { MotherProfile } from '../types';
import Button from './ui/Button';
import { Baby, MapPin, ClipboardList, Heart } from 'lucide-react';

interface Props {
  onComplete: (profile: MotherProfile) => void;
}

const Onboarding: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<Partial<MotherProfile>>({
    birthType: 'Vaginal',
    childrenCount: 1,
    childAges: [],
    diagnoses: []
  });

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      if (!profile.name || !profile.location) {
        alert("Please fill in your name and location to continue.");
        return;
      }
      onComplete(profile as MotherProfile);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFEF9] flex flex-col items-center justify-center p-6 text-[#5D4037]">
      <div className="max-w-md w-full bg-white rounded-[40px] shadow-2xl p-10 border border-[#FFE4E1]">
        <div className="flex justify-center mb-8 relative">
          <div className="w-20 h-20 bg-[#FFF4BD] rounded-full flex items-center justify-center shadow-inner">
            <Baby className="text-[#FFB6C1]" size={36} />
          </div>
          <div className="absolute -top-2 -right-2">
            <Heart size={24} className="text-[#FFB6C1] animate-bounce" fill="#FFB6C1" />
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-500">
            <div className="text-center">
              <h2 className="text-3xl font-bold">Welcome, Mama</h2>
              <p className="text-[#8D6E63] mt-2 font-medium">Let's start your postpartum journey.</p>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#BCAAA4] mb-2 ml-1">Your Name</label>
                <input 
                  type="text" 
                  className="w-full bg-[#FFF9FB] border border-[#FFE4E1] rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#FFB6C1] outline-none transition-all placeholder-[#D7CCC8]"
                  placeholder="e.g. Elena"
                  onChange={e => setProfile({...profile, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#BCAAA4] mb-2 ml-1">Birth Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Vaginal', 'C-Section'].map(type => (
                    <button
                      key={type}
                      onClick={() => setProfile({...profile, birthType: type as any})}
                      className={`py-4 rounded-2xl border-2 transition-all font-bold ${profile.birthType === type ? 'bg-[#FFB6C1] text-white border-[#FFB6C1] shadow-lg shadow-pink-100' : 'border-[#F8F0F2] bg-[#FDF8F9] text-[#BCAAA4]'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-500">
            <div className="text-center">
              <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
                <MapPin size={24} className="text-[#FFB6C1]" /> Your Village
              </h2>
              <p className="text-[#8D6E63] mt-2 font-medium">Connecting with nearby mothers.</p>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#BCAAA4] mb-2 ml-1">Location</label>
                <input 
                  type="text" 
                  className="w-full bg-[#FFF9FB] border border-[#FFE4E1] rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#FFB6C1] outline-none transition-all placeholder-[#D7CCC8]"
                  placeholder="City, State (e.g. Austin, TX)"
                  onChange={e => setProfile({...profile, location: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#BCAAA4] mb-2 ml-1">Number of Children</label>
                <input 
                  type="number" 
                  min="1"
                  className="w-full bg-[#FFF9FB] border border-[#FFE4E1] rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#FFB6C1] outline-none transition-all"
                  onChange={e => setProfile({...profile, childrenCount: parseInt(e.target.value)})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#BCAAA4] mb-2 ml-1">Ages of Children (comma separated)</label>
                <input 
                  type="text" 
                  className="w-full bg-[#FFF9FB] border border-[#FFE4E1] rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#FFB6C1] outline-none transition-all placeholder-[#D7CCC8]"
                  placeholder="e.g. 3 months, 2 years"
                  onChange={e => setProfile({...profile, childAges: e.target.value.split(',').map(s => s.trim())})}
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-500">
            <div className="text-center">
              <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
                <ClipboardList size={24} className="text-[#FFB6C1]" /> Medical Vault
              </h2>
              <p className="text-[#8D6E63] mt-2 font-medium">Doctor's notes or instructions?</p>
            </div>
            <textarea 
              className="w-full bg-[#FFF9FB] border border-[#FFE4E1] rounded-2xl px-5 py-4 h-40 resize-none focus:ring-2 focus:ring-[#FFB6C1] outline-none transition-all placeholder-[#D7CCC8] text-sm leading-relaxed"
              placeholder="e.g. Doctor said iron levels are low, recommended daily vitamins and high-iron foods. Incision is healing well but tender."
              onChange={e => setProfile({...profile, medicalNotes: e.target.value})}
            ></textarea>
            <p className="text-[10px] text-center text-[#BCAAA4] italic">This info is private and used to generate your wellness insights.</p>
          </div>
        )}

        <div className="mt-10 flex justify-between items-center">
          <div className="flex gap-2">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-1.5 transition-all duration-300 rounded-full ${step === i ? 'w-8 bg-[#FFB6C1]' : 'w-2 bg-[#FEEBEE]'}`} />
            ))}
          </div>
          <Button onClick={handleNext} className="bg-[#FFB6C1] hover:bg-[#FFA4B0] text-white rounded-full px-10 py-6 font-bold shadow-xl shadow-pink-100 transition-all active:scale-95">
            {step === 3 ? "Start Journey" : "Continue"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
