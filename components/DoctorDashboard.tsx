
import React, { useState } from 'react';
import { Patient, ActionItem, LabResult, AIInsight, LabMarker } from '../types';
import { analyzeHealthProgress, generateDailyTasks } from '../services/geminiService';
import Button from './ui/Button';
import { Activity, Brain, Plus, Save, Trash2, UserPlus, Search, FileText } from 'lucide-react';

interface DoctorDashboardProps {
  patients: Patient[];
  onAddPatient: (p: Partial<Patient>) => void;
  onUpdatePatient: (patientId: string, updates: Partial<Patient>) => void;
}

const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ patients, onAddPatient, onUpdatePatient }) => {
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(patients[0]?.id || null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiInsight, setAiInsight] = useState<AIInsight | null>(null);
  const [newGoal, setNewGoal] = useState('');
  
  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  const handleAddGoal = async () => {
    if (!selectedPatient || !newGoal.trim()) return;
    setIsGenerating(true);
    try {
      const tasks = await generateDailyTasks(newGoal, selectedPatient.primaryCondition);
      const newActionItem: ActionItem = {
        id: Math.random().toString(36).substr(2, 9),
        goal: newGoal,
        targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days default
        status: 'active',
        dailyTasks: tasks
      };
      
      onUpdatePatient(selectedPatient.id, {
        actionItems: [...selectedPatient.actionItems, newActionItem]
      });
      setNewGoal('');
    } catch (e) {
      alert("Error generating AI tasks. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAnalyzeTrends = async () => {
    if (!selectedPatient) return;
    setIsAnalyzing(true);
    try {
      const insight = await analyzeHealthProgress(selectedPatient);
      setAiInsight(insight);
    } catch (e) {
      alert("Error generating clinical insights.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const [newLabDate, setNewLabDate] = useState(new Date().toISOString().split('T')[0]);
  const [newMarkers, setNewMarkers] = useState<LabMarker[]>([{ name: 'LDL', value: 0, unit: 'mg/dL' }]);

  const handleAddLab = () => {
    if (!selectedPatient) return;
    const newLab: LabResult = {
      id: Math.random().toString(36).substr(2, 9),
      date: newLabDate,
      markers: [...newMarkers]
    };
    onUpdatePatient(selectedPatient.id, {
      labHistory: [...selectedPatient.labHistory, newLab]
    });
    setNewMarkers([{ name: 'LDL', value: 0, unit: 'mg/dL' }]);
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-160px)] flex flex-col md:flex-row gap-6 overflow-hidden">
      {/* Patient Sidebar */}
      <div className="w-full md:w-80 bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold flex items-center gap-2">
            <UserPlus size={18} className="text-blue-600" /> Patients
          </h2>
          <Button variant="ghost" className="p-2 h-8 w-8"><Search size={16}/></Button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {patients.map(p => (
            <button
              key={p.id}
              onClick={() => { setSelectedPatientId(p.id); setAiInsight(null); }}
              className={`w-full p-4 text-left hover:bg-slate-50 border-b border-slate-50 transition-colors ${selectedPatientId === p.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''}`}
            >
              <div className="font-semibold text-slate-800">{p.name}</div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">{p.primaryCondition}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Patient Details Pane */}
      <div className="flex-1 bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden shadow-sm">
        {selectedPatient ? (
          <>
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h2 className="text-2xl font-bold">{selectedPatient.name}</h2>
                <p className="text-slate-500">{selectedPatient.age} years • {selectedPatient.gender} • {selectedPatient.primaryCondition}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={handleAnalyzeTrends} isLoading={isAnalyzing}>
                  <Brain size={18} className="mr-2" /> AI Diagnostic Assistant
                </Button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* AI Insight Section */}
              {aiInsight && (
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6">
                  <div className="flex items-center gap-2 mb-4 text-indigo-800">
                    <Brain />
                    <h3 className="text-lg font-bold">Clinical Analysis (AI-Generated)</h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-indigo-900 text-sm uppercase">Summary</h4>
                      <p className="text-indigo-800 text-sm leading-relaxed">{aiInsight.summary}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-indigo-900 text-sm uppercase">Trend Analysis</h4>
                      <p className="text-indigo-800 text-sm leading-relaxed">{aiInsight.trendAnalysis}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-bold text-red-700 text-sm uppercase">Concerns</h4>
                        <ul className="list-disc list-inside text-sm text-red-800 space-y-1 mt-1">
                          {aiInsight.concerns.map((c, i) => <li key={i}>{c}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold text-green-700 text-sm uppercase">Recommendations</h4>
                        <ul className="list-disc list-inside text-sm text-green-800 space-y-1 mt-1">
                          {aiInsight.recommendations.map((r, i) => <li key={i}>{r}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Action Items Column */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Activity className="text-blue-500" /> Treatment Goals
                  </h3>
                  
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Enter new goal (e.g. Lower blood pressure)..." 
                      className="flex-1 border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      value={newGoal}
                      onChange={(e) => setNewGoal(e.target.value)}
                    />
                    <Button onClick={handleAddGoal} isLoading={isGenerating}>
                      <Plus size={18} />
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {selectedPatient.actionItems.map(item => (
                      <div key={item.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-bold text-slate-800">{item.goal}</h4>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-600'}`}>
                            {item.status}
                          </span>
                        </div>
                        <div className="space-y-2">
                          {item.dailyTasks.map(task => (
                            <div key={task.id} className="flex items-center gap-2 text-xs text-slate-600">
                              <div className={`h-2 w-2 rounded-full ${task.completed ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                              <span>{task.title}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lab Results Column */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <FileText className="text-indigo-500" /> Lab History
                  </h3>

                  <div className="p-4 border rounded-xl bg-slate-50 space-y-3">
                    <h4 className="font-semibold text-sm">Add New Lab Entry</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <input 
                        type="date" 
                        className="border rounded px-2 py-1 text-sm outline-none" 
                        value={newLabDate}
                        onChange={(e) => setNewLabDate(e.target.value)}
                      />
                      <div className="flex items-center gap-2">
                        <input 
                          type="text" 
                          placeholder="Marker" 
                          className="w-1/2 border rounded px-2 py-1 text-sm outline-none"
                          value={newMarkers[0].name}
                          onChange={(e) => setNewMarkers([{ ...newMarkers[0], name: e.target.value }])}
                        />
                        <input 
                          type="number" 
                          placeholder="Value" 
                          className="w-1/2 border rounded px-2 py-1 text-sm outline-none"
                          value={newMarkers[0].value}
                          onChange={(e) => setNewMarkers([{ ...newMarkers[0], value: Number(e.target.value) }])}
                        />
                      </div>
                    </div>
                    <Button variant="primary" className="w-full text-xs" onClick={handleAddLab}>
                      <Save size={14} className="mr-1" /> Save Results
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {selectedPatient.labHistory.slice().reverse().map(lab => (
                      <div key={lab.id} className="border-b border-slate-100 pb-3">
                        <div className="flex justify-between text-xs text-slate-400 mb-2">
                          <span>{new Date(lab.date).toLocaleDateString()}</span>
                          <span className="font-bold">BLOOD PANEL</span>
                        </div>
                        <div className="flex flex-wrap gap-4">
                          {lab.markers.map(m => (
                            <div key={m.name}>
                              <span className="text-[10px] text-slate-400 font-bold block uppercase">{m.name}</span>
                              <span className="text-sm font-bold text-slate-700">{m.value} {m.unit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
             <UserPlus size={64} className="mb-4 opacity-20" />
             <p>Select a patient to view clinical data</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
