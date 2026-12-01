// Pure functions behind the entropy estimate. They only look at the string they are given:
// nothing is sent anywhere or stored.

export const GUESSES_PER_SECOND = 1e10 // assumed offline attacker against a fast hash

export const charsetSize = (pwd: string): number =>
  (/[a-z]/.test(pwd) ? 26 : 0) +
  (/[A-Z]/.test(pwd) ? 26 : 0) +
  (/[0-9]/.test(pwd) ? 10 : 0) +
  (/[^a-zA-Z0-9]/.test(pwd) ? 32 : 0)

/**
 * Theoretical entropy in bits: length * log2(charset size).
 * Only meaningful for passwords made of uniformly random characters (for example from a
 * password generator). Human-chosen passwords are far weaker than this number suggests.
 */
export const entropyBits = (pwd: string): number => {
  const size = charsetSize(pwd)
  return size && pwd.length ? pwd.length * Math.log2(size) : 0
}

export type Rating = 'Weak' | 'Moderate' | 'Strong'

export const rate = (bits: number): Rating => (bits < 40 ? 'Weak' : bits < 60 ? 'Moderate' : 'Strong')

const unit = (value: number, name: string) => `${Math.round(value).toLocaleString('en-US')} ${name}${Math.round(value) === 1 ? '' : 's'}`

/** Upper bound for exhausting the whole search space at GUESSES_PER_SECOND. */
export const formatCrackTime = (bits: number): string => {
  if (bits <= 0) return '-'
  if (bits > 120) return 'more than 1 billion years'
  const seconds = Math.pow(2, bits) / GUESSES_PER_SECOND
  if (seconds < 1) return 'less than a second'
  if (seconds < 60) return unit(seconds, 'second')
  if (seconds < 3600) return unit(seconds / 60, 'minute')
  if (seconds < 86400) return unit(seconds / 3600, 'hour')
  if (seconds < 31536000) return unit(seconds / 86400, 'day')
  const years = seconds / 31536000
  if (years >= 1e9) return 'more than 1 billion years'
  return unit(years, 'year')
}

// A deliberately short list. It cannot know every guessable password.
const COMMON = new Set([
  'password', 'passw0rd', 'letmein', 'welcome', 'admin', 'login', 'qwerty', 'qwertyuiop', 'asdfgh',
  'asdfghjkl', 'zxcvbn', 'zxcvbnm', 'iloveyou', 'monkey', 'dragon', 'football', 'baseball', 'master',
  'sunshine', 'princess', 'shadow', 'superman', 'trustno1', 'abc123', 'changeme', 'secret', 'hello',
  'whatever', 'freedom', 'batman', 'starwars', 'internet', 'computer', 'michael', 'jordan', 'default',
])

const LEET: Record<string, string> = { '@': 'a', '4': 'a', '0': 'o', '1': 'i', '!': 'i', '3': 'e', '$': 's', '5': 's', '7': 't' }

const leet = (text: string) =>
  text
    .split('')
    .map((c) => LEET[c] ?? c)
    .join('')

const stripTrailing = (text: string) => text.replace(/[^a-z]+$/g, '') // "1!" or "2024" at the end

const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1234567890', 'abcdefghijklmnopqrstuvwxyz']

/** Length of the longest piece of `text` that appears in `source` (forwards or backwards). */
const longestRun = (text: string, source: string): number => {
  let best = 0
  for (let i = 0; i < text.length; i++) {
    for (let len = best + 1; i + len <= text.length; len++) {
      if (source.includes(text.slice(i, i + len))) best = len
      else break
    }
  }
  return best
}

/** Returns a short reason when the password matches an obviously guessable pattern, else null. */
export const guessablePattern = (pwd: string): string | null => {
  if (!pwd) return null
  const lower = pwd.toLowerCase()
  if (pwd.length > 1 && new Set(pwd).size === 1) return 'repeats a single character'
  if (pwd.length >= 6 && new Set(pwd).size <= 2) return 'uses only one or two different characters'
  const base = stripTrailing(lower)
  if (COMMON.has(lower) || COMMON.has(base) || COMMON.has(leet(lower)) || COMMON.has(leet(base))) {
    return 'is based on a very common password'
  }
  const core = lower.replace(/[^a-z0-9]+$/g, '')
  if (core.length >= 4) {
    for (const row of ROWS) {
      const reversed = row.split('').reverse().join('')
      if (Math.max(longestRun(core, row), longestRun(core, reversed)) >= core.length * 0.6) {
        return 'follows a keyboard or number sequence'
      }
    }
  }
  return null
}
