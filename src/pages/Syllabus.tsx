import React, { useState, useMemo } from 'react';
import syllabusData from '../data/syllabus.json';
import questionsData from '../data/questions.json';
import { ArrowLeft, CheckCircle, Circle, X, Info, MagnifyingGlass, Funnel, Broom, PencilLine, FloppyDisk, ArrowsCounterClockwise } from '@phosphor-icons/react';

interface SyllabusItem {
    category: string;
    macro: string;
    micro: string;
    description: string;
    keywords: {
        keyword: string;
        covered: boolean;
    }[];
}

interface SyllabusProps {
    onBack: () => void;
}

export const Syllabus: React.FC<SyllabusProps> = ({ onBack }) => {
    const data = syllabusData as SyllabusItem[];
    const [selectedKeyword, setSelectedKeyword] = useState<string | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editValues, setEditValues] = useState<{ pref: string; bg: string; current: string; future: string }>({
        pref: '', bg: '', current: '', future: ''
    });

    // Load user explanations from localStorage
    const [userExplanations, setUserExplanations] = useState<Record<string, string>>(() => {
        try {
            const saved = localStorage.getItem('user_keyword_explanations');
            return saved ? JSON.parse(saved) : {};
        } catch (e) {
            console.error('Failed to parse user explanations from localStorage', e);
            return {};
        }
    });

    const [searchQuery, setSearchQuery] = useState('');
    const [filterCategory, setFilterCategory] = useState<'all' | '技術' | 'ビジネス'>('all');
    const [filterStatus, setFilterStatus] = useState<'all' | 'covered' | 'uncovered'>('all');

    // Create a lookup map for keywords to their detailed explanations
    const keywordLookup = useMemo(() => {
        const lookup: Record<string, string> = {};

        // 1. Base explanations from questionsData
        questionsData.forEach(q => {
            q.keywords?.forEach(k => {
                const hasNewStyle = q.explanation.includes('【');
                const hasOldStyle = q.explanation.includes('背景には');
                const currentHasNew = lookup[k]?.includes('【');
                const currentHasOld = lookup[k]?.includes('背景には');

                if (!lookup[k] ||
                    (hasNewStyle && !currentHasNew) ||
                    (!hasNewStyle && hasOldStyle && !currentHasOld) ||
                    (hasNewStyle === currentHasNew && hasOldStyle === currentHasOld && lookup[k].length < q.explanation.length)) {
                    lookup[k] = q.explanation;
                }
            });
        });

        // 2. Override with user-edited explanations
        Object.entries(userExplanations).forEach(([k, exp]) => {
            lookup[k] = exp;
        });

        return lookup;
    }, [userExplanations]);

    // Filtered data
    const filteredData = useMemo(() => {
        return data.map(item => {
            // Filter categories first
            if (filterCategory !== 'all' && item.category !== filterCategory) return null;

            const filteredKeywords = item.keywords.filter(k => {
                // Search query match
                const matchesSearch = k.keyword.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    (keywordLookup[k.keyword]?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);

                // Status match
                const matchesStatus =
                    filterStatus === 'all' ||
                    (filterStatus === 'covered' && k.covered) ||
                    (filterStatus === 'uncovered' && !k.covered);

                return matchesSearch && matchesStatus;
            });

            if (filteredKeywords.length === 0 && searchQuery !== '') return null;
            if (filteredKeywords.length === 0 && filterStatus !== 'all') return null;

            return { ...item, keywords: filteredKeywords };
        }).filter((item): item is SyllabusItem => item !== null);
    }, [data, searchQuery, filterCategory, filterStatus, keywordLookup]);

    // Calculate total stats
    const totalKeywords = data.reduce((acc, item) => acc + item.keywords.length, 0);
    const coveredKeywords = data.reduce((acc, item) => acc + item.keywords.filter(k => k.covered).length, 0);
    const coverageRate = totalKeywords > 0 ? Math.round((coveredKeywords / totalKeywords) * 100) : 0;

    const selectedExplanation = selectedKeyword ? keywordLookup[selectedKeyword] : null;

    // Handle editing
    const handleEditStart = () => {
        if (!selectedKeyword) return;
        const exp = selectedExplanation || '';
        const parts = exp.split(/[【】]/).map(p => p.trim());

        let pref = '', bg = '', current = '', future = '';

        if (!exp.includes('【')) {
            pref = exp;
        } else {
            // Very simple parser for the structured format
            if (parts.length > 0 && !['背景', '現状', '今後'].includes(parts[0])) {
                pref = parts[0];
            }
            for (let i = 0; i < parts.length; i++) {
                if (parts[i] === '背景' && i + 1 < parts.length) bg = parts[i + 1];
                if (parts[i] === '現状' && i + 1 < parts.length) current = parts[i + 1];
                if (parts[i] === '今後' && i + 1 < parts.length) future = parts[i + 1];
            }
        }

        setEditValues({ pref, bg, current, future });
        setIsEditing(true);
    };

    const handleSave = () => {
        if (!selectedKeyword) return;

        const newExp = `${editValues.pref}\n【背景】${editValues.bg}\n【現状】${editValues.current}\n【今後】${editValues.future}`;
        const newUserExplanations = { ...userExplanations, [selectedKeyword]: newExp };

        setUserExplanations(newUserExplanations);
        localStorage.setItem('user_keyword_explanations', JSON.stringify(newUserExplanations));
        setIsEditing(false);
    };

    const handleReset = () => {
        if (!selectedKeyword) return;
        const newUserExplanations = { ...userExplanations };
        delete newUserExplanations[selectedKeyword];

        setUserExplanations(newUserExplanations);
        localStorage.setItem('user_keyword_explanations', JSON.stringify(newUserExplanations));
        setIsEditing(false);
    };

    const resetFilters = () => {
        setSearchQuery('');
        setFilterCategory('all');
        setFilterStatus('all');
    };

    return (
        <div className="max-w-6xl mx-auto pb-24 animate-fade-in space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center gap-6 mb-4">
                <div className="flex items-center gap-4">
                    <button
                        onClick={onBack}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors text-white"
                    >
                        <ArrowLeft size={32} />
                    </button>
                    <div>
                        <h1 className="text-3xl font-black text-white drop-shadow-md">シラバス単語帳</h1>
                        <p className="text-slate-300">DX推進パスポート シラバスV5 対応</p>
                    </div>
                </div>

                <div className="flex-1 flex gap-4">
                    <div className="relative flex-1 group">
                        <MagnifyingGlass
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-400 transition-colors"
                            size={20}
                        />
                        <input
                            type="text"
                            placeholder="キーワードや解説から検索..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white/10 border border-white/20 backdrop-blur-md text-white px-12 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:bg-white/20 transition-all placeholder:text-slate-400"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                            >
                                <X size={18} />
                            </button>
                        )}
                    </div>
                </div>

                <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 flex items-center gap-4">
                    <div>
                        <div className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-0.5">Coverage</div>
                        <div className="text-2xl font-black text-white flex items-baseline gap-1">
                            {coverageRate}<span className="text-sm text-emerald-400 font-bold">%</span>
                        </div>
                    </div>
                    <div className="h-8 w-[1px] bg-white/10"></div>
                    <div className="text-right">
                        <div className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-0.5">Mastered</div>
                        <div className="text-xl font-bold text-white">
                            {coveredKeywords}<span className="text-xs text-slate-400 ml-1">/ {totalKeywords}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="flex flex-wrap items-center gap-3 bg-white/5 backdrop-blur-sm p-3 rounded-2xl border border-white/10">
                <div className="flex items-center gap-2 px-3 py-1.5 text-slate-400 bg-white/5 rounded-xl border border-white/5">
                    <Funnel size={16} weight="fill" />
                    <span className="text-xs font-bold uppercase tracking-wider">Filters</span>
                </div>

                <div className="flex gap-1 p-1 bg-black/20 rounded-xl border border-white/5">
                    {(['all', '技術', 'ビジネス'] as const).map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilterCategory(cat)}
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filterCategory === cat
                                ? 'bg-indigo-500 text-white shadow-lg'
                                : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            {cat === 'all' ? 'すべて' : cat}
                        </button>
                    ))}
                </div>

                <div className="flex gap-1 p-1 bg-black/20 rounded-xl border border-white/5">
                    {(['all', 'covered', 'uncovered'] as const).map(status => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filterStatus === status
                                ? 'bg-emerald-500 text-white shadow-lg'
                                : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            {status === 'all' ? '全体' : status === 'covered' ? '習得済み' : '未習得'}
                        </button>
                    ))}
                </div>

                {(searchQuery || filterCategory !== 'all' || filterStatus !== 'all') && (
                    <button
                        onClick={resetFilters}
                        className="ml-auto flex items-center gap-2 px-4 py-2 text-xs font-bold text-rose-400 hover:text-rose-300 transition-colors"
                    >
                        <Broom size={16} />
                        フィルターをリセット
                    </button>
                )}
            </div>

            {/* Results Info */}
            {searchQuery && (
                <div className="text-sm text-slate-300 font-medium px-1">
                    「<span className="text-white font-bold">{searchQuery}</span>」の検索結果:
                    <span className="text-indigo-400 font-bold ml-2">
                        {filteredData.reduce((acc, item) => acc + item.keywords.length, 0)} 件
                    </span>
                </div>
            )}

            {/* Table Card */}
            <div className="glass-card rounded-3xl overflow-hidden bg-white shadow-2xl border-white/60">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] uppercase tracking-[0.2em] font-black">
                                <th className="p-5 whitespace-nowrap w-24">区分</th>
                                <th className="p-5 whitespace-nowrap w-48">大分類</th>
                                <th className="p-5 whitespace-nowrap w-48">中分類</th>
                                <th className="p-5 min-w-[300px]">知識項目 (Keywords)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredData.length > 0 ? filteredData.map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="p-5 align-top">
                                        <span className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${row.category === '技術' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                                            }`}>
                                            {row.category}
                                        </span>
                                    </td>
                                    <td className="p-5 align-top text-sm font-black text-slate-800">
                                        {row.macro.replace(/^[A-Z]_/, '')}
                                    </td>
                                    <td className="p-5 align-top">
                                        <div className="flex flex-col gap-1">
                                            <span className="font-black text-sm text-indigo-900 leading-tight">
                                                {row.micro.replace(/^[A-Z0-9]+_/, '')}
                                            </span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                                                {row.description}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="p-5 align-top">
                                        <div className="flex flex-wrap gap-2">
                                            {row.keywords.map((k, kIdx) => (
                                                <button
                                                    key={kIdx}
                                                    onClick={() => setSelectedKeyword(k.keyword)}
                                                    className={`
                                                        px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-2.5 transition-all
                                                        hover:scale-105 active:scale-95 cursor-pointer shadow-sm
                                                        ${k.covered
                                                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:border-emerald-400'
                                                            : 'bg-white border-slate-200 text-slate-500 hover:border-slate-400'
                                                        }
                                                    `}
                                                >
                                                    {k.covered ? (
                                                        <CheckCircle weight="fill" className="text-emerald-500" size={16} />
                                                    ) : (
                                                        <Circle className="text-slate-300" size={16} />
                                                    )}
                                                    {k.keyword}
                                                </button>
                                            ))}
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={4} className="p-24 text-center">
                                        <div className="flex flex-col items-center gap-4 text-slate-400">
                                            <MagnifyingGlass size={48} weight="thin" />
                                            <div className="text-lg font-bold">一致するキーワードが見つかりませんでした</div>
                                            <button
                                                onClick={resetFilters}
                                                className="text-indigo-500 font-bold hover:underline"
                                            >
                                                フィルターを解除する
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Keyword Detail Modal */}
            {selectedKeyword && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-fade-in shadow-2xl">
                    <div
                        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
                        onClick={() => { setSelectedKeyword(null); setIsEditing(false); }}
                    ></div>
                    <div className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-scale-up border border-white/20">
                        {/* Modal Header */}
                        <div className="bg-slate-900 p-8 flex items-center justify-between text-white border-b border-white/10">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-indigo-500/20 rounded-2xl">
                                    <Info size={28} className="text-indigo-400" weight="fill" />
                                </div>
                                <div className="flex flex-col">
                                    <h2 className="text-2xl font-black tracking-tight">{selectedKeyword}</h2>
                                    <div className="flex items-center gap-2 mt-1">
                                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">Syllabus Keyword Insight</p>
                                        {selectedKeyword && userExplanations[selectedKeyword] && (
                                            <span className="text-[10px] bg-amber-500/20 text-amber-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Edited</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                {!isEditing ? (
                                    <button
                                        onClick={handleEditStart}
                                        className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all text-sm font-bold border border-white/10"
                                    >
                                        <PencilLine size={18} />
                                        <span>編集</span>
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleReset}
                                        className="flex items-center gap-2 px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 rounded-xl transition-all text-sm font-bold border border-rose-500/20 text-rose-400"
                                    >
                                        <ArrowsCounterClockwise size={18} />
                                        <span>デフォルトに戻す</span>
                                    </button>
                                )}
                                <button
                                    onClick={() => { setSelectedKeyword(null); setIsEditing(false); }}
                                    className="p-3 hover:bg-white/10 rounded-2xl transition-colors"
                                >
                                    <X size={28} />
                                </button>
                            </div>
                        </div>

                        {/* Modal Content */}
                        <div className="p-10 max-h-[70vh] overflow-y-auto custom-scrollbar">
                            {isEditing ? (
                                <div className="space-y-8 animate-fade-in">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">特徴</label>
                                        <textarea
                                            value={editValues.pref}
                                            onChange={(e) => setEditValues({ ...editValues, pref: e.target.value })}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-700 min-h-[100px] focus:ring-2 focus:ring-indigo-500/50 focus:outline-none transition-all font-medium text-base"
                                            placeholder="キーワードの特徴を入力..."
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-blue-500 ml-1">背景</label>
                                        <textarea
                                            value={editValues.bg}
                                            onChange={(e) => setEditValues({ ...editValues, bg: e.target.value })}
                                            className="w-full bg-blue-50/30 border border-blue-100 rounded-2xl p-5 text-slate-700 min-h-[100px] focus:ring-2 focus:ring-blue-500/50 focus:outline-none transition-all font-medium text-base"
                                            placeholder="背景（なぜ必要か）を入力..."
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-emerald-500 ml-1">現状</label>
                                        <textarea
                                            value={editValues.current}
                                            onChange={(e) => setEditValues({ ...editValues, current: e.target.value })}
                                            className="w-full bg-emerald-50/30 border border-emerald-100 rounded-2xl p-5 text-slate-700 min-h-[100px] focus:ring-2 focus:ring-emerald-500/50 focus:outline-none transition-all font-medium text-base"
                                            placeholder="現在の状況や活用例を入力..."
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-purple-500 ml-1">今後</label>
                                        <textarea
                                            value={editValues.future}
                                            onChange={(e) => setEditValues({ ...editValues, future: e.target.value })}
                                            className="w-full bg-purple-50/30 border border-purple-100 rounded-2xl p-5 text-slate-700 min-h-[100px] focus:ring-2 focus:ring-purple-500/50 focus:outline-none transition-all font-medium text-base"
                                            placeholder="今後の展望や進化を入力..."
                                        />
                                    </div>
                                </div>
                            ) : selectedExplanation ? (
                                <div className="space-y-8">
                                    {selectedExplanation.includes('【') ? (
                                        <div className="grid gap-8">
                                            {(() => {
                                                const parts = selectedExplanation.split(/[【】]/).map(p => p.trim()).filter(p => p);
                                                const sections: React.ReactNode[] = [];

                                                // The first part is usually the "Feature/General" description
                                                if (parts.length > 0 && !['背景', '現状', '今後'].includes(parts[0])) {
                                                    sections.push(<Section key="pref" title="特徴" content={parts[0]} color="indigo" />);
                                                }

                                                for (let i = 0; i < parts.length; i++) {
                                                    if (parts[i] === '背景' && i + 1 < parts.length) {
                                                        sections.push(<Section key={i} title="背景" content={parts[i + 1]} color="blue" />);
                                                        i++;
                                                    } else if (parts[i] === '現状' && i + 1 < parts.length) {
                                                        sections.push(<Section key={i} title="現状" content={parts[i + 1]} color="emerald" />);
                                                        i++;
                                                    } else if (parts[i] === '今後' && i + 1 < parts.length) {
                                                        sections.push(<Section key={i} title="今後" content={parts[i + 1]} color="purple" />);
                                                        i++;
                                                    }
                                                }
                                                return sections;
                                            })()}
                                        </div>
                                    ) : (
                                        <div className="grid gap-8">
                                            {selectedExplanation.includes('背景には') ? (
                                                <div className="space-y-8">
                                                    {selectedExplanation.split('背景には').map((part, i) => {
                                                        if (i === 0) return <Section key={i} title="特徴" content={part} color="indigo" />;
                                                        const [background, rest] = part.split('現状、');
                                                        if (!rest) return <Section key={i} title="背景" content={part} color="blue" />;
                                                        const [current, future] = rest.split('今後は、');
                                                        return (
                                                            <React.Fragment key={i}>
                                                                <Section title="背景" content={background} color="blue" />
                                                                <Section title="現状" content={current} color="emerald" />
                                                                <Section title="今後" content={future} color="purple" />
                                                            </React.Fragment>
                                                        );
                                                    })}
                                                </div>
                                            ) : (
                                                <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 italic text-slate-600 leading-relaxed text-lg">
                                                    {selectedExplanation}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="py-16 text-center space-y-6">
                                    <div className="inline-flex p-6 bg-orange-50 rounded-[2rem] text-orange-400">
                                        <Info size={48} weight="light" />
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-xl font-black text-slate-800">No data found</p>
                                        <p className="text-slate-400 font-medium">このキーワードの解説は現在準備中です。</p>
                                    </div>
                                    {isEditing && (
                                        <div className="pt-4">
                                            <p className="text-sm text-slate-500 mb-4">解説がありませんが、今すぐ自分で作成できます。</p>
                                            <button
                                                onClick={() => setEditValues({ pref: '', bg: '', current: '', future: '' })}
                                                className="px-6 py-2 bg-indigo-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/20"
                                            >
                                                エディタをリセット
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Modal Footer */}
                        <div className="p-8 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
                            {isEditing ? (
                                <>
                                    <button
                                        onClick={() => setIsEditing(false)}
                                        className="px-8 py-4 bg-white border border-slate-200 text-slate-600 rounded-[1.25rem] font-black hover:bg-slate-50 transition-all active:scale-95"
                                    >
                                        キャンセル
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        className="px-10 py-4 bg-indigo-600 text-white rounded-[1.25rem] font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-950/20 active:scale-95 flex items-center gap-2"
                                    >
                                        <FloppyDisk size={24} weight="fill" />
                                        <span>変更を保存する</span>
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => setSelectedKeyword(null)}
                                    className="px-10 py-4 bg-slate-900 text-white rounded-[1.25rem] font-black hover:bg-slate-800 transition-all shadow-xl shadow-indigo-950/20 active:scale-95"
                                >
                                    閉じる
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const Section: React.FC<{ title: string; content: string; color: 'blue' | 'emerald' | 'purple' | 'indigo' }> = ({ title, content, color }) => {
    const colors = {
        blue: 'bg-blue-100/50 text-blue-700 ring-1 ring-blue-200/50',
        emerald: 'bg-emerald-100/50 text-emerald-700 ring-1 ring-emerald-200/50',
        purple: 'bg-purple-100/50 text-purple-700 ring-1 ring-purple-200/50',
        indigo: 'bg-indigo-100/50 text-indigo-700 ring-1 ring-indigo-200/50'
    };

    return (
        <div className="group animate-slide-in">
            <div className={`inline-flex px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-[0.15em] mb-3 ${colors[color]}`}>
                {title}
            </div>
            <p className="text-slate-700 text-base leading-relaxed font-medium pl-1">
                {content.trim()}
            </p>
        </div>
    );
};
