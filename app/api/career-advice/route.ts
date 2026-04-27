import { anthropic, ANTHROPIC_MODEL, MAX_TOKENS } from "@/lib/anthropic";
import { supabaseServer } from "@/lib/supabase";
import { NextResponse } from "next/server";

/**
 * Career Advice API Route
 * Generates personalized career recommendations based on student profile
 */
export async function POST(request: Request) {
  try {
    const { data: { user } } = await supabaseServer.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { branch, semester, career_interests } = await request.json();

    // Get profile for additional context
    const { data: profile } = await supabaseServer
      .from("profiles")
      .select("name, branch, semester, career_interests")
      .eq("id", user.id)
      .single();

    // Construct prompt for Claude
    const prompt = `You are an AI career counselor for engineering students in India.

Student Profile:
- Branch: ${branch}
- Semester: ${semester}
- Career Interests: ${career_interests.join(", ") || "Not specified"}

Instructions:
1. Provide 3 tailored career path recommendations for this student
2. For each career, list the required skills and estimated match percentage
3. Include 2-3 specific resource recommendations (videos, notes, or books)
4. Suggest 2-3 skill development areas with specific learning resources

Format your response as valid JSON with this structure:
{
  "careers": [
    {
      "title": "Career Name",
      "description": "Brief description",
      "required_skills": ["Skill 1", "Skill 2", ...],
      "match_percentage": X,
      "recommended_resources": [
        {"title": "Resource Name", "type": "video|notes|book", "source": "nptel|youtube|github"}
      ]
    }
  ],
  "skill_development_areas": [
    {
      "area": "Area Name",
      "why_important": "Explanation",
      "recommended_resources": [{"title": "Resource", "type": "video|notes"}]
    }
  ]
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

    // Parse JSON response
    let result;
    try {
      result = JSON.parse(content);
    } catch (parseError) {
      // If Claude didn't return valid JSON, return structured fallback
      result = {
        error: "Failed to parse AI response",
        rawResponse: content,
      };
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Career advice API error:", error);
    return NextResponse.json(
      { error: "Failed to generate career advice" },
      { status: 500 }
    );
  }
}
