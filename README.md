# LINE公式アカウント Bot

LINE Messaging API を使ったボットサーバーです。

## セットアップ

### 1. LINE Developers でチャンネルを作成

1. [LINE Developers Console](https://developers.line.biz/) にログイン
2. 新しいプロバイダーとチャンネル（Messaging API）を作成
3. 「チャンネルシークレット」と「チャンネルアクセストークン」をコピー

### 2. 環境変数を設定

```bash
cp .env.example .env
```

`.env` を編集して取得したキーを設定:

```
LINE_CHANNEL_SECRET=xxxx
LINE_CHANNEL_ACCESS_TOKEN=xxxx
```

### 3. 依存パッケージをインストール・起動

```bash
npm install
npm start
```

### 4. Webhook URL を設定

外部からアクセスできる URL（例：ngrok を使用）を LINE Developers Console の Webhook URL に設定:

```
https://your-domain.com/webhook
```

**ngrok を使う場合:**

```bash
ngrok http 3000
```

## 動作

| ユーザーの発言 | ボットの返答 |
|---|---|
| こんにちは / hello | あいさつ返答 |
| ありがとう / thanks | お礼返答 |
| その他のテキスト | オウム返し |
| フォロー | ウェルカムメッセージ |

## ファイル構成

```
src/
  index.js    # サーバーのエントリーポイント・Webhook 受信
  handlers.js # イベントハンドラー・返答ロジック
.env.example  # 環境変数のテンプレート
```
