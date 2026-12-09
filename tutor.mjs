export default async (request) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405, headers: { "Content-Type": "application/json" }
    });
  }
  const apiKey = Netlify.env.get("OPENAI_API_KEY");
  if (!apiKey) {
    return new Response(JSON.stringify({ error: "Tutor is not configured. Add OPENAI_API_KEY in Netlify environment variables." }), {
      status: 503, headers: { "Content-Type": "application/json" }
    });
  }
  try {
    const body = await request.json();
    const question = String(body.question || "").slice(0, 5000);
    const subject = String(body.subject || "General ECAT").slice(0, 80);
    if (!question.trim()) {
      return new Response(JSON.stringify({ error: "Please enter a question." }), {
        status: 400, headers: { "Content-Type": "application/json" }
      });
    }
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        instructions: `You are a patient ECAT tutor for a Pakistani Intermediate ICS student preparing for UET ECAT and targeting 300/400. Teach ${subject}. Explain step by step in clear simple English; when useful, add short Roman Urdu clarifications. Start from prerequisites if needed, show formulas and worked examples, then give 3 ECAT-style practice MCQs with answers hidden under a clearly labelled answer key at the end. Be accurate; say when a syllabus detail must be checked against the latest official UET notice. Do not claim to know the official upcoming paper pattern unless supplied.`,
        input: question,
        max_output_tokens: 1200
      })
    });
    const payload = await upstream.json();
    if (!upstream.ok) {
      return new Response(JSON.stringify({ error: payload.error?.message || "AI provider request failed." }), {
        status: upstream.status, headers: { "Content-Type": "application/json" }
      });
    }
    const answer = (payload.output || []).flatMap(item => item.content || [])
      .filter(part => part.type === "output_text").map(part => part.text).join("\n");
    return new Response(JSON.stringify({ answer: answer || "No text response received." }), {
      status: 200, headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Tutor request failed. Please try again." }), {
      status: 500, headers: { "Content-Type": "application/json" }
    });
  }
};
