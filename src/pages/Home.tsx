import { Play, Timer, Trophy, BookOpen } from '@phosphor-icons/react';

import type { QuizResult } from '../types';

interface HomeProps {
    history: QuizResult[];
    onStart: (mode: 'practice' | 'exam') => void;
    onResume?: () => void;
    onSyllabus: () => void;
}

export const Home: React.FC<HomeProps> = ({ history, onStart, onResume, onSyllabus }) => {
    const lastScore = history.length > 0 ? history[history.length - 1].score : 0;
    const lastTotal = history.length > 0 ? history[history.length - 1].total : 0;

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            {/* Resume Button if session exists */}
            {onResume && (
                <div className="max-w-md mx-auto">
                    <button
                        onClick={onResume}
                        className="w-full relative group overflow-hidden rounded-2xl p-[2px] shadow-xl hover:-translate-y-1 transition-all"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400 animate-gradient-x opacity-100" />
                        <div className="relative bg-white/95 backdrop-blur-xl rounded-2xl p-6 flex items-center justify-between transition-all">
                            <div className="flex flex-col text-left">
                                <span className="font-bold text-amber-600 text-xs tracking-wider uppercase mb-1">Session Paused</span>
                                <span className="font-black text-slate-800 text-xl">試験を再開する</span>
                            </div>
                            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 shadow-sm">
                                <Play size={24} weight="fill" />
                            </div>
                        </div>
                    </button>
                </div>
            )}

            <section className="grid md:grid-cols-5 gap-6">
                {/* Main Action Card */}
                <div className="md:col-span-3 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-110 duration-700 pointer-events-none"></div>

                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                            <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold mb-4 border border-white/10">
                                DX CERTIFICATION
                            </div>
                            <h2 className="text-3xl md:text-4xl font-extrabold mb-3 tracking-tight leading-tight">
                                未来を拓く<br />知識を身につけよう
                            </h2>
                            <p className="text-indigo-100 text-base md:text-lg max-w-sm leading-relaxed">
                                DX検定合格に向けた最短ルート。<br />毎日の学習がキャリアを変える。
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 mt-8">
                            <button
                                onClick={() => onStart('practice')}
                                className="flex-1 bg-white text-indigo-700 hover:bg-indigo-50 rounded-xl p-4 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3 group/btn"
                            >
                                <div className="p-2 bg-indigo-100 rounded-lg group-hover/btn:bg-indigo-200 transition-colors">
                                    <Play size={24} weight="fill" />
                                </div>
                                <div className="text-left">
                                    <span className="block font-bold text-lg">学習モード</span>
                                    <span className="block text-xs text-indigo-400 font-medium">手軽に5問で特訓</span>
                                </div>
                            </button>
                            <button
                                onClick={() => onStart('exam')}
                                className="flex-1 bg-indigo-800/40 hover:bg-indigo-900/40 backdrop-blur-md border border-white/20 rounded-xl p-4 transition-all hover:border-white/40 flex items-center justify-center gap-3 group/btn"
                            >
                                <div className="p-2 bg-white/10 rounded-lg group-hover/btn:bg-white/20 transition-colors">
                                    <Timer size={24} weight="fill" />
                                </div>
                                <div className="text-left text-white">
                                    <span className="block font-bold text-lg">本番モード</span>
                                    <span className="block text-xs text-indigo-200 font-medium">60分・120問の実戦</span>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Stats Column */}
                <div className="md:col-span-2 space-y-6 flex flex-col">
                    <div className="glass-card p-6 rounded-3xl flex items-center justify-between relative overflow-hidden flex-1 bg-white/80">
                        <div className="absolute right-0 bottom-0 text-slate-100 -mr-4 -mb-4">
                            <Trophy size={140} weight="duotone" />
                        </div>
                        <div className="relative z-10 w-full">
                            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">LAST SCORE</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-5xl font-black text-slate-800 tracking-tight">
                                    {history.length > 0 ? lastScore : '-'}
                                </span>
                                <span className="text-xl font-bold text-slate-400">
                                    / {history.length > 0 ? lastTotal : '-'}
                                </span>
                            </div>
                            <div className="mt-4 pt-4 border-t border-slate-100 w-full">
                                <div className="text-xs font-bold text-indigo-500 flex items-center gap-1">
                                    TOTAL PLAYS: {history.length}
                                </div>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={onSyllabus}
                        className="glass-card p-6 rounded-3xl flex items-center justify-between relative overflow-hidden bg-white/80 hover:bg-white/90 transition-all hover:-translate-y-1 group text-left shadow-lg"
                    >
                        <div className="absolute right-0 bottom-0 text-indigo-100 -mr-4 -mb-4 transition-colors group-hover:text-indigo-200">
                            <BookOpen size={100} weight="duotone" />
                        </div>
                        <div className="relative z-10">
                            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Study Tools</p>
                            <h3 className="text-2xl font-black text-slate-800 mb-1">シラバス単語帳</h3>
                            <p className="text-xs text-slate-500 font-medium">公式シラバスV5 知識項目の一覧</p>
                        </div>
                        <div className="relative z-10 w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                            <BookOpen size={24} weight="fill" />
                        </div>
                    </button>
                </div>
            </section>

            <section className="glass-panel p-8 rounded-3xl bg-white/70">
                <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <BookOpen size={24} className="text-indigo-500" />
                    出題カテゴリー
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-gradient-to-r from-blue-50 to-blue-100/50 p-4 rounded-xl border border-blue-100">
                        <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
                            技術 (Technology)
                        </h4>
                        <p className="text-xs text-blue-600 leading-relaxed">
                            AI, IoT, Cloud, Security, Network, Big Data...
                        </p>
                    </div>
                    <div className="bg-gradient-to-r from-emerald-50 to-emerald-100/50 p-4 rounded-xl border border-emerald-100">
                        <h4 className="font-bold text-emerald-800 mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
                            ビジネス (Business)
                        </h4>
                        <p className="text-xs text-emerald-600 leading-relaxed">
                            DX Strategy, Service, Product, Process, Trend...
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};
