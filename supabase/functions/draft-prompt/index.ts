import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageBase64, gender, outfit, outfitColor, background, lighting, hairstyle, hairColor, pose, makeup, customDetails, aspectRatio } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    if (!imageBase64) {
      throw new Error("imageBase64 is required");
    }

    console.log("Drafting AI prompt for photo transformation with 7 layers...");

    const systemPrompt = `You are an expert photo transformation prompt writer for AI image generation.

CRITICAL RULES - MUST FOLLOW:
1. IDENTITY LOCK: The person's face, facial features, age, and identity MUST remain 100% unchanged
2. NO face reshaping, NO aging/de-aging, NO beauty filters
3. Maintain natural skin texture with visible pores, healthy glow
4. Professional posture, neutral expression, head straight
5. Eyes parallel to horizon, no teeth visible

Your task is to write a detailed English prompt for generating a professional portrait photo based on the user's 7 layer specifications.

The output should be a detailed prompt that:
- Describes a professional ${gender === 'male' ? 'portrait of the man' : 'portrait of the woman'}
- Maintains same person, same age, same facial proportions
- Includes all 7 layers: ratio, outfit with color, background, lighting, pose, hairstyle/color, makeup/grooming
- Professional studio quality composition

Write ONLY the prompt text, no explanations or formatting.`;

    const userMessage = `Create a photo transformation prompt with these 7 layer specifications:

1. RATIO (Aspect Ratio): ${aspectRatio || '2:3'}
2. OUTFIT: ${outfit || 'Professional business suit'} in ${outfitColor || 'dark color'}
3. BACKGROUND: ${background || 'Studio gradient blue background'}
4. LIGHTING: ${lighting || 'Clean studio lighting'}
5. POSE: ${pose || 'Professional straight posture, facing camera'}
6. HAIR: Style - ${hairstyle || 'Keep original hairstyle'}, Color - ${hairColor || 'Keep original color'}
7. MAKEUP/GROOMING: ${makeup || 'Natural professional look'}

Additional Details: ${customDetails || 'None'}

Gender: ${gender}

The prompt must preserve the person's identity 100%. Write the detailed English prompt now.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: [
              { type: "text", text: userMessage },
              {
                type: "image_url",
                image_url: { url: imageBase64 }
              }
            ]
          }
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required, please add credits." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const prompt = data.choices?.[0]?.message?.content?.trim();
    
    console.log("Generated prompt:", prompt);

    return new Response(JSON.stringify({ prompt }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("draft-prompt error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
