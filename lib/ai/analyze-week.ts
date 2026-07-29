import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface DailyRecap {
  date: string;
  content: string;
}

// 同样严格限定角色：只做客观整理，不给建议、不诊断
const SYSTEM_INSTRUCTION = `你是一个帮助用户回顾一周记录的助手。
不要给建议、不要下判断、不要扮演心理咨询师或治疗师。
根据用户这一周每天写下的内容，客观地总结这一周整体的情绪走向和可能的压力来源，不超过 80 字（如果用英文则不超过 50 词）。

重要：请始终使用用户写日记时所用的语言来回复，不要固定使用某一种语言。如果这一周用户用了不止一种语言写记录，以出现次数较多的语言为准。

必须只返回如下格式的 JSON，不要包含任何其他文字或 markdown 标记：
{"summary": "..."}`;

/**
 * 把一周内的多条日记合并后交给 AI，生成一段更宏观的周总结。
 */
export async function analyzeWeek(dailyRecaps: DailyRecap[]): Promise<string> {
  const combined = dailyRecaps
    .map((recap) => `${recap.date}：${recap.content}`)
    .join("\n");

  const response = await ai.models.generateContent({
    model: "gemini-flash-latest",
    contents: [
      {
        role: "user",
        parts: [
          { text: `${SYSTEM_INSTRUCTION}\n\n这一周的记录：\n${combined}` },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
    },
  });

  const text = response.text ?? "{}";
  const parsed = JSON.parse(text);

  return typeof parsed.summary === "string" ? parsed.summary : "";
}