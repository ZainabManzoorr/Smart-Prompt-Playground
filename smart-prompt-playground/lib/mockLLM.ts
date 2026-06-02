export function generateMockResponses(
  userPrompt: string,
  temperature: number
) {
  let creativityLevel = ""

  if (temperature < 0.3) {
    creativityLevel = "Very predictable"
  } else if (temperature < 0.7) {
    creativityLevel = "Balanced"
  } else {
    creativityLevel = "Highly creative"
  }

  return [
    `🟢 SIMPLE MODE

${userPrompt}

Creativity: ${creativityLevel}`,

    `🔵 TECHNICAL MODE

${userPrompt}

Creativity: ${creativityLevel}`,

    `🟣 INTERVIEW MODE

${userPrompt}

Creativity: ${creativityLevel}`
  ]
}