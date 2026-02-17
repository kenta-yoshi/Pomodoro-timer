import { useState, useEffect, useCallback, useRef } from 'react';
import { TimerMode, Task } from './types';
import { TIMER_CONFIG, MODE_LABELS, THEME_COLORS, GRADIENT_COLORS } from './constants';
import TimerDisplay from './components/TimerDisplay';
import TaskList from './components/TaskList';
import StatsPanel from './components/StatsPanel';

const NOTIFICATION_SOUND = 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3';

export default function App() {
  const [mode, setMode] = useState<TimerMode>(TimerMode.WORK);
  const [timeLeft, setTimeLeft] = useState(TIMER_CONFIG[TimerMode.WORK]);
  const [isActive, setIsActive] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [completedSessions, setCompletedSessions] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const playSound = useCallback(() => {
    const audio = new Audio(NOTIFICATION_SOUND);
    audio.volume = 0.5;
    audio.play().catch(() => {});
  }, []);

  const switchMode = useCallback(
    (newMode: TimerMode) => {
      setMode(newMode);
      setTimeLeft(TIMER_CONFIG[newMode]);
      setIsActive(false);
    },
    []
  );

  const handleSessionComplete = useCallback(() => {
    playSound();
    if (mode === TimerMode.WORK) {
      setCompletedSessions((prev) => prev + 1);
      if (activeTaskId) {
        setTasks((prev) =>
          prev.map((t) =>
            t.id === activeTaskId ? { ...t, pomodoros: t.pomodoros + 1 } : t
          )
        );
      }
      const nextSessions = completedSessions + 1;
      if (nextSessions % 4 === 0) {
        switchMode(TimerMode.LONG_BREAK);
      } else {
        switchMode(TimerMode.SHORT_BREAK);
      }
    } else {
      switchMode(TimerMode.WORK);
    }
  }, [mode, activeTaskId, completedSessions, playSound, switchMode]);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive]);

  useEffect(() => {
    if (timeLeft === 0 && !isActive) {
      handleSessionComplete();
    }
  }, [timeLeft, isActive, handleSessionComplete]);

  const handleReset = () => {
    setIsActive(false);
    setTimeLeft(TIMER_CONFIG[mode]);
  };

  const handleSkip = () => {
    setIsActive(false);
    handleSessionComplete();
  };

  const addTask = (title: string) => {
    const task: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      pomodoros: 0,
      estimatedPomodoros: 4,
    };
    setTasks((prev) => [...prev, task]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (activeTaskId === id) setActiveTaskId(null);
  };

  const selectTask = (id: string) => {
    setActiveTaskId(activeTaskId === id ? null : id);
  };

  const modes = [TimerMode.WORK, TimerMode.SHORT_BREAK, TimerMode.LONG_BREAK];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${GRADIENT_COLORS[mode]} mode-transition`}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Pomodoro Timer
          </h1>
          <p className="text-sm text-slate-400 mt-1">集中と休憩のリズムを作ろう</p>
        </header>

        {/* Mode Selector */}
        <div className="flex justify-center gap-2 mb-8">
          {modes.map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300
                active:scale-95 ${
                  mode === m
                    ? `${THEME_COLORS[m]} text-white shadow-lg`
                    : 'bg-white/60 text-slate-500 hover:bg-white/80'
                }`}
            >
              {MODE_LABELS[m]}
            </button>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Tasks */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <TaskList
              tasks={tasks}
              activeTaskId={activeTaskId}
              onAddTask={addTask}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
              onSelectTask={selectTask}
            />
          </div>

          {/* Center: Timer */}
          <div className="lg:col-span-4 order-1 lg:order-2 flex flex-col items-center">
            <div className="bg-white/40 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/50">
              <TimerDisplay mode={mode} timeLeft={timeLeft} isActive={isActive} />

              {/* Controls */}
              <div className="flex items-center justify-center gap-4 mt-6">
                <button
                  onClick={handleReset}
                  className="w-12 h-12 rounded-2xl bg-white/70 text-slate-500 hover:bg-white
                    flex items-center justify-center transition-all duration-300 active:scale-95
                    shadow-sm hover:shadow-md"
                  title="リセット"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>

                <button
                  onClick={() => setIsActive(!isActive)}
                  className={`w-16 h-16 rounded-[3rem] ${THEME_COLORS[mode]} text-white
                    flex items-center justify-center transition-all duration-300 active:scale-95
                    shadow-xl hover:shadow-2xl`}
                  title={isActive ? '一時停止' : '開始'}
                >
                  {isActive ? (
                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                      <rect x="6" y="4" width="4" height="16" rx="1" />
                      <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                  ) : (
                    <svg className="w-7 h-7 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </button>

                <button
                  onClick={handleSkip}
                  className="w-12 h-12 rounded-2xl bg-white/70 text-slate-500 hover:bg-white
                    flex items-center justify-center transition-all duration-300 active:scale-95
                    shadow-sm hover:shadow-md"
                  title="スキップ"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5 4l10 8-10 8V4zm12 0v16h2V4h-2z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Active Task Indicator */}
            {activeTaskId && (
              <div className="mt-4 px-4 py-2 bg-white/60 backdrop-blur-md rounded-xl border border-white/50 text-center">
                <p className="text-xs text-slate-400">現在のタスク</p>
                <p className="text-sm font-medium text-slate-700 truncate max-w-xs">
                  {tasks.find((t) => t.id === activeTaskId)?.title}
                </p>
              </div>
            )}
          </div>

          {/* Right: Stats */}
          <div className="lg:col-span-4 order-3">
            <StatsPanel
              completedSessions={completedSessions}
              tasks={tasks}
              mode={mode}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
