
import React, { useState } from 'react';
import { CommunityPost, MeetupEvent } from '../types';
import { MapPin, MessageSquare, ThumbsUp, PlusCircle, Coffee, TreePine, Calendar, Clock, Heart, Users } from 'lucide-react';
import Button from './ui/Button';

interface Props {
  posts: CommunityPost[];
  meetups: MeetupEvent[];
  location: string;
  userName: string;
  onAddMeetup: (meetup: MeetupEvent) => void;
}

const Community: React.FC<Props> = ({ posts, meetups, location, userName, onAddMeetup }) => {
  const [activeTab, setActiveTab] = useState<'village' | 'meetups'>('village');
  const [showMeetupForm, setShowMeetupForm] = useState(false);
  const [newMeetup, setNewMeetup] = useState<Partial<MeetupEvent>>({
    placeType: 'Park',
    attendeesCount: 1
  });

  const handleCreateMeetup = () => {
    if (!newMeetup.placeName || !newMeetup.date || !newMeetup.time) {
      alert("Please fill in the place, date, and time.");
      return;
    }
    const meetup: MeetupEvent = {
      ...newMeetup as MeetupEvent,
      id: Math.random().toString(36).substr(2, 9),
      hostName: userName,
      address: newMeetup.address || 'Address provided on joining'
    };
    onAddMeetup(meetup);
    setShowMeetupForm(false);
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-12 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-[#5D4037]">The Village</h2>
          <div className="flex items-center gap-1.5 text-[#FF80AB] text-xs font-black mt-2 uppercase tracking-widest">
            <MapPin size={16} fill="currentColor" className="opacity-20" /> 
            <span>{location} Vibe</span>
          </div>
        </div>
        <div className="bg-[#FFD1DC] p-3 rounded-2xl shadow-lg shadow-pink-100">
          <Users size={24} className="text-white" />
        </div>
      </div>

      <div className="flex bg-[#FFF0F3] p-1.5 rounded-[24px] border border-[#FFE4E1]">
        <button 
          onClick={() => setActiveTab('village')}
          className={`flex-1 py-3.5 rounded-[20px] text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'village' ? 'bg-white shadow-lg text-[#D81B60]' : 'text-[#BCAAA4] hover:text-[#FFB6C1]'}`}
        >
          Chatter
        </button>
        <button 
          onClick={() => setActiveTab('meetups')}
          className={`flex-1 py-3.5 rounded-[20px] text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'meetups' ? 'bg-white shadow-lg text-[#D81B60]' : 'text-[#BCAAA4] hover:text-[#FFB6C1]'}`}
        >
          Meetups
        </button>
      </div>

      {activeTab === 'village' ? (
        <div className="space-y-5">
          <Button variant="ghost" className="w-full bg-white border-2 border-dashed border-[#FFE4E1] text-[#BCAAA4] font-black py-6 rounded-[28px] hover:border-[#FFB6C1] hover:text-[#FFB6C1] transition-all">
            <PlusCircle size={20} className="mr-3"/> Ask the Village
          </Button>
          
          {posts.map(post => (
            <div key={post.id} className="bg-white rounded-[32px] p-8 border border-[#FFE4E1] shadow-lg shadow-pink-50/50 transition-all hover:shadow-xl">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFD1DC] border-2 border-white flex items-center justify-center font-black text-white shadow-md">
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#5D4037]">{post.author}</h4>
                    <p className="text-[10px] text-[#BCAAA4] uppercase font-black tracking-widest mt-0.5">{post.timestamp} • {post.category}</p>
                  </div>
                </div>
              </div>
              <p className="text-[#8D6E63] leading-relaxed mb-6 text-sm font-medium">{post.content}</p>
              <div className="flex items-center gap-8 pt-5 border-t border-[#FDF8F9]">
                <button className="flex items-center gap-2 text-[#BCAAA4] hover:text-[#FF80AB] transition-all text-xs font-black">
                  <ThumbsUp size={18} /> {post.likes}
                </button>
                <button className="flex items-center gap-2 text-[#BCAAA4] hover:text-[#FF80AB] transition-all text-xs font-black">
                  <MessageSquare size={18} /> Replies
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-6 animate-in slide-in-from-bottom-8 duration-500">
          <div className="bg-gradient-to-r from-[#FFF4BD] to-[#FFF0F3] p-6 rounded-[32px] border border-white shadow-md relative overflow-hidden">
            <h3 className="font-black text-[#5D4037] mb-1">Local Playdates</h3>
            <p className="text-xs text-[#8D6E63] font-medium">Find your community in the real world.</p>
            <Heart size={80} className="absolute -right-6 -bottom-6 text-white/40" fill="currentColor" />
          </div>

          {showMeetupForm ? (
            <div className="bg-white rounded-[32px] p-8 border border-[#FFD1DC] shadow-2xl space-y-5 animate-in zoom-in-95">
              <h4 className="font-black text-[#D81B60] uppercase tracking-widest text-xs mb-4">Host a Meetup</h4>
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Where are you going? (e.g. Starbucks)" 
                  className="w-full bg-[#FFF9FB] border border-[#FFE4E1] rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#FFB6C1] outline-none transition-all placeholder-[#D7CCC8] text-sm font-bold"
                  onChange={e => setNewMeetup({...newMeetup, placeName: e.target.value})}
                />
                <select 
                  className="w-full bg-[#FFF9FB] border border-[#FFE4E1] rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#FFB6C1] outline-none transition-all text-sm font-bold"
                  onChange={e => setNewMeetup({...newMeetup, placeType: e.target.value as any})}
                >
                  <option value="Coffee Shop">Coffee Shop</option>
                  <option value="Park">Park</option>
                  <option value="Library">Library</option>
                  <option value="Other">Other</option>
                </select>
                <div className="grid grid-cols-2 gap-3">
                  <input 
                    type="text" 
                    placeholder="Date (e.g. Friday)" 
                    className="bg-[#FFF9FB] border border-[#FFE4E1] rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#FFB6C1] outline-none transition-all placeholder-[#D7CCC8] text-sm font-bold"
                    onChange={e => setNewMeetup({...newMeetup, date: e.target.value})}
                  />
                  <input 
                    type="text" 
                    placeholder="Time (e.g. 2PM)" 
                    className="bg-[#FFF9FB] border border-[#FFE4E1] rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#FFB6C1] outline-none transition-all placeholder-[#D7CCC8] text-sm font-bold"
                    onChange={e => setNewMeetup({...newMeetup, time: e.target.value})}
                  />
                </div>
                <div className="flex gap-3 mt-4">
                  <Button onClick={() => setShowMeetupForm(false)} className="flex-1 bg-white border border-[#FFE4E1] text-[#BCAAA4] rounded-2xl font-bold">Cancel</Button>
                  <Button onClick={handleCreateMeetup} className="flex-1 bg-[#FFD1DC] text-[#D81B60] rounded-2xl font-black transition-all border-b-4 border-[#F48FB1]">POST MEETUP</Button>
                </div>
              </div>
            </div>
          ) : (
            <Button onClick={() => setShowMeetupForm(true)} className="w-full bg-[#FFD1DC] text-[#D81B60] py-5 rounded-[24px] font-black border-none shadow-lg shadow-pink-100 border-b-4 border-[#F48FB1] transition-all active:scale-95">
              <Calendar size={18} className="mr-3" fill="currentColor" /> I'M HEADING OUT! (POST MEETUP)
            </Button>
          )}
          
          <div className="space-y-4">
            {meetups.map(meetup => (
              <div key={meetup.id} className="bg-white rounded-[32px] p-6 border border-[#FFE4E1] shadow-lg shadow-pink-50/50 group hover:shadow-xl transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className={`p-3.5 rounded-2xl shadow-sm ${meetup.placeType === 'Park' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#FFF3E0] text-[#EF6C00]'}`}>
                      {meetup.placeType === 'Park' ? <TreePine size={24}/> : <Coffee size={24}/>}
                    </div>
                    <div>
                      <h4 className="font-black text-[#5D4037]">{meetup.placeName}</h4>
                      <p className="text-[10px] text-[#BCAAA4] font-black uppercase tracking-widest">{meetup.address}</p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-5 px-1">
                  <div className="flex items-center gap-3 text-xs font-bold text-[#8D6E63]">
                    <div className="bg-[#FFF4BD] p-2 rounded-xl"><Calendar size={14} className="text-[#FBC02D]"/></div> {meetup.date}
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold text-[#8D6E63]">
                    <div className="bg-[#FFF4BD] p-2 rounded-xl"><Clock size={14} className="text-[#FBC02D]"/></div> {meetup.time}
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-5 border-t border-[#FDF8F9]">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black text-[#BCAAA4] uppercase tracking-widest">Organized by</span>
                    <span className="text-xs font-bold text-[#FF80AB]">{meetup.hostName}</span>
                  </div>
                  <Button className="px-6 py-3 rounded-2xl text-xs font-black bg-[#FFD1DC] text-[#D81B60] shadow-md shadow-pink-100 hover:scale-105 active:scale-95 transition-all">
                    I'LL BE THERE
                  </Button>
                </div>
                <div className="mt-4 flex items-center justify-center gap-1.5">
                   <Users size={12} className="text-[#BCAAA4]" />
                   <span className="text-[10px] font-bold text-[#BCAAA4] uppercase tracking-widest">{meetup.attendeesCount} Mama(s) joined</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Community;
