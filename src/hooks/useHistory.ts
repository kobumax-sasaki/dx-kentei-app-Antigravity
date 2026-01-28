import { useState, useEffect, useCallback } from 'react';
import type { QuizResult } from '../types';

const STORAGE_KEY = 'dx_kentei_history';

export const useHistory = () => {
    const [history, setHistory] = useState<QuizResult[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                setHistory(JSON.parse(stored));
            } catch (e) {
                console.error('Failed to parse history', e);
            }
        }
    }, []);

    const saveResult = useCallback((result: QuizResult) => {
        setHistory((prev) => {
            const newHistory = [...prev, result];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
            return newHistory;
        });
    }, []);

    const clearHistory = useCallback(() => {
        localStorage.removeItem(STORAGE_KEY);
        setHistory([]);
    }, []);

    return {
        history,
        saveResult,
        clearHistory,
    };
};
