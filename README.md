# Base TypeScript Frontend Application

モダンなTypeScriptフロントエンドアプリケーションのベーステンプレートです。Webpack 5を使用し、**ローカルのNode.js/npmに依存せず、すべてDocker内で実行**できるように設計されています。

## 特徴

- 🐳 **完全なDocker化** - ローカルにNode.jsのインストール不要
- 📦 TypeScript (strict mode)
- ⚡ Webpack 5 + Hot Module Replacement
- 🎨 SCSS/Sass サポート
- 🔍 ESLint + TypeScript ESLint
- 🧪 Jest テスティングフレームワーク
- 🚀 本番環境用のNginx設定
- 📄 GitHub Pages対応

## 必要な環境

- Docker
- Docker Compose
- Make (オプション - コマンドを簡略化)

**Node.jsやnpmのローカルインストールは不要です！**

## クイックスタート

```bash
# 依存関係のインストール
make install

# 開発サーバーの起動
make dev

# または、Makefileを使わない場合
docker compose run --rm cli npm install
docker compose up dev
```

アプリケーションは http://localhost:3000 でアクセスできます。

## npmコマンドの実行方法

すべてのnpmコマンドはDocker内で実行されます。以下の3つの方法があります：

### 方法1: npmラッパースクリプト（推奨）
```bash
./npm install          # 依存関係のインストール
./npm run build        # ビルド
./npm test            # テスト実行
./npm run lint        # Lint実行
```

### 方法2: Makefile
```bash
make install          # npm install
make dev             # 開発サーバー起動
make build           # 本番ビルド
make test            # テスト実行
make lint            # Lint実行
make shell           # コンテナ内でシェル起動
```

### 方法3: docker compose直接実行
```bash
docker compose run --rm cli npm install
docker compose run --rm cli npm run build
docker compose run --rm cli npm test
```

## プロジェクト構造

```
base-ts-frontend-app/
├── src/                    # TypeScriptソースコード
│   ├── index.ts           # アプリケーションエントリーポイント
│   ├── styles/            # SCSSスタイルファイル
│   │   └── main.scss      # メインスタイルシート
│   └── types/             # TypeScript型定義
│       └── webpack-env.d.ts
├── public/                # 静的ファイル
│   └── index.html        # HTMLテンプレート
├── dist/                  # ビルド出力（自動生成）
├── webpack.config.js      # Webpack設定
├── tsconfig.json         # TypeScript設定
├── package.json          # NPM設定
├── .eslintrc.json        # ESLint設定
├── jest.config.js        # Jest設定
├── Dockerfile            # 本番用Dockerfile (Nginx)
├── Dockerfile.dev        # 開発用Dockerfile
├── docker-compose.yml    # Docker Compose設定
├── nginx.conf           # Nginx設定
├── Makefile             # Make設定
└── npm                  # npmラッパースクリプト
```

## 開発ワークフロー

### 新しい依存関係の追加
```bash
# package.jsonを編集してから
./npm install

# または直接追加
docker compose run --rm cli npm install --save package-name
docker compose run --rm cli npm install --save-dev package-name
```

### コンテナ内でシェルを使う
```bash
make shell
# コンテナ内で
npm install some-package
npm run build
exit
```

### ログの確認
```bash
make logs
# または
docker compose logs -f dev
```

## 利用可能なスクリプト

- `npm start` - 開発サーバーを起動（ブラウザ自動オープン）
- `npm run build` - 本番用ビルドを作成
- `npm run dev` - 開発サーバーを起動
- `npm run watch` - ファイル変更を監視してビルド
- `npm test` - テストを実行
- `npm run test:watch` - テストを監視モードで実行
- `npm run lint` - ESLintを実行
- `npm run lint:fix` - ESLintエラーを自動修正
- `npm run typecheck` - TypeScript型チェック
- `npm run clean` - ビルド出力を削除

## ビルドとデプロイ

### 本番用ビルド
```bash
make build
# または
./npm run build
```

### 本番用Dockerイメージ
```bash
# イメージのビルドと起動
make up

# http://localhost:8080 でアクセス可能

# 停止
make down
```

### GitHub Pagesへのデプロイ

1. **GitHub Actionsを使用した自動デプロイ**

`.github/workflows/deploy.yml`を作成:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

## トラブルシューティング

### コンテナが起動しない
```bash
# すべてのコンテナとボリュームを削除
docker compose down -v

# 再構築
make install
make dev
```

### ポート競合
docker-compose.ymlでポートを変更:
```yaml
ports:
  - "3001:3000"  # 3001に変更
```

### node_modulesの問題
```bash
# クリーンインストール
make clean
make install
```

### Windowsでの改行コード問題
```bash
# Git設定で改行コードを統一
git config core.autocrlf false
```

## VSCode統合

VSCodeでDocker内のTypeScriptを認識させるには:

1. Remote - Containers拡張機能をインストール
2. コマンドパレットで「Remote-Containers: Reopen in Container」を実行

または、ローカルで型チェックのみ行う場合:
```bash
# 初回のみ
npm install --no-save typescript @types/node
```

## ライセンス

ISC