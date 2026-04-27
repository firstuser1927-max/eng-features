import { anthropic, ANTHROPIC_MODEL, MAX_TOKENS } from "@/lib/anthropic";
import { supabaseServer } from "@/lib/supabase";
import { NextResponse } from "next/server";

/**
 * Skill Analysis API Route
 * Analyzes student's quiz results to identify weak topics
 */
export async function POST(request: Request) {
  try {
    const { data: { user } } = await supabaseServer.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get student's quiz history
    const { data: quizResults } = await supabaseServer
      .from("quiz_results")
      .select("subject, score, created_at")
      .eq("student_id", user.id)
      .order("created_at", { ascending: false })
      .limit(10);

    const { branch, semester } = await request.json();

    // Construct prompt for Claude
    const prompt = `You are an AI skill analysis expert for engineering students.

Student Profile:
- Branch: ${branch}
- Semester: ${semester}
- Recent Quiz History: ${JSON.stringify(quizResults || [])}

Instructions:
1. Analyze the student's quiz performance to identify 3 weak skill areas
2. For each weak area, provide:
   - Specific skill gap identification
   - Why this skill is important for their branch
   - 2-3 specific learning resources (free and accessible)
   - A simple action plan to improve

Return your response as VALID JSON with this structure:
{
  "weak_topics": [
    {
      "topic": "Specific Skill Name",
      "identified_from": "What quiz scores indicated this",
      "importance": "Why this skill matters",
      "recommended_resources": [
        {"title": "Resource Name", "url": "http://example.com", "type": "video|notes"},
        {"title": "Another Resource", "url": "http://example.com", "type": "video|notes"}
      ],
      "action_plan": ["Step 1", "Step 2", "Step 3"]
    }
  ],
  "overall_summary": "Brief summary of student's performance and recommendations"
}`;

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

    // Clean up JSON if needed
    let cleanContent = content.trim();
    if (cleanContent.startsWith("```")) {
      cleanContent = cleanContent.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
    }

    // Parse JSON response
    let analysis;
    try {
      analysis = JSON.parse(cleanContent);
    } catch (parseError) {
      console.error("JSON Parse error:", parseError);
      return NextResponse.json(
        { error: "Failed to parse skill analysis", rawResponse: content },
        { status: 500 }
      );
    }

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Skill analysis API error:", error);
    return NextResponse.json(
      { error: "Failed to analyze skills" },
      { status: 500 }
    );
  }
}
