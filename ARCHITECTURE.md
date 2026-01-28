# 🏗️ DX Kentei App Architecture

このドキュメントでは、アプリケーションの全体構造、主要な機能、データの流れについて解説します。
新規メンバーやメンテナンス担当者は、まずこのドキュメントを読んで全体像を把握してください。

## 1. ディレクトリ構成 (src/)

```
src/
├── assets/          # 静的ファイル（画像など）
├── components/      # 汎用的なUIパーツ（Layout, Chartsなど）
├── data/            # データの定義ファイル（JSON）
│   ├── questions.json # クイズの問題データ（本番ではAPI化を想定）
│   └── syllabus.json  # シラバスデータ
├── hooks/           # カスタムフック（ロジックの分離）
│   ├── useQuiz.ts   # クイズの進行管理ロジック
│   └── useHistory.ts# 履歴データの永続化ロジック
├── pages/           # 画面単位のコンポーネント
│   ├── Home.tsx     # ホーム画面
│   ├── Quiz.tsx     # クイズ実行画面
│   ├── Result.tsx   # 結果発表画面
│   └── Syllabus.tsx # シラバス確認画面
├── types.ts         # TypeScriptの型定義
├── utils/           # ユーティリティ関数
└── App.tsx          # ルーティングと全体の状態管理
```

## 2. データモデル

### Question (問題データ)
問題データは `src/data/questions.json` に配置されています。
各問題は以下のプロパティを持ちます：
- `id`: ユニークID
- `text`: 問題文
- `options`: 選択肢（配列、通常4つ）
- `correctAnswer`: 正解のインデックス (0始まり)
- `category`: '技術' または 'ビジネス'
- `keywords`: 関連するキーワード（シラバスと紐づく）

### QuizResult (履歴データ)
ユーザーの学習履歴は `localStorage` に保存されます。
- `score`: 正解数
- `total`: 出題数
- `mode`: 'practice' (練習) または 'exam' (本番)
- `date`: 実施日時

## 3. 主要なロジック (Hooks)

### useQuiz (クイズエンジン)
クイズの進行状態を管理する中核ロジックです。
- **入力**: 問題リスト (`Question[]`)
- **状態管理**:
  - `currentIndex`: 現在何問目を解いているか
  - `answers`: ユーザーの回答リスト
  - `timeLeft`: 残り時間（本番モード用）
- **機能**:
  - 正誤判定
  - 次の問題への遷移
  - スコア計算

### useHistory (データ永続化)
ブラウザの `localStorage` を利用して、ユーザーの学習履歴を保存・読み込みします。
これにより、ブラウザを閉じても過去の成績が維持されます。

## 4. 画面遷移 (Routing)

このアプリは **SPA (Single Page Application)** ですが、複雑なルーターライブラリ（React Routerなど）は使用せず、`App.tsx` 内の `screen` ステートで画面を切り替えています。

- `home`: スタート画面
- `quiz`: クイズ実行中
- `result`: 結果画面
- `syllabus`: シラバス参照画面

## 5. デザインシステム

- **フレームワーク**: TailwindCSS (v4)
- **アイコン**: @phosphor-icons/react
- **テーマカラー**:
  - メイン: Indigo (`bg-indigo-600`)
  - アクセント: Amber, Emerald, Rose
- **スタイル方針**:
  - **Glassmorphism**: 背景の透過とぼかし (`backdrop-blur-md`, `bg-white/80`) を多用し、モダンで高級感のあるUIを実現しています。
  - **Animation**: 重要な要素にはCSSアニメーション (`animate-fade-in`, `hover:scale-105`) を適用しています。

---
**補足**: 開発を進める際は `npm run dev` でローカルサーバーを立ち上げ、変更をリアルタイムに確認してください。
