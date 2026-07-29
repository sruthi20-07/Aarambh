"use server";

import { createClient } from "@/lib/supabase/server";

export interface AIResponse {
  success: boolean;
  answer?: string;
  apiKeyMissing?: boolean;
  error?: string;
}

export async function askAIAssistant(userPrompt: string): Promise<AIResponse> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    if (!authData?.user) {
      return { success: false, error: "Must be logged in to ask the AI Assistant." };
    }

    if (!userPrompt || !userPrompt.trim()) {
      return { success: false, error: "Question prompt cannot be empty." };
    }

    const geminiApiKey = process.env.GEMINI_API_KEY;
    const openaiApiKey = process.env.OPENAI_API_KEY;

    if (!geminiApiKey && !openaiApiKey) {
      return {
        success: false,
        apiKeyMissing: true,
        error: "Missing API Key: Please add GEMINI_API_KEY=your_key to your .env.local file to enable the AI Assistant.",
      };
    }

    const systemPrompt = `You are Aarambh AI, an encouraging academic tutor and senior engineering mentor for women engineering students at Shri Vishnu Engineering College For Women (SVECW), Bhimavaram. Answer the student's question clearly, concisely, and with structured bullet points or step-by-step code examples where appropriate.`;

    if (geminiApiKey) {
      // List of candidate Gemini models to try in order of preference
      const modelsToTry = [
        "gemini-2.0-flash",
        "gemini-1.5-flash-latest",
        "gemini-pro",
      ];

      let lastError = "";

      for (const modelName of modelsToTry) {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${geminiApiKey}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              contents: [
                {
                  role: "user",
                  parts: [
                    {
                      text: `${systemPrompt}\n\nStudent Question: ${userPrompt.trim()}`,
                    },
                  ],
                },
              ],
            }),
          }
        );

        if (response.ok) {
          const data = await response.json();
          const answer = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (answer) {
            return { success: true, answer };
          }
        } else {
          const errJson = await response.json().catch(() => ({}));
          console.error(`[askAIAssistant] Gemini API error for model ${modelName}:`, JSON.stringify(errJson, null, 2));
          lastError = errJson.error?.message || `Gemini API returned status ${response.status}`;
        }
      }

      return {
        success: false,
        error: lastError || "Failed to generate content with Gemini API models.",
      };
    } else if (openaiApiKey) {
      // Fallback for OpenAI API key if present
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiApiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt.trim() },
          ],
        }),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        console.error("[askAIAssistant] OpenAI API error:", JSON.stringify(errJson, null, 2));
        return {
          success: false,
          error: errJson.error?.message || `OpenAI API returned status code ${response.status}`,
        };
      }

      const data = await response.json();
      const answer = data.choices?.[0]?.message?.content;

      if (!answer) {
        return { success: false, error: "No response text returned from OpenAI model." };
      }

      return { success: true, answer };
    }

    return { success: false, error: "Unable to process request." };
  } catch (err: any) {
    console.error("[askAIAssistant] Unhandled error:", err);
    return { success: false, error: err.message || "Failed to reach AI Assistant." };
  }
}
