export interface StandupResult {
  yesterday: string[]
  today: string[]
  blockers: string[]
}

const SYSTEM_PROMPT = `You are a standup formatter for software teams. Given a list of to-do items, extract and structure them into a daily standup format.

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

export async function enrichTodos(todos: string[]): Promise<StandupResult> {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY

  if (!apiKey || apiKey === 'your_api_key_here') {
    throw new Error('Missing API key. Add VITE_OPENAI_API_KEY to your .env.local file.')
  }

  const todoList = todos.join('\n')

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      temperature: 0.7,
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: todoList }],
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err?.error?.message ?? `API error ${response.status}`)
  }

  const data = await response.json()
  const content = data.choices[0]?.message?.content

  if (!content) {
    throw new Error('No response from API')
  }

  try {
    return JSON.parse(content)
  } catch {
    throw new Error('Failed to parse API response as JSON')
  }
}
