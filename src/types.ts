export type Category = '技術' | 'ビジネス';

/**
 * 💡 クイズの問題データモデル
 *
 * @property {number} id - 一意の識別子
 * @property {string} text - 問題文
 * @property {string[]} options - 選択肢 (通常4つ)
 * @property {number} correctAnswer - 正解のインデックス (0始まり)
 * @property {Category} category - 出題カテゴリ
 * @property {string} explanation - 解答後の解説文
 * @property {string[]} keywords - 関連するシラバスキーワード (配列)
 * @property {string} [field] - (任意) より細かい分類フィールド
 */
export interface Question {
    id: number;
    text: string;
    options: string[];
    correctAnswer: number; // 0-3 index
    category: Category;
    explanation: string;
    keywords: string[];
    field?: string;
}

/**
 * 📊 ユーザーの学習履歴データモデル
 *
 * @property {string} id - 一意の識別子 (UUID)
 * @property {string} date - 実施日時 (ISO string)
 * @property {number} score - 正答数
 * @property {number} total - 出題数
 * @property {string} mode - 'practice' (練習) | 'exam' (本番)
 */
export interface QuizResult {
    id: string;
    date: string; // ISO string
    score: number;
    total: number;
    mode: 'practice' | 'exam';
}
