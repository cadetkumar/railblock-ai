import React, { useState, useEffect } from 'react';
import { getCsvDashboard } from '../services/api.js';
import { Clock, Train, Wrench, CheckCircle } from 'lucide-react';

export default function Sih99Dashboard() {
  const [data, setData] = useState({ scheduledTasks: [], unscheduledTasks: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getCsvDashboard();
      if (res && res.success) {
        setData({
          scheduledTasks: res.data?.scheduledTasks ?? [],
          unscheduledTasks: res.data?.unscheduledTasks ?? [],
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleScheduleTask = (task) => {
    // Optimistic UI update to move an unscheduled task to scheduled
    setData(prev => ({
      unscheduledTasks: prev.unscheduledTasks.filter(t => t.task_id !== task.task_id),
      scheduledTasks: [
        {
          task_id: task.task_id,
          department: task.department,
          task_type: task.task_type,
          scheduled_start_time: '12:00',
          scheduled_end_time: '14:00',
          block_id: 'B-NEW-1'
        },
        ...prev.scheduledTasks
      ]
    }));
  };

  if (loading) return <div className="p-8">Loading SIH_99 CSV Data...</div>;

  return (
    <div className="space-y-8">
      {/* Train and Schedule Section */}
      <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-4">
          <Clock className="w-6 h-6 text-emerald-600" />
          Train & Schedule Section (optimal_schedule.csv)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg">Task ID</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Start Time</th>
                <th className="px-4 py-3">End Time</th>
                <th className="px-4 py-3 rounded-tr-lg">Block ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.scheduledTasks.slice(0, 50).map((t, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-800">{t.task_id || t.taskId || 'Unknown'}</td>
                  <td className="px-4 py-3">{t.department}</td>
                  <td className="px-4 py-3">{t.task_type || t.taskType}</td>
                  <td className="px-4 py-3 text-emerald-600 font-medium">{t.scheduled_start_time}</td>
                  <td className="px-4 py-3 text-rose-600 font-medium">{t.scheduled_end_time}</td>
                  <td className="px-4 py-3">
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                      {t.block_id || t.blockId}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Maintenance Section */}
      <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-4">
          <Wrench className="w-6 h-6 text-rose-600" />
          Maintenance Section (unscheduled_tasks.csv)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {data.unscheduledTasks.slice(0, 12).map((t, idx) => (
            <div key={idx} className="border border-slate-200 rounded-lg p-4 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-slate-800">{t.task_id}</span>
                  <span className="px-2 py-1 bg-rose-100 text-rose-800 rounded text-xs font-bold">{t.severity}</span>
                </div>
                <p className="text-sm text-slate-600 mb-1">{t.department} - {t.task_type}</p>
                <p className="text-xs text-slate-500">Duration: {t.estimated_duration_minutes} mins</p>
              </div>
              <button 
                onClick={() => handleScheduleTask(t)}
                className="mt-4 w-full bg-slate-900 text-white py-2 rounded-lg text-sm font-semibold hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Schedule Automatically
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
