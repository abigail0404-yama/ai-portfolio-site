# AI開発ポートフォリオ

AIを活用して制作した成果物をまとめた個人ポートフォリオサイトです。

🔗 **公開URL**: https://abigail0404-yama.github.io/ai-portfolio-site/

## 掲載実績

| 実績 | 内容 | 領域 |
| --- | --- | --- |
| ぷよぷよ風パズルゲーム | ブラウザで動く落ち物パズル。スコア・連鎖ロジックを実装 | Game |
| Notion CRM 売上ダッシュボード | 売上をドーナツチャートで可視化 | Data Viz |
| Next.js アプリ開発 | create-next-app ベースのWebアプリとドキュメント整備 | Web App |
| GitHub リポジトリ運用 | ブランチ管理・コミット運用などのワークフロー整備 | DevOps |

## デザイン

`design-prompt.yaml`（**bright-trust-consumer**）に準拠。

- 白を主役にしたライトベース ＋ ブルー系アクセント1色（`#1BA1FF` / `#3498DA` / hover `#1C5DB5`）
- 面積比 白70 : グレー25 : アクセント5
- 基本3〜5pxの小丸、CTA/タグのみピル形状（角丸48px）
- 8px基準の余白リズム、ごく薄いソフトな影
- WCAG AA準拠のコントラスト、`prefers-reduced-motion` 対応

## 技術構成

- 静的 **HTML / CSS / JavaScript**（フレームワーク・ビルド不要）
- スクロール出現アニメーション: `IntersectionObserver`
- 実績画像の拡大表示: 自前実装のライトボックス（モーダル）
- レスポンシブ対応（〜720px: 1カラム / 〜900px: ヒーロー縦積み）

## ローカルで確認する

```bash
# 任意の静的サーバーで配信
npx serve .
# または
python -m http.server 8000
```

ブラウザで `http://localhost:8000` を開く。

## ディレクトリ構成

```
.
├── index.html          # ページ本体
├── css/style.css       # デザイントークン＋全スタイル
├── js/main.js          # 実績/スキル生成・アニメ・ライトボックス
├── assets/img/         # 実績スクリーンショット
├── .nojekyll           # GitHub PagesのJekyll処理を無効化
└── README.md
```

## デプロイ

`main` ブランチへの push で GitHub Actions により GitHub Pages へ自動デプロイされます。
