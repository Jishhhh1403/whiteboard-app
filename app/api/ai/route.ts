import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_KEY! });

export async function POST(req: Request) {
  const { text } = await req.json();
  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "system", content: "Be a brainstorming assistant" }, { role: "user", content: text }],
  });
  return NextResponse.json({ reply: res.choices[0].message.content });
}
