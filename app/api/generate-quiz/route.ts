import { anthropic, ANTHROPIC_MODEL, MAX_TOKENS } from "@/lib/anthropic";
import { supabaseServer } from "@/lib/supabase";
import { NextResponse } from "next/server";

/**
 * Quiz Generation API Route
 * Generates AI-powered MCQs based on subject selection
 */
export async function POST(request: Request) {
  try {
    const { data: { user } } = await supabaseServer.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { subject, difficulty = "intermediate" } = await request.json();

    // Get student profile for context
    const { data: profile } = await supabaseServer
      .from("profiles")
      .select("branch, semester")
      .eq("id", user.id)
      .single();

    // Construct prompt for Claude
    const prompt = `You are an AI quiz generator for engineering students in India.

Student Profile:
- Branch: ${profile?.branch || "Unknown"}
- Semester: ${profile?.semester || "Unknown"}
- Subject: ${subject}
- Difficulty: ${difficulty}

Instructions:
1. Generate exactly 10 multiple choice questions (MCQs)
2. Each question must have 4 options labeled A, B, C, D
3. Include a clear explanation for each correct answer
4. Questions should be relevant to the student's academic level

Return your response as a VALID JSON ARRAY with this EXACT structure:
[
  {
    "id": 1,
    "question": "What is the question text?",
    "options": ["A) First option", "B) Second option", "C) Third option", "D) Fourth option"],
    "correct": "A",
    "explanation": "Explanation of why this answer is correct."
  }
]

Important rules:
- Return ONLY the JSON array
- Do not include markdown formatting
- Do not include any additional text before or after the JSON
- Ensure all strings are properly escaped
- The "correct" field must be one of: "A", "B", "C", or "D"
`;

    // Call Claude API
    const response = await anthropic.messages.create({
      model: ANTHROPIC_MODEL,
      max_tokens: MAX_TOKENS,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    // Extract text content from response
    const content = response.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("");

    // Clean up JSON if it has markdown formatting
    let cleanContent = content.trim();
    if (cleanContent.startsWith("```")) {
      // Remove markdown code blocks
      cleanContent = cleanContent.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
    }

    // Parse JSON response
    let questions;
    try {
      questions = JSON.parse(cleanContent);
    } catch (parseError) {
      console.error("JSON Parse error:", parseError);
      console.error("Raw content:", content);
      return NextResponse.json(
        { error: "Failed to generate valid quiz questions", rawResponse: content },
        { status: 500 }
      );
    }

    return NextResponse.json({ questions });
  } catch (error) {
    console.error("Quiz generation API error:", error);
    return NextResponse.json(
      { error: "Failed to generate quiz questions" },
      { status: 500 }
    );
  }
}
