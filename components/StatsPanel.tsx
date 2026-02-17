import { Task, TimerMode } from '../types';
import { ACCENT_COLORS } from '../constants';

interface StatsPanelProps {
  completedSessions: number;
  tasks: Task[];
  mode: TimerMode;
}

const TIPS: Record<TimerMode, string[]> = {
  [TimerMode.WORK]: [
    '深呼吸をして、目の前の1つのことに集中しましょう。',
    'スマホを遠くに置くと集中力がアップします。',
    '小さなゴールを設定して取り組みましょう。',
    '姿勢を正すと頭もスッキリします。',
    'BGMを活用して集中モードに入りましょう。',
  ],
  [TimerMode.SHORT_BREAK]: [
    '遠くの景色を見て目を休めましょう。',
    '軽いストレッチで体をほぐしましょう。',
    '水を一杯飲んでリフレッシュしましょう。',
    '深呼吸を5回してリラックスしましょう。',
  ],
  [TimerMode.LONG_BREAK]: [
    '少し歩いて気分転換しましょう。',
    '好きな飲み物でゆっくり休憩しましょう。',
    '窓を開けて新鮮な空気を吸いましょう。',
    '軽い運動で血流を良くしましょう。',
  ],
};

export default function StatsPanel({ completedSessions, tasks, mode }: StatsPanelProps) {
  const completedTasks = tasks.filter((t) => t.completed).length;
  const accent = ACCENT_COLORS[mode];
  const tipList = TIPS[mode];
  const tip = tipList[completedSessions % tipList.length];

  return (
    <div className="space-y-4">
      <div className="bg-white/60 backdrop-blur-md rounded-2xl border border-slate-100 p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-700 tracking-wide uppercase mb-4">
          統計
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <div className={`${accent.bg} rounded-xl p-4 text-center`}>
            <p className={`text-2xl font-bold ${accent.text}`}>{completedSessions}</p>
            <p className="text-xs text-slate-500 mt-1">完了セッション</p>
          </div>
          <div className={`${accent.bg} rounded-xl p-4 text-center`}>
            <p className={`text-2xl font-bold ${accent.text}`}>{completedTasks}</p>
            <p className="text-xs text-slate-500 mt-1">完了タスク</p>
          </div>
        </div>
      </div>

      <div className={`${accent.bg} rounded-2xl border ${accent.border} p-5`}>
        <p className="text-xs font-semibold text-slate-500 tracking-wide uppercase mb-2">
          {mode === TimerMode.WORK ? 'フォーカスTip' : 'リフレッシュTip'}
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">{tip}</p>
      </div>
    </div>
  );
}
