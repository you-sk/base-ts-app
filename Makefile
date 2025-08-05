.PHONY: help install dev build test lint clean shell up down logs

# デフォルトターゲット
help:
	@echo "利用可能なコマンド:"
	@echo "  make install    - 依存関係をインストール"
	@echo "  make dev        - 開発サーバーを起動"
	@echo "  make build      - 本番用ビルドを作成"
	@echo "  make test       - テストを実行"
	@echo "  make lint       - ESLintを実行"
	@echo "  make clean      - ビルド成果物とnode_modulesを削除"
	@echo "  make shell      - Dockerコンテナ内でシェルを起動"
	@echo "  make up         - 本番用コンテナを起動"
	@echo "  make down       - 全てのコンテナを停止"
	@echo "  make logs       - コンテナのログを表示"

# 依存関係のインストール
install:
	docker compose run --rm cli npm install

# 開発サーバー起動
dev:
	docker compose up dev

# 本番用ビルド
build:
	docker compose run --rm cli npm run build

# テスト実行
test:
	docker compose run --rm cli npm test

# Lint実行
lint:
	docker compose run --rm cli npm run lint

# クリーンアップ
clean:
	docker compose down -v
	rm -rf dist node_modules

# Dockerコンテナ内でシェルを起動
shell:
	docker compose run --rm cli /bin/sh

# 本番用コンテナ起動
up:
	docker compose up -d app

# コンテナ停止
down:
	docker compose down

# ログ表示
logs:
	docker compose logs -f