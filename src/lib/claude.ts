export interface StandupResult {
  yesterday: string[]
  today: string[]
  blockers: string[]
}

const SYSTEM_PROMPT = `You are a standup formatter for software teams. Given a brain dump of work notes, extract and structure them into a daily standup format.

Return ONLY valid JSON with this exact structure:
{
  "yesterday": ["item 1", "item 2"],
  "today": ["item 1", "item 2"],
  "blockers": ["item 1"]
}

Rules:
- "yesterday" = completed work, past actions, things reviewed or merged
- "today" = planned work, current focus, things to finish or start
- "blockers" = anything waiting on someone else, blocked, stuck, or needs input
- If blockers is empty, return an empty array []
- Each item should be a clean, concise sentence starting with a past/present verb
- Max 6 items per section
- Return ONLY the JSON object — no markdown fences, no explanation`

export async function forgeStandup(brainDump: string): Promise<StandupResult> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY

  if (!apiKey || apiKey === 'your_api_key_here') {
    throw new Error('Missing API key. Add VITE_ANTHROPIC_API_KEY to your .env.local file.')
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: brainDump }],
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err?.error?.message ?? `API error ${response.status}`)
  }

  const data = await response.json()
  const text = data.content
    ?.map((c: { type: string; text?: string }) => (c.type === 'text' ? c.text : ''))
    .join('')

  const clean = text.replace(/```json|```/g, '').trim()
  const parsed: StandupResult = JSON.parse(clean)

  return {
    yesterday: parsed.yesterday ?? [],
    today: parsed.today ?? [],
    blockers: parsed.blockers ?? [],
  }
}
