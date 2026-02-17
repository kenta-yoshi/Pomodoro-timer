import { TimerMode } from '../types';
import { STROKE_COLORS, TIMER_CONFIG, MODE_LABELS } from '../constants';

interface TimerDisplayProps {
  mode: TimerMode;
  timeLeft: number;
  isActive: boolean;
}

export default function TimerDisplay({ mode, timeLeft, isActive }: TimerDisplayProps) {
  const totalSeconds = TIMER_CONFIG[mode];
  const progress = (timeLeft / totalSeconds) * 100;
  const radius = 135;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;
  const strokeColor = STROKE_COLORS[mode];

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="flex flex-col items-center">
      <p className="text-sm font-medium text-slate-400 tracking-widest uppercase mb-4">
        {MODE_LABELS[mode]}
      </p>
      <div className="relative w-72 h-72 lg:w-80 lg:h-80">
        <svg viewBox="0 0 320 320" className="w-full h-full -rotate-90">
          <circle
            cx="160"
            cy="160"
            r={radius}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="10"
          />
          <circle
            cx="160"
            cy="160"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="timer-circle"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-6xl font-bold tracking-tight text-slate-800">
            {display}
          </span>
          <div className="flex items-center gap-2 mt-3">
            <span
              className={`w-2 h-2 rounded-full ${
                isActive ? 'bg-green-400 animate-ping' : 'bg-slate-300'
              }`}
            />
            <span className="text-xs font-medium text-slate-400 tracking-[0.2em] uppercase">
              {isActive ? '集中中' : '停止中'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
