# Next.js Image Search

Unsplash APIを使った画像検索アプリケーション

## 機能

- 🔍 画像検索フォーム
- 🖼️ レスポンシブなグリッドレイアウト
- 🔎 画像の拡大表示（モーダル）
- ♾️ 無限スクロール
- ⚡ Next.js Image最適化

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. Unsplash APIキーの取得

1. [Unsplash Developers](https://unsplash.com/developers)にアクセス
2. アカウントを作成/ログイン
3. 新しいアプリケーションを作成
4. Access Keyをコピー

### 3. 環境変数の設定

`.env.local`ファイルを作成し、APIキーを設定します:

```bash
cp .env.example .env.local
```

`.env.local`を編集:

```env
NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
```

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## 使い方

1. トップページから「画像を検索」ボタンをクリック
2. 検索フォームにキーワードを入力（例: "nature", "technology", "food"）
3. グリッドに表示された画像をクリックすると拡大表示
4. 下にスクロールすると自動的に次のページを読み込み

## 技術スタック

- **Next.js 16** - React フレームワーク
- **React 19** - UIライブラリ
- **TypeScript** - 型安全性
- **Unsplash API** - 画像データソース
- **CSS Modules** - スタイリング

## プロジェクト構造

```
example1/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── unsplash/
│   │   │       └── search/
│   │   │           └── route.ts       # Unsplash API呼び出し
│   │   ├── search/
│   │   │   ├── page.tsx              # 検索ページ
│   │   │   └── page.module.css
│   │   ├── page.tsx                  # トップページ
│   │   └── layout.tsx
│   ├── components/
│   │   ├── SearchForm.tsx            # 検索フォーム
│   │   ├── ImageGrid.tsx             # 画像グリッド表示
│   │   └── ImageModal.tsx            # 画像モーダル
│   └── types/
│       └── unsplash.ts               # Unsplash API型定義
├── .env.local                        # 環境変数（gitignore）
├── .env.example                      # 環境変数テンプレート
└── next.config.ts                    # Next.js設定
```

## API Endpoints

### GET /api/unsplash/search

画像を検索します。

**Query Parameters:**
- `query` (required): 検索キーワード
- `page` (optional): ページ番号（デフォルト: 1）
- `per_page` (optional): 1ページあたりの件数（デフォルト: 12）

**Response:**
```json
{
  "total": 1000,
  "total_pages": 84,
  "results": [...]
}
```

## パフォーマンス最適化

- ✅ Server Componentsをデフォルトで使用
- ✅ `next/image`による画像最適化
- ✅ 遅延読み込み（Lazy Loading）
- ✅ 無限スクロールによるページネーション
- ✅ APIレスポンスのキャッシング
- ✅ CSS Modules によるスコープ化

## ライセンス

MIT
