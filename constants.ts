import { TimerMode } from './types';

export const TIMER_CONFIG: Record<TimerMode, number> = {
  [TimerMode.WORK]: 25 * 60,
  [TimerMode.SHORT_BREAK]: 5 * 60,
  [TimerMode.LONG_BREAK]: 15 * 60,
};

export const MODE_LABELS: Record<TimerMode, string> = {
  [TimerMode.WORK]: '集中タイム',
  [TimerMode.SHORT_BREAK]: '短い休憩',
  [TimerMode.LONG_BREAK]: '長い休憩',
};

export const THEME_COLORS: Record<TimerMode, string> = {
  [TimerMode.WORK]: 'bg-rose-500',
  [TimerMode.SHORT_BREAK]: 'bg-teal-500',
  [TimerMode.LONG_BREAK]: 'bg-indigo-500',
};

export const GRADIENT_COLORS: Record<TimerMode, string> = {
  [TimerMode.WORK]: 'from-rose-50 to-rose-100',
  [TimerMode.SHORT_BREAK]: 'from-teal-50 to-teal-100',
  [TimerMode.LONG_BREAK]: 'from-indigo-50 to-indigo-100',
};

export const STROKE_COLORS: Record<TimerMode, string> = {
  [TimerMode.WORK]: '#f43f5e',
  [TimerMode.SHORT_BREAK]: '#14b8a6',
  [TimerMode.LONG_BREAK]: '#6366f1',
};

export const ACCENT_COLORS: Record<TimerMode, { bg: string; border: string; text: string }> = {
  [TimerMode.WORK]: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-600' },
  [TimerMode.SHORT_BREAK]: { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-600' },
  [TimerMode.LONG_BREAK]: { bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-600' },
};
