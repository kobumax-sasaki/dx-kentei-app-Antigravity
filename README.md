# 🎓 DX Kentei App (DX検定 AI学習アプリ)

このプロジェクトは、DX検定の模擬試験アプリです。
React, TypeScript, Vite, TailwindCSS を用いて開発されています。
PWA (Progressive Web App) 対応しており、スマートフォンにインストールして学習することが可能です。

## 🚀 はじめに

このリポジトリをクローンして、まずは以下のコマンドを実行してください。

```bash
# 依存関係のインストール
npm install

# ローカルサーバー起動
npm run dev
```

ブラウザで `http://localhost:5173` (またはコンソールに表示されるポート) にアクセスすると、アプリが起動します。

## 📖 ドキュメント

プロジェクトの理解を深めるために、以下のドキュメントを用意しています。

- [**ARCHITECTURE.md**](./ARCHITECTURE.md): システム構成、データフロー、ディレクトリ構造の解説。
- [**CONTRIBUTING.md**](./CONTRIBUTING.md): 開発ルール、問題追加の手順、プルリクエストのガイドライン。

## 🛠️ 技術スタック
- **Frontend**: React (v19), TypeScript (v5)
- **Build Tool**: Vite (v7)
- **Styling**: TailwindCSS (v4), Vanilla CSS (Animations)
- **Icons**: @phosphor-icons/react
- **Data Persistence**: LocalStorage (ブラウザ保存)
- **PWA**: vite-plugin-pwa

## 📱 PWA (スマホインストール)
このアプリはPWAに対応しています。
`npm run build` で生成された `dist/` フォルダをHTTPS環境にデプロイすると、iPhone/Androidの「ホーム画面に追加」機能でインストールできます。

## 📝 スクリプト一覧

| コマンド | 説明 |
| --- | --- |
| `npm run dev` | ローカル開発サーバーを起動します (HMR有効) |
| `npm run build` | 本番用の最適化されたビルドを実行します (`dist/` 生成) |
| `npm run lint` | ESLintを実行してコード品質をチェックします |
| `npm run preview` | ビルド後の `dist/` フォルダをローカルでプレビューします |

---
**Maintained within**: .gemini/antigravity/scratch/dx-kentei-app
For internal team use only.
