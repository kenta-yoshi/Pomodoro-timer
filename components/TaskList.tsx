import { useState } from 'react';
import { Task } from '../types';

interface TaskListProps {
  tasks: Task[];
  activeTaskId: string | null;
  onAddTask: (title: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onSelectTask: (id: string) => void;
}

export default function TaskList({
  tasks,
  activeTaskId,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onSelectTask,
}: TaskListProps) {
  const [newTask, setNewTask] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTask.trim()) {
      onAddTask(newTask.trim());
      setNewTask('');
    }
  };

  return (
    <div className="bg-white/60 backdrop-blur-md rounded-2xl border border-slate-100 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-slate-700 tracking-wide uppercase">
          タスク
        </h2>
        <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
          {tasks.filter((t) => !t.completed).length} 件
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="新しいタスクを追加..."
          className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl
            focus:bg-white focus:border-rose-400 focus:ring-4 focus:ring-rose-50
            outline-none transition-all duration-300 placeholder:text-slate-300"
        />
      </form>

      <div className="space-y-2 max-h-80 overflow-y-auto">
        {tasks.map((task) => (
          <div
            key={task.id}
            onClick={() => onSelectTask(task.id)}
            className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer
              transition-all duration-300 ${
                activeTaskId === task.id
                  ? 'bg-rose-50 border border-rose-200'
                  : 'hover:bg-slate-50 border border-transparent'
              }`}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleTask(task.id);
              }}
              className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center
                transition-all duration-300 ${
                  task.completed
                    ? 'bg-rose-500 border-rose-500 text-white'
                    : 'border-slate-300 hover:border-rose-400'
                }`}
            >
              {task.completed && (
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>

            <div className="flex-1 min-w-0">
              <p className={`text-sm truncate ${task.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                {task.title}
              </p>
              <p className="text-xs text-slate-400">
                {task.pomodoros} / {task.estimatedPomodoros} Poms
              </p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteTask(task.id);
              }}
              className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-500
                transition-all duration-200 p-1"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}

        {tasks.length === 0 && (
          <p className="text-center text-sm text-slate-300 py-6">
            タスクを追加してください
          </p>
        )}
      </div>
    </div>
  );
}
