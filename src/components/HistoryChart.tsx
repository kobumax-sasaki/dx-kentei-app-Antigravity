import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import type { QuizResult } from '../types';

interface HistoryChartProps {
    history: QuizResult[];
}

export const HistoryChart: React.FC<HistoryChartProps> = ({ history }) => {
    // Format data for chart
    const data = history.map((h, i) => ({
        name: `回${i + 1}`,
        score: (h.score / h.total) * 100, // Percentage
        date: new Date(h.date).toLocaleDateString(),
    }));

    if (history.length === 0) {
        return (
            <div className="h-64 flex items-center justify-center bg-white rounded-xl border border-dashed border-slate-300 text-slate-400">
                まだ学習履歴がありません
            </div>
        );
    }

    return (
        <div className="h-64 w-full bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-sm font-semibold text-slate-500 mb-4">成長記録 (正答率 %)</h3>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                        dataKey="name"
                        stroke="#94a3b8"
                        fontSize={12}
                        tickLine={false}
                    />
                    <YAxis
                        stroke="#94a3b8"
                        fontSize={12}
                        domain={[0, 100]}
                        tickLine={false}
                    />
                    <Tooltip
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#4f46e5"
                        strokeWidth={3}
                        dot={{ r: 4, fill: '#4f46e5', strokeWidth: 2, stroke: '#fff' }}
                        activeDot={{ r: 6 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};
