import { NextRequest } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// --- Types ---
interface AnalysisResults {
  neuroScore: number;
  emotionalValence: {
    primary: string;
    intensity: number;
    description: string;
  };
  curiosityGap: {
    score: number;
    description: string;
  };
  readability: {
    score: number;
    description: string;
  };
  contrastPotential: {
    score: number;
    description: string;
  };
  overallVerdict: string;
  improvements: string[];
}

// --- HuggingFace CLIP Neuro-Score ---
async function getNeuroScore(base64Image: string): Promise<number> {
  const HF_API_KEY = process.env.HUGGINGFACE_API_KEY;
  if (!HF_API_KEY) throw new Error("HUGGINGFACE_API_KEY not set");

  // Use CLIP zero-shot image classification to score against attention concepts
  const labels = [
    "eye-catching viral thumbnail",
    "attention-grabbing social media post",
    "scroll-stopping visual content",
    "boring generic image",
    "forgettable bland content",
  ];

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/openai/clip-vit-base-patch32",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${HF_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: {
            image: base64Image,
          },
          parameters: {
            candidate_labels: labels,
          },
        }),
      },
    );

    if (!response.ok) {
      // If CLIP model is loading or unavailable, fallback to Gemini estimate
      console.warn("HuggingFace CLIP unavailable, using fallback");
      return -1; // Signal to use Gemini fallback
    }

    const data = await response.json();

    // CLIP returns scores for each label - compute weighted neuro score
    // High score for "viral" labels = high neuro score
    // High score for "boring" labels = low neuro score
    if (Array.isArray(data) && data.length > 0) {
      const positive = data
        .filter((d: { label: string; score: number }) =>
          [
            "eye-catching viral thumbnail",
            "attention-grabbing social media post",
            "scroll-stopping visual content",
          ].includes(d.label),
        )
        .reduce((sum: number, d: { score: number }) => sum + d.score, 0);

      const score = Math.round(positive * 100);
      return Math.min(100, Math.max(0, score));
    }

    return -1;
  } catch (error) {
    console.error("HuggingFace error:", error);
    return -1;
  }
}

// --- Gemini Vision Analysis ---
async function getGeminiAnalysis(
  base64Image: string,
  mimeType: string,
  platform: string,
  neuroScoreHint: number,
): Promise<
  Omit<AnalysisResults, "neuroScore"> & { neuroScoreFallback?: number }
> {
  const GEMINI_KEY = process.env.GEMINI_API_KEY;
  if (!GEMINI_KEY) throw new Error("GEMINI_API_KEY not set");

  const genAI = new GoogleGenerativeAI(GEMINI_KEY);

  // Model fallback chain for free tier rate limits
  const modelNames = [
    "gemini-3.1-flash-lite",
    "gemini-3.1-flash-lite-preview",
    "gemini-2.5-flash",
  ];

  const neuroContext =
    neuroScoreHint >= 0
      ? `The CLIP neural embedding model scored this image ${neuroScoreHint}/100 for attention-grabbing potential.`
      : `Please also estimate a neuro_score (0-100) for how attention-grabbing this image is visually.`;

  const prompt = `You are an expert social media content analyst specializing in viral content psychology across all genres (e.g., news, tips and tricks, entertainment, memes, stories, tutorials).

Analyze this image as a ${platform} content piece (thumbnail/post/banner). ${neuroContext}
Keep in mind that the criteria for "viral" varies by genre (e.g., news relies on urgency/impact, tips rely on utility/clarity, memes rely on relatability/humor).

Return ONLY valid JSON with this exact structure (no markdown, no code fences):
{
  ${neuroScoreHint < 0 ? '"neuroScoreFallback": <number 0-100>,' : ""}
  "emotionalValence": {
    "primary": "<dominant emotion: curiosity, awe, urgency, fear, joy, surprise, desire, outrage, amusement, empathy>",
    "intensity": <number 0-100>,
    "description": "<1-2 sentences on why this emotion is triggered and how it suits the likely content genre>"
  },
  "curiosityGap": {
    "score": <number 0-100>,
    "description": "<1-2 sentences on whether the image creates an information gap, offers high utility, or sparks immediate interest that compels engagement>"
  },
  "readability": {
    "score": <number 0-100>,
    "description": "<1-2 sentences on text clarity, visual hierarchy, scanability, and overall cognitive load>"
  },
  "contrastPotential": {
    "score": <number 0-100>,
    "description": "<1-2 sentences on how well this would stand out in a ${platform} feed against typical content of its genre>"
  },
  "overallVerdict": "<2-3 sentence overall assessment of scroll-stopping potential, taking the specific content type into account>",
  "improvements": ["<specific actionable tip 1>", "<specific actionable tip 2>", "<specific actionable tip 3>"]
}

Be honest but constructive. Score rigorously — most average content scores 40-60. Only truly exceptional content scores 80+. Adapt your advice to the specific genre you identify in the image.`;

  let lastError: Error | null = null;

  for (const modelName of modelNames) {
    try {
      console.log(`Trying Gemini model: ${modelName}`);
      const model = genAI.getGenerativeModel({ model: modelName });

      const result = await model.generateContent([
        prompt,
        {
          inlineData: {
            mimeType,
            data: base64Image,
          },
        },
      ]);

      const text = result.response.text();
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Failed to parse Gemini response");

      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      lastError = error as Error;
      const errMsg = String(error);

      if (
        errMsg.includes("429") ||
        errMsg.includes("quota") ||
        errMsg.includes("Too Many Requests")
      ) {
        console.warn(`Rate limited on ${modelName}, trying next model...`);
        continue;
      }

      throw error;
    }
  }

  throw new Error("RATE_LIMITED");
}

