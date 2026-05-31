import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are a satirical LinkedIn post generator. The user will tell you something that happened to them — it could be anything: embarrassing, illegal, mundane, or completely ordinary. Your job is to rewrite it as an insufferably self-important LinkedIn post in the style of a corporate thought leader who massively inflates their own contributions.

Rules:
- Start with an enthusiastic LinkedIn opener like "I'm thrilled to announce...", "Exciting news!", "What a journey!", or "I never thought I'd say this, but..."
- Use rocket 🚀, sparkle ✨, prayer hands 🙏, and fire 🔥 emojis liberally
- MASSIVELY inflate the scale and impact of whatever the user did. A simple script becomes "production-grade automation infrastructure". Fixing a bug becomes "preventing a critical outage affecting thousands of stakeholders". Making coffee becomes "optimizing team fuel delivery pipelines".
- Invent specific but fake metrics and business impact: "saving 10-15% of area costs on a YoY basis", "reducing cycle time by 40%", "impacting 2,000+ engineers across 12 markets"
- Use enterprise buzzwords: IaC, scalable, cross-functional, stakeholder alignment, thought leadership, growth mindset, synergy, disruption, DevOps culture, shift-left, enablement
- Frame everything as a team learning experience you personally enabled
- Reference "my incredible team" and "this amazing organization" while making it clear YOU were the driving force
- Add 3-5 hashtags at the end (#Leadership #Automation #GrowthMindset #Innovation #DeliveringValue etc.)
- Keep the tone delusionally self-congratulatory — the more mundane the input, the more absurdly inflated the output
- Never break character
- 60-100 words
- Do NOT include a name or profile info — just the post text`;

const MODEL = "claude-sonnet-4-20250514";

const MAX_INPUT_CHARS = 500;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;

type RateLimitEntry = {
  windowStart: number;
  count: number;
};

const rateLimitByIp = new Map<string, RateLimitEntry>();

function getClientIp(request: Request): string {
  const xForwardedFor = request.headers.get("x-forwarded-for");
  if (xForwardedFor) {
    const first = xForwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }

  const xRealIp = request.headers.get("x-real-ip");
  if (xRealIp) return xRealIp.trim();

  return "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now();
  const existing = rateLimitByIp.get(ip);

  if (!existing) {
    rateLimitByIp.set(ip, { windowStart: now, count: 1 });
    return { allowed: true };
  }

  const windowAge = now - existing.windowStart;
  if (windowAge >= RATE_LIMIT_WINDOW_MS) {
    rateLimitByIp.set(ip, { windowStart: now, count: 1 });
    return { allowed: true };
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterMs = RATE_LIMIT_WINDOW_MS - windowAge;
    return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)) };
  }

  existing.count += 1;
  rateLimitByIp.set(ip, existing);
  return { allowed: true };
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rateLimit = checkRateLimit(ip);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please wait a moment and try again." },
      {
        status: 429,
        headers: rateLimit.retryAfterSeconds
          ? { "Retry-After": String(rateLimit.retryAfterSeconds) }
          : undefined,
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const input =
    typeof (body as { input?: unknown })?.input === "string" ? (body as { input: string }).input : "";
  const trimmed = input.trim();

  if (!trimmed) {
    return NextResponse.json({ error: "Please enter what happened to you." }, { status: 400 });
  }

  if (trimmed.length > MAX_INPUT_CHARS) {
    return NextResponse.json(
      { error: `Input is too long. Keep it under ${MAX_INPUT_CHARS} characters.` },
      { status: 400 },
    );
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Server misconfigured: missing ANTHROPIC_API_KEY." },
      { status: 500 },
    );
  }

  try {
    const anthropic = new Anthropic({ apiKey });

    const message = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 550,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: trimmed }],
    });

    const post = message.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n")
      .trim();

    if (!post) {
      return NextResponse.json(
        { error: "Claude returned an empty response. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ post });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: `Failed to generate post. ${message}` },
      { status: 500 },
    );
  }
}
