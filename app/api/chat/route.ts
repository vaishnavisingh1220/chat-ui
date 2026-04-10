import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const userMessage = body.message;

    // 🧠 Mock responses
    const responses = [
      "That sounds interesting 👀",
      "Tell me more!",
      "I'm here to help 😊",
      "Great question!",
      `You said: "${userMessage}"`,
    ];

    // ⏳ Simulate thinking delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const reply =
      responses[Math.floor(Math.random() * responses.length)];

    return NextResponse.json({
      message: reply,
    });

  } catch (error) {
    return NextResponse.json(
      { message: "Something went wrong ❌" },
      { status: 500 }
    );
  }
}