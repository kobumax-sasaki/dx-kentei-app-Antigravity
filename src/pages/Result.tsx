import React, { useMemo, useState } from 'react';
import { Trophy, ArrowCounterClockwise, House, CheckCircle, XCircle, MinusCircle, CaretDown, CaretUp } from '@phosphor-icons/react';
import clsx from 'clsx';
import type { Question } from '../types';

interface ResultProps {
    score: number;
    total: number;
    questions: Question[];
    allQuestions: Question[];
    userAnswers: number[];
    onRetry: () => void;
    onHome: () => void;
}

interface KeywordStatus {
    keyword: string;
    status: 'passed' | 'failed' | 'untouched';
    category: string;
}

export const Result: React.FC<ResultProps> = ({ score, total, questions, allQuestions, userAnswers, onRetry, onHome }) => {
    const [showDetails, setShowDetails] = useState(false);

    const percentage = (score / total) * 100;

    let rank = 'B';
    let rankColor = 'text-blue-500';
    let message = 'あと少し！復習して苦手を克服しましょう。';

    if (percentage >= 90) {
        rank = 'S';
        rankColor = 'text-amber-500';
        message = '素晴らしい！DXマスター級の知識です。';
    } else if (percentage >= 80) {
        rank = 'A';
        rankColor = 'text-emerald-500';
        message = '合格圏内です！この調子で学習を続けましょう。';
    } else if (percentage < 60) {
        rank = 'C';
        rankColor = 'text-slate-500';
        message = '基礎からしっかり復習しましょう。';
    }

    // Calculate Keyword Status
    const keywordStats = useMemo(() => {
        const stats = new Map<string, KeywordStatus>();

        // 1. Initialize stats with all possible keywords from allQuestions
        allQuestions.forEach(q => {
            if (q.keywords) {
                q.keywords.forEach(k => {
                    if (!stats.has(k)) {
                        stats.set(k, { keyword: k, status: 'untouched', category: q.category });
                    }
                });
            }
        });

        // 2. Update status based on user performance in current session
        questions.forEach((q, idx) => {
            const userAnswer = userAnswers[idx];
            const isCorrect = userAnswer === q.correctAnswer;
            // Check if touched in this session
            const status: 'passed' | 'failed' | 'untouched' =
                idx < userAnswers.length
                    ? (isCorrect ? 'passed' : 'failed')
                    : 'untouched';

            if (q.keywords) {
                q.keywords.forEach(k => {
                    const current = stats.get(k);
                    if (current) {
                        // Priority logic:
                        // If result is failed, mark as failed (review needed).
                        // If result is passed, mark as passed ONLY IF not already failed.

                        if (status === 'failed') {
                            current.status = 'failed';
                        } else if (status === 'passed') {
                            if (current.status !== 'failed') {
                                current.status = 'passed';
                            }
                        }
                    } else {
                        // Fallback if keyword wasn't in allQuestions (shouldn't happen if data is consistent)
                        stats.set(k, { keyword: k, status, category: q.category });
                    }
                });
            }
        });

        return Array.from(stats.values()).sort((a, b) => a.category.localeCompare(b.category) || a.keyword.localeCompare(b.keyword));
    }, [questions, allQuestions, userAnswers]);

    return (
        <div className="max-w-2xl mx-auto text-center space-y-8 animate-fade-in pt-12 pb-24">
            <div className="glass-card rounded-[2rem] p-10 shadow-2xl relative overflow-hidden bg-white/95 border-white/60">
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-indigo-500/10 to-transparent" />

                <div className="mb-8 flex justify-center relative">
                    <div className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-full transform scale-150 animate-pulse-slow"></div>
                    <div className={clsx("w-32 h-32 rounded-full flex items-center justify-center bg-white shadow-xl relative z-10 border-4 border-white", rankColor)}>
                        <Trophy size={64} weight="duotone" className="animate-float" />
                    </div>
                </div>

                <h2 className="text-slate-400 font-bold mb-4 tracking-widest text-sm uppercase">Verification Complete</h2>

                <div className="flex items-end justify-center gap-3 mb-6 leading-none text-slate-800">
                    <span className="text-7xl font-black tracking-tight">{score}</span>
                    <span className="text-3xl font-bold text-slate-300 pb-2">/ {total}</span>
                </div>

                <div className="mb-10 relative">
                    <div className="absolute inset-0 bg-white/50 blur-xl"></div>
                    <span className={clsx("text-6xl font-black filter drop-shadow-sm relative z-10", rankColor)}>Rank {rank}</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8 text-xs font-medium text-slate-500 max-w-lg mx-auto bg-slate-100 p-2 rounded-lg">
                    <div className="flex flex-col items-center p-1"> <span className="text-amber-500 font-bold">Rank S</span> <span>90%~</span> </div>
                    <div className="flex flex-col items-center p-1"> <span className="text-emerald-500 font-bold">Rank A</span> <span>80%~</span> </div>
                    <div className="flex flex-col items-center p-1"> <span className="text-blue-500 font-bold">Rank B</span> <span>60%~</span> </div>
                    <div className="flex flex-col items-center p-1"> <span className="text-slate-500 font-bold">Rank C</span> <span>~59%</span> </div>
                </div>

                <p className="text-slate-600 font-medium bg-slate-50 p-6 rounded-2xl leading-relaxed border border-slate-200 shadow-inner">
                    {message}
                </p>

                {/* Syllabus Coverage Section */}
                <div className="mt-8 pt-8 border-t border-slate-100">
                    <button
                        onClick={() => setShowDetails(!showDetails)}
                        className="flex items-center justify-center gap-2 w-full text-slate-500 hover:text-indigo-600 transition-colors font-bold text-sm"
                    >
                        {showDetails ? 'シラバス単語帳を閉じる' : 'シラバス単語帳を確認する'}
                        {showDetails ? <CaretUp weight="bold" /> : <CaretDown weight="bold" />}
                    </button>

                    {showDetails && (
                        <div className="mt-6 text-left animate-slide-up overflow-hidden rounded-xl border border-slate-200 shadow-sm">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                                    <tr>
                                        <th className="p-3 w-12"></th>
                                        <th className="p-3">Keyword</th>
                                        <th className="p-3">Category</th>
                                        <th className="p-3 text-right">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 bg-white">
                                    {keywordStats.map((stat) => (
                                        <tr key={stat.keyword} className="hover:bg-slate-50/80 transition-colors">
                                            <td className="p-3 text-center">
                                                {stat.status === 'passed' && <CheckCircle size={18} weight="fill" className="text-emerald-500 inline-block" />}
                                                {stat.status === 'failed' && <XCircle size={18} weight="fill" className="text-rose-500 inline-block" />}
                                                {stat.status === 'untouched' && <MinusCircle size={18} weight="fill" className="text-slate-300 inline-block" />}
                                            </td>
                                            <td className={clsx("p-3 font-bold", stat.status === 'failed' ? 'text-rose-700' : 'text-slate-700')}>
                                                {stat.keyword}
                                            </td>
                                            <td className="p-3 text-slate-400 text-xs font-bold uppercase tracking-wider">
                                                {stat.category}
                                            </td>
                                            <td className="p-3 text-right">
                                                <span className={clsx(
                                                    "text-[10px] font-bold px-2 py-1 rounded-md inline-block min-w-[80px] text-center",
                                                    stat.status === 'passed' ? "bg-emerald-100 text-emerald-700" :
                                                        stat.status === 'failed' ? "bg-rose-100 text-rose-700" :
                                                            "bg-slate-100 text-slate-400"
                                                )}>
                                                    {stat.status === 'passed' ? 'MASTERED' : stat.status === 'failed' ? 'REVIEW' : 'UNTOUCHED'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <button
                    onClick={onRetry}
                    className="glass-panel text-indigo-700 font-bold py-4 rounded-2xl border border-white/60 shadow-lg flex flex-col items-center gap-2 transition-all hover:bg-white hover:-translate-y-1 bg-white/80"
                >
                    <ArrowCounterClockwise size={28} weight="bold" />
                    もう一度
                </button>
                <button
                    onClick={onHome}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-indigo-500/30 flex flex-col items-center gap-2 transition-all hover:-translate-y-1"
                >
                    <House size={28} weight="bold" />
                    ホームへ
                </button>
            </div>
        </div>
    );
};
