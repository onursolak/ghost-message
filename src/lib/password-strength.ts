export type StrengthLevel = 'weak' | 'medium' | 'strong'

const MEDIUM_LENGTH = 5
const STRONG_LENGTH = 8

export function passwordStrength(password: string): { level: StrengthLevel; percent: number } {
  const chars = [...password]
  // "aaaaaaaa", "abababab" ve "12345678" uzun olsa da zayıf sayılır.
  const length = isTrivial(chars) ? Math.min(chars.length, 2) : chars.length

  const level = length >= STRONG_LENGTH ? 'strong' : length >= MEDIUM_LENGTH ? 'medium' : 'weak'
  return { level, percent: Math.min(100, Math.round((length / STRONG_LENGTH) * 100)) }
}

function isTrivial(chars: string[]): boolean {
  if (chars.length < MEDIUM_LENGTH) return false
  if (new Set(chars).size <= 2) return true
  const codes = chars.map((char) => char.codePointAt(0)!)
  const step = codes[1] - codes[0]
  return Math.abs(step) === 1 && codes.every((code, i) => i === 0 || code - codes[i - 1] === step)
}
