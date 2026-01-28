import type { Question } from '../types';

const STORAGE_KEY = 'dx_kentei_session';

export interface QuizSession {
    mode: 'practice' | 'exam';
    questions: Question[];
    currentIndex: number;
    answers: number[];
    timeLeft: number | null;
    timestamp: number;
}

export const saveSession = (session: QuizSession) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch (e) {
        console.error('Failed to save session', e);
    }
};

export const loadSession = (): QuizSession | null => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) return null;
        return JSON.parse(data) as QuizSession;
    } catch (e) {
        console.error('Failed to load session', e);
        return null;
    }
};

export const clearSession = () => {
    localStorage.removeItem(STORAGE_KEY);
};

export const hasSession = (): boolean => {
    return !!localStorage.getItem(STORAGE_KEY);
};
