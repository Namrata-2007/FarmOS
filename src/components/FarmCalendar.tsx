import React, { useState } from 'react';
import {
  CalendarDays,
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  Tag,
  Filter,
} from 'lucide-react';
import { CalendarTask } from '../types';

interface FarmCalendarProps {
  tasks: CalendarTask[];
  onAddTask: (task: CalendarTask) => void;
  onToggleTask: (taskId: string) => void;
}

export const FarmCalendar: React.FC<FarmCalendarProps> = ({
  tasks,
  onAddTask,
  onToggleTask,
}) => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [filterCrop, setFilterCrop] = useState<string>('All');
  const [title, setTitle] = useState<string>('');
  const [crop, setCrop] = useState<string>('Tomato');
  const [fieldName, setFieldName] = useState<string>('Plot A - Tomato');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [category, setCategory] = useState<CalendarTask['category']>('Fertilizer');
  const [priority, setPriority] = useState<CalendarTask['priority']>('High');

  const filteredTasks = tasks.filter((t) => (filterCrop === 'All' ? true : t.crop === filterCrop));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask: CalendarTask = {
      id: `task-${Date.now()}`,
      title,
      crop,
      fieldName,
      date,
      category,
      status: 'Pending',
      priority,
    };

    onAddTask(newTask);
    setShowModal(false);
    setTitle('');
  };

  return (
    <div className="space-y-6 text-[#2d3a31]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2d4f3c] to-[#1e2e25] border border-[#2d4036] rounded-2xl p-6 shadow-md text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#a4d65e] text-xs font-bold uppercase tracking-widest mb-1">
              <CalendarDays className="w-4 h-4" /> Seasonal Activity Timeline
            </div>
            <h1 className="text-2xl font-black text-white">
              Farm Crop Calendar & Automated Reminders
            </h1>
            <p className="text-[#c5d8cb] text-xs sm:text-sm mt-1">
              Schedules irrigation cycles, fertigation, pest scouting, and harvesting deadlines for your field plots.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2.5 bg-[#a4d65e] hover:bg-[#93c74d] text-[#1e2e25] font-extrabold rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shadow-xs shrink-0"
          >
            <Plus className="w-4 h-4 text-[#1e2e25]" />
            <span>Schedule New Task</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-gray-200/90 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center space-x-2 text-xs text-[#2d3a31]">
          <Filter className="w-4 h-4 text-[#2d4f3c]" />
          <span className="font-bold">Filter by Crop:</span>
          <select
            value={filterCrop}
            onChange={(e) => setFilterCrop(e.target.value)}
            className="bg-[#f8faf9] border border-gray-200 rounded-lg px-2.5 py-1 text-xs text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
          >
            <option value="All">All Crops</option>
            <option value="Tomato">Tomato</option>
            <option value="Cotton">Cotton</option>
            <option value="Soybean">Soybean</option>
          </select>
        </div>

        <div className="text-xs text-[#5c6f62] font-semibold">
          Pending: <strong className="text-[#b45309] font-black">{tasks.filter((t) => t.status === 'Pending').length}</strong> • Completed: <strong className="text-[#2d4f3c] font-black">{tasks.filter((t) => t.status === 'Completed').length}</strong>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.map((task) => {
          const isCompleted = task.status === 'Completed';
          return (
            <div
              key={task.id}
              className={`p-4 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                isCompleted
                  ? 'bg-[#f8faf9] border-gray-200/60 opacity-60'
                  : 'bg-white border-gray-200/90 hover:border-gray-300 shadow-xs'
              }`}
            >
              <div className="flex items-start space-x-3.5">
                <button
                  onClick={() => onToggleTask(task.id)}
                  className={`p-1.5 rounded-lg border transition-colors shrink-0 mt-0.5 ${
                    isCompleted
                      ? 'bg-[#f0f9ea] text-[#2d4f3c] border-[#c4e8aa]'
                      : 'bg-[#f8faf9] text-[#5c6f62] border-gray-200 hover:text-[#1e2e25]'
                  }`}
                >
                  <CheckCircle2 className="w-5 h-5" />
                </button>

                <div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded border ${
                        task.priority === 'High'
                          ? 'bg-[#fff9f0] text-[#b45309] border-[#fee7c8]'
                          : 'bg-[#f8faf9] text-[#5c6f62] border-gray-200'
                      }`}
                    >
                      {task.priority} Priority
                    </span>
                    <span className="text-xs text-[#2d4f3c] font-extrabold">{task.crop}</span>
                    <span className="text-xs text-[#5c6f62] font-semibold">• {task.fieldName}</span>
                  </div>

                  <h3 className={`text-base font-black text-[#1e2e25] mt-1 ${isCompleted ? 'line-through text-[#5c6f62]' : ''}`}>
                    {task.title}
                  </h3>
                  {task.notes && <p className="text-xs text-[#5c6f62] font-semibold mt-0.5">{task.notes}</p>}
                </div>
              </div>

              <div className="flex items-center space-x-3 text-xs text-[#5c6f62] font-semibold shrink-0">
                <div className="flex items-center space-x-1 bg-[#f8faf9] px-3 py-1.5 rounded-xl border border-gray-200">
                  <Clock className="w-3.5 h-3.5 text-[#b45309]" />
                  <span>Scheduled: {task.date}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Task Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-gray-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-black text-[#1e2e25]">Schedule Farm Task</h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-[#5c6f62] font-bold block mb-1">Task Title:</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Foliar Micronutrient Spraying"
                  className="w-full py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#5c6f62] font-bold block mb-1">Crop:</label>
                  <select
                    value={crop}
                    onChange={(e) => setCrop(e.target.value)}
                    className="w-full py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
                  >
                    <option value="Tomato">Tomato</option>
                    <option value="Cotton">Cotton</option>
                    <option value="Soybean">Soybean</option>
                  </select>
                </div>

                <div>
                  <label className="text-[#5c6f62] font-bold block mb-1">Priority:</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[#5c6f62] font-bold block mb-1">Scheduled Date:</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 bg-[#e8ede9] hover:bg-[#dce3dd] text-[#1e2e25] font-bold rounded-xl border border-[#d2dcd4]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#a4d65e] hover:bg-[#93c74d] text-[#1e2e25] font-extrabold rounded-xl shadow-xs"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
