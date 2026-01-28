import React, { useState } from 'react';
import type { Question } from '../types';
import { CheckCircle, XCircle, ArrowRight } from '@phosphor-icons/react';
import clsx from 'clsx';

interface QuizProps {
    question: Question;
    currentIndex: number;
    totalQuestions: number;
    onAnswer: (index: number) => void;
    timeLeft?: number | null; // Seconds
    onSuspend?: () => void;
    onQuit: () => void;
}

export const Quiz: React.FC<QuizProps> = ({ question, currentIndex, totalQuestions, onAnswer, timeLeft, onSuspend, onQuit }) => {
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [showExplanation, setShowExplanation] = useState(false);

    const handleOptionClick = (index: number) => {
        if (showExplanation) return;
        setSelectedOption(index);
        setShowExplanation(true);
    };

    const handleNext = () => {
        if (selectedOption !== null) {
            onAnswer(selectedOption);
            setSelectedOption(null);
            setShowExplanation(false);
        }
    };

    const isCorrect = selectedOption === question.correctAnswer;

    // Format seconds to mm:ss
    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-in pb-24 relative">
            {/* Header Actions */}
            <div className="absolute top-0 right-0 -mt-12 flex gap-2 z-20">
                {onSuspend && (
                    <button
                        onClick={onSuspend}
                        className="text-xs font-bold text-slate-500 hover:text-indigo-600 bg-white/50 hover:bg-white px-4 py-2 rounded-lg transition-colors border border-slate-200 shadow-sm backdrop-blur-sm"
                    >
                        中断して終了
                    </button>
                )}
                <button
                    onClick={onQuit}
                    className="text-xs font-bold text-slate-500 hover:text-rose-600 bg-white/50 hover:bg-white px-4 py-2 rounded-lg transition-colors border border-slate-200 shadow-sm backdrop-blur-sm"
                >
                    やめる
                </button>
            </div>

            {/* Progress Header */}
            <div className="flex items-center justify-between mb-2">
                <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-300 tracking-widest uppercase mb-1 drop-shadow-md">Question</span>
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-white drop-shadow-md">{currentIndex + 1}</span>
                        <span className="text-xl font-bold text-slate-400 drop-shadow-sm">/ {totalQuestions}</span>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                    <div className="px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-white border border-white/20 shadow-lg">
                        {question.field || question.category}
                    </div>
                    {timeLeft !== undefined && timeLeft !== null && (
                        <div className={clsx(
                            "px-4 py-1.5 backdrop-blur-md rounded-full text-lg font-black border shadow-lg flex items-center gap-2",
                            timeLeft < 300 ? "bg-rose-500/20 text-rose-200 border-rose-500/50 animate-pulse" : "bg-indigo-900/40 text-indigo-100 border-indigo-400/30"
                        )}>
                            <span>⏰</span>
                            <span>{formatTime(timeLeft)}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-700/50 h-2 rounded-full overflow-hidden backdrop-blur-sm shadow-inner border border-white/5">
                <div
                    className="bg-indigo-500 h-full transition-all duration-700 ease-out shadow-[0_0_15px_rgba(99,102,241,0.8)]"
                    style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
                />
            </div>

            <div className="flex flex-col gap-8">
                {/* Question Area */}
                <div className="w-full">
                    <div className="glass-card p-8 md:p-10 rounded-3xl min-h-[180px] flex flex-col items-center justify-center relative group bg-white/95 shadow-xl border-white/60">

                        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-relaxed text-center relative z-10 whitespace-pre-wrap">
                            {question.text}
                        </h2>
                    </div>
                </div>

                {/* Options Area */}
                <div className="w-full flex flex-col gap-4">
                    {question.options.map((option, index) => {
                        let stateStyles = 'border-white/40 bg-white/90 hover:bg-white hover:border-indigo-400 hover:scale-[1.01] text-slate-900 shadow-lg';

                        if (showExplanation) {
                            if (index === question.correctAnswer) {
                                stateStyles = 'border-emerald-500 bg-emerald-100 text-emerald-900 font-bold shadow-xl ring-2 ring-emerald-500/50';
                            } else if (index === selectedOption) {
                                stateStyles = 'border-rose-500 bg-rose-100 text-rose-900 shadow-xl ring-2 ring-rose-500/50';
                            } else {
                                stateStyles = 'opacity-50 border-transparent bg-slate-200 text-slate-500 grayscale';
                            }
                        }

                        if (selectedOption !== null && !showExplanation && index === selectedOption) {
                            stateStyles = 'border-indigo-600 bg-indigo-100 text-indigo-900 shadow-xl transform scale-[1.02] ring-2 ring-indigo-600/50';
                        }

                        return (
                            <button
                                key={index}
                                onClick={() => handleOptionClick(index)}
                                disabled={showExplanation}
                                className={clsx(
                                    "w-full text-left p-5 md:p-6 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between group backdrop-blur-sm",
                                    stateStyles
                                )}
                            >
                                <div className="flex items-center gap-5">
                                    <span className={clsx(
                                        "w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold border-2 transition-colors shrink-0 shadow-sm",
                                        showExplanation && index === question.correctAnswer ? "border-emerald-600 bg-emerald-600 text-white" :
                                            showExplanation && index === selectedOption ? "border-rose-600 bg-rose-600 text-white" :
                                                "border-slate-300 bg-slate-100 text-slate-500 group-hover:border-indigo-500 group-hover:text-indigo-600 group-hover:bg-white"
                                    )}>
                                        {index + 1}
                                    </span>
                                    <span className="text-lg md:text-xl font-medium leading-snug">{option}</span>
                                </div>

                                <div className="opacity-0 transform translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 shrink-0 ml-4">
                                    {showExplanation && index === question.correctAnswer ? (
                                        <CheckCircle size={32} weight="fill" className="text-emerald-600 animate-pulse-slow block opacity-100" />
                                    ) : showExplanation && index === selectedOption ? (
                                        <XCircle size={32} weight="fill" className="text-rose-600 block opacity-100" />
                                    ) : (
                                        <div className="w-6 h-6 rounded-full border-2 border-indigo-200"></div>
                                    )}
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {showExplanation && (
                <div className="glass-panel border-t-4 border-indigo-500 p-8 rounded-3xl animate-slide-up shadow-2xl relative overflow-hidden bg-white/95">
                    <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                        <div className={clsx("transform scale-150 rotate-12", isCorrect ? "text-emerald-500" : "text-rose-500")}>
                            {isCorrect ? <CheckCircle size={120} weight="duotone" /> : <XCircle size={120} weight="duotone" />}
                        </div>
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                            <span className={clsx("font-black text-2xl tracking-tight", isCorrect ? "text-emerald-700" : "text-rose-700")}>
                                {isCorrect ? "正解 !! Result" : "不正解..."}
                            </span>
                        </div>

                        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 mb-8 shadow-inner">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">EXPLANATION</span>
                            <p className="text-slate-900 leading-relaxed text-base md:text-lg font-normal">
                                {question.explanation}
                            </p>
                        </div>

                        <div className="flex justify-end">
                            <button
                                onClick={handleNext}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-3 transition-all hover:shadow-xl hover:-translate-y-1 hover:shadow-indigo-500/30 text-lg shadow-lg"
                            >
                                次の問題へ <ArrowRight weight="bold" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
