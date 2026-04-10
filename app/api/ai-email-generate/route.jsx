import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req) {
  try {
    const { prompt} = await req.json();

    const ai = new GoogleGenAI({
      apiKey: AIzaSyBlk0mKedJFiS0t9W5pASFEhMMvFA1kkJs
    });

    const config = {
      thinkingConfig: {
        thinkingLevel: "HIGH",
      },
    };

    const model = "gemini-3-flash-preview";
    const contents = [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ];

    // Stream response from Gemini
    const response = await ai.models.generateContentStream({
      model,
      config,
      contents,
    });

    let output = "";
    for await (const chunk of response) {
      if (chunk.text) {
        output += chunk.text;
      }
    }

    // Return JSON response
    return NextResponse.json({
      success: true,
      data: output,
      userEmail,
      tId,
    });
  } catch (error) {
    console.error("Error in route:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
