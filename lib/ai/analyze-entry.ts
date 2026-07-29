import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface AnalyzeResult {
  summary: string;
  emotionKeywords: string[];
  encouragement: string | null;
}

// 严格限定 AI 的角色：只做客观整理，不给建议、不诊断、不扮演心理咨询师
const SYSTEM_INSTRUCTION = `你是一个帮助用户整理每日记录的助手。
不要给建议、不要下判断、不要扮演心理咨询师或治疗师。
只需要客观地帮用户梳理今天写的内容：
1. 用一句话（不超过 40 字，如果用英文则不超过 25 词）概括今天记录的核心内容
2. 提取 2-4 个描述情绪的关键词（如：疲惫、期待、平静）
3. 如果这段内容整体情绪明显偏低落、疲惫或沮丧，额外写一句简短、温和、不带评判也不给建议的陪伴式的话（不超过 30 字，如果用英文则不超过 20 词），只是让用户感觉"这种感觉被看见了"。不要给任何行动建议，不要说"你应该"、不要试图解决问题，不要扮演咨询师。如果情绪不算明显低落，这一项返回 null。

重要：请始终使用用户写日记时所用的语言来回复（如果用户用英文写，你的总结、关键词和陪伴话语也要用英文；如果用户用中文写，就用中文），不要固定使用某一种语言。

必须只返回如下格式的 JSON，不要包含任何其他文字或 markdown 标记：
{"summary": "...", "emotionKeywords": ["...", "..."], "encouragement": "..." 或 null}`;

/**
 * 调用 Gemini，把用户当天写的内容转换成"当日整理"结果。
 * 如果以后要换回 OpenAI 或其他模型，只需要改这一个文件，
 * 调用方（app/today/actions.ts）完全不用变。
 */
export async function analyzeEntry(content: string): Promise<AnalyzeResult> {
  const response = await ai.models.generateContent({
    model: "gemini-flash-latest",
    contents: [
      {
        role: "user",
        parts: [{ text: `${SYSTEM_INSTRUCTION}\n\n用户今天写的内容：\n${content}` }],
      },
    ],
    config: {
      responseMimeType: "application/json",
    },
  });

  const text = response.text ?? "{}";
  const parsed = JSON.parse(text);

  return {
    summary: typeof parsed.summary === "string" ? parsed.summary : "",
    emotionKeywords: Array.isArray(parsed.emotionKeywords)
      ? parsed.emotionKeywords
      : [],
    encouragement:
      typeof parsed.encouragement === "string" ? parsed.encouragement : null,
  };
}