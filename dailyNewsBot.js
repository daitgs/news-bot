import 'dotenv/config';
import fetch from "node-fetch";
import { GoogleGenerativeAI } from "@google/generative-ai";

// 環境変数から取得（.envは不要、RenderのEnvironmentで設定）
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

// Gemini API初期化
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

async function generateAndSendNews() {
  try {
    const prompt = `
今日の最新AI関連ニュースをインターネットから調べて、日本語で3件ほど要約してください。
それぞれ「タイトル」「要約」「URL」を出力してください。
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // Discordに送信
    await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: text }),
    });

    console.log("ニュース送信完了");
  } catch (err) {
    console.error("ニュース送信エラー:", err);
  }
}

// RenderのScheduled Jobで直接実行される
generateAndSendNews();
