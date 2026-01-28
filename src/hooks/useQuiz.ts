import { useState, useCallback } from 'react';
import type { Question } from '../types';

/**
 * 💡 クイズの進行状態を管理するカスタムフック
 *
 * @param questions - 出題する問題リスト
 * @param mode - 'practice' (即時フィードバックあり) | 'exam' (制限時間あり、フィードバックなし)
 */
export const useQuiz = (questions: Question[], mode: 'practice' | 'exam') => {
    // 現在の問題インデックス (0始まり)
    const [currentIndex, setCurrentIndex] = useState(0);
    // ユーザーの回答履歴 (インデックス配列)
    const [answers, setAnswers] = useState<number[]>([]);
    // クイズ終了フラグ
    const [isFinished, setIsFinished] = useState(false);
    // 解説表示フラグ (practiceモード用)
    const [showFeedback, setShowFeedback] = useState(false);

    const currentQuestion = questions[currentIndex];

    /**
     * 回答を送信する関数
     * - practiceモード: 解説を表示する
     * - examモード: 次の問題へ進む (最後の問題なら終了)
     *
     * @param answerIndex 選択した選択肢のインデックス
     */
    const submitAnswer = useCallback((answerIndex: number) => {
        if (showFeedback && mode === 'practice') return;

        if (mode === 'practice') {
            if (!showFeedback) {
                setAnswers((prev) => [...prev, answerIndex]);
                setShowFeedback(true);
            }
        } else {
            setAnswers((prev) => [...prev, answerIndex]);
            if (currentIndex < questions.length - 1) {
                setCurrentIndex((prev) => prev + 1);
            } else {
                setIsFinished(true);
            }
        }
    }, [currentIndex, questions.length, mode, showFeedback]);

    /**
     * 次の問題へ進む関数 (practiceモード用)
     * 解説を確認した後に呼び出される
     */
    const nextQuestion = useCallback(() => {
        if (mode === 'practice' && showFeedback) {
            setShowFeedback(false);
            if (currentIndex < questions.length - 1) {
                setCurrentIndex((prev) => prev + 1);
            } else {
                setIsFinished(true);
            }
        }
    }, [currentIndex, questions.length, mode, showFeedback]);

    const timeUp = useCallback(() => {
        setIsFinished(true);
    }, []);

    const restartQuiz = useCallback(() => {
        setCurrentIndex(0);
        setAnswers([]);
        setIsFinished(false);
        setShowFeedback(false);
    }, []);

    const calculateScore = useCallback(() => {
        let score = 0;
        answers.forEach((ans, idx) => {
            if (questions[idx] && ans === questions[idx].correctAnswer) {
                score++;
            }
        });
        return score;
    }, [answers, questions]);

    /**
     * クイズの状態を復元する (中断した試験の再開用)
     *
     * @param index 復帰する問題番号
     * @param savedAnswers 保存されていた回答
     */
    const restoreQuizState = useCallback((index: number, savedAnswers: number[]) => {
        setCurrentIndex(index);
        setAnswers(savedAnswers);
        setIsFinished(false);
        setShowFeedback(false);
    }, []);

    return {
        currentIndex,
        currentQuestion,
        totalQuestions: questions.length,
        isFinished,
        answers,
        showFeedback,
        submitAnswer,
        nextQuestion,
        timeUp,
        restartQuiz,
        restoreQuizState,
        calculateScore,
    };
};
