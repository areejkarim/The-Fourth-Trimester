
import React from 'react';
import { Patient, DailyTask, ActionItem } from '../types';
import { CheckCircle, Circle, ClipboardList, Target, TrendingUp, User } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface PatientDashboardProps {
  patient: Patient;
  onUpdateTask: (actionItemId: string, taskId: string, completed: boolean) => void;
}

const PatientDashboard: React.FC<PatientDashboardProps> = ({ patient, onUpdateTask }) => {
  // Flatten all tasks across all action items
  const activeActionItems = patient.actionItems.filter(ai => ai.status === 'active');

  // Chart data preparation: showing trends of key markers over time
  const chartData = patient.labHistory.map(res => {
    const data: any = { date: new Date(res.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) };
    res.markers.forEach(m => {
      data[m.name] = m.value;
    });
    return data;
  }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Fixed type inference by explicitly casting to string array for Recharts compatibility
  const availableMarkers = Array.from(new Set(patient.labHistory.flatMap(res => res.markers.map(m => m.name)))) as string[];

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column: Profile and Tasks */}
      <div className="lg:col-span-2 space-y-6">
        {/* Header/Greeting */}
        <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <User size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Hello, {patient.name}</h1>
            <p className="text-slate-500">Managing: {patient.primaryCondition}</p>
          </div>
        </section>

        {/* Daily Action Plan */}
        <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <ClipboardList className="text-blue-600" />
            <h2 className="text-xl font-bold">Your Daily Action Plan</h2>
          </div>

          {activeActionItems.length === 0 ? (
            <div className="text-center py-10 text-slate-400">
              No active tasks. Consult with your doctor to set goals.
            </div>
          ) : (
            <div className="space-y-6">
              {activeActionItems.map((ai) => (
                <div key={ai.id} className="border-l-4 border-blue-500 pl-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                      <Target size={18} className="text-slate-400" />
                      Goal: {ai.goal}
                    </h3>
                    <span className="text-xs font-medium px-2 py-1 bg-blue-50 text-blue-600 rounded">TARGET: {new Date(ai.targetDate).toLocaleDateString()}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {ai.dailyTasks.map((task) => (
                      <button
                        key={task.id}
                        onClick={() => onUpdateTask(ai.id, task.id, !task.completed)}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          task.completed 
                            ? 'bg-green-50 border-green-100' 
                            : 'bg-white border-slate-100 hover:border-blue-200 shadow-sm'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className={`font-medium ${task.completed ? 'text-green-800 line-through' : 'text-slate-800'}`}>
                              {task.title}
                            </h4>
                            <p className={`text-sm mt-1 ${task.completed ? 'text-green-600' : 'text-slate-500'}`}>
                              {task.description}
                            </p>
                          </div>
                          {task.completed ? (
                            <CheckCircle className="text-green-500 shrink-0 ml-2" size={24} />
                          ) : (
                            <Circle className="text-slate-200 shrink-0 ml-2" size={24} />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Health Trends */}
        <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="text-indigo-600" />
            <h2 className="text-xl font-bold">Health Metrics Over Time</h2>
          </div>
          <div className="h-[300px] w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend />
                  {availableMarkers.map((marker, index) => (
                    <Line 
                      key={marker}
                      type="monotone" 
                      dataKey={marker} 
                      stroke={['#2563eb', '#8b5cf6', '#06b6d4', '#f59e0b'][index % 4]} 
                      strokeWidth={3}
                      dot={{ r: 6 }}
                      activeDot={{ r: 8 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-400">
                Awaiting first lab result entry...
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Right Column: Lab History Summary */}
      <div className="space-y-6">
        <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold mb-4">Recent Lab Data</h2>
          <div className="space-y-4">
            {patient.labHistory.length === 0 ? (
              <p className="text-slate-400">No labs recorded.</p>
            ) : (
              patient.labHistory.slice().reverse().map(lab => (
                <div key={lab.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-slate-500">{new Date(lab.date).toLocaleDateString()}</span>
                    <span className="text-xs bg-slate-200 px-2 py-0.5 rounded uppercase">Full Panel</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {lab.markers.map(m => (
                      <div key={m.name} className="bg-white p-2 rounded border border-slate-200">
                        <div className="text-[10px] text-slate-400 font-bold uppercase">{m.name}</div>
                        <div className="text-lg font-bold text-slate-700">{m.value} <span className="text-xs font-normal text-slate-400">{m.unit}</span></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Info Card */}
        <section className="bg-indigo-600 p-6 rounded-2xl text-white">
          <h3 className="text-lg font-bold mb-2">Next Appointment</h3>
          <p className="text-indigo-100 mb-4 italic text-sm">"Remember to fast for 12 hours before your next blood draw."</p>
          <div className="flex items-center gap-3">
             <div className="bg-indigo-500 h-10 w-10 rounded-lg flex items-center justify-center font-bold">14</div>
             <div>
                <p className="font-semibold">Oct 14, 2024</p>
                <p className="text-xs text-indigo-200">with Dr. Sarah Mitchell</p>
             </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PatientDashboard;