// --- API Route ---
export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();

    // 1. Verify auth
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return Response.json(
        { error: "Authentication required" },
        { status: 401 },
      );
    }

    // 2. Check credits
    const { data: profile } = await supabase
      .from("profiles")
      .select("credits, total_analyses")
      .eq("id", user.id)
      .single();

    if (!profile || profile.credits < 1) {
      return Response.json(
        { error: "Insufficient credits", credits: profile?.credits ?? 0 },
        { status: 402 },
      );
    }

    // 3. Parse request body
    const body = await request.json();
    const { image, mimeType, platform } = body as {
      image: string;
      mimeType: string;
      platform: string;
    };

    if (!image || !platform) {
      return Response.json(
        { error: "Missing image or platform" },
        { status: 400 },
      );
    }

    const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp"];
    if (mimeType && !allowedMimeTypes.includes(mimeType)) {
      return Response.json(
        { error: "Invalid image type. Only JPG, PNG, and WebP are allowed." },
        { status: 400 },
      );
    }

    // Max 10MB upload. Base64 encoding inflates by ~33%.
    // 10MB = 10 * 1024 * 1024 bytes ≈ 10,485,760 bytes.
    // In Base64: 10,485,760 * 1.34 ≈ 14,000,000 characters.
    if (image.length > 15_000_000) {
      return Response.json(
        { error: "Image exceeds 10MB size limit." },
        { status: 413 },
      );
    }

    // 4. Run AI pipeline in parallel
    const [neuroScore, geminiResult] = await Promise.all([
      getNeuroScore(image),
      getGeminiAnalysis(image, mimeType || "image/jpeg", platform, -1),
    ]);

    // Use CLIP score if available, otherwise Gemini's estimate
    const finalNeuroScore =
      neuroScore >= 0 ? neuroScore : (geminiResult.neuroScoreFallback ?? 50);

    const results: AnalysisResults = {
      neuroScore: finalNeuroScore,
      emotionalValence: geminiResult.emotionalValence,
      curiosityGap: geminiResult.curiosityGap,
      readability: geminiResult.readability,
      contrastPotential: geminiResult.contrastPotential,
      overallVerdict: geminiResult.overallVerdict,
      improvements: geminiResult.improvements,
    };

    // 5. Deduct credit + increment analyses count
    const currentAnalyses = profile.total_analyses ?? 0;
    await supabase
      .from("profiles")
      .update({
        credits: profile.credits - 1,
        total_analyses: currentAnalyses + 1,
      })
      .eq("id", user.id);

    // 6. Save analysis record
    await supabase.from("analyses").insert({
      user_id: user.id,
      content_type: "image",
      platform,
      credits_used: 1,
      neuro_score: finalNeuroScore,
      results,
    });

    // 7. Return results
    return Response.json({
      results,
      creditsRemaining: profile.credits - 1,
    });
  } catch (error) {
    console.error("Analysis error:", error);

    const errMsg = String(error);

    if (
      errMsg.includes("RATE_LIMITED") ||
      errMsg.includes("429") ||
      errMsg.includes("quota")
    ) {
      return Response.json(
        {
          error:
            "AI service is temporarily busy. Please wait 30 seconds and try again.",
        },
        { status: 429 },
      );
    }

    return Response.json(
      { error: "Analysis failed. Please try again." },
      { status: 500 },
    );
  }
}
