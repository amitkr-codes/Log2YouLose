import { describe, expect, it } from 'vitest'
import { charsetSize, entropyBits, formatCrackTime, guessablePattern, rate } from './entropyMath'

describe('charsetSize', () => {
  it.each([
    ['', 0],
    ['abc', 26],
    ['ABC', 26],
    ['123', 10],
    ['!!!', 32],
    ['aA', 52],
    ['aA1', 62],
    ['aA1!', 94],
  ])('%s -> %i', (pwd, size) => expect(charsetSize(pwd)).toBe(size))
})

describe('entropyBits', () => {
  it('is 0 for an empty password', () => expect(entropyBits('')).toBe(0))
  it('is length * log2(charset)', () => {
    expect(entropyBits('abcdefgh')).toBeCloseTo(8 * Math.log2(26), 10)
    expect(entropyBits('aA1!aA1!')).toBeCloseTo(8 * Math.log2(94), 10)
  })
  it('grows with length', () => expect(entropyBits('abcdefghij')).toBeGreaterThan(entropyBits('abcdefgh')))
})

describe('rate', () => {
  it.each([
    [0, 'Weak'], [39.9, 'Weak'], [40, 'Moderate'], [59.9, 'Moderate'], [60, 'Strong'], [128, 'Strong'],
  ])('%f bits -> %s', (bits, label) => expect(rate(bits)).toBe(label))
})

describe('formatCrackTime', () => {
  it('shows a dash for nothing entered', () => expect(formatCrackTime(0)).toBe('-'))
  it('is under a second for tiny search spaces', () => expect(formatCrackTime(20)).toBe('less than a second'))
  it('uses sensible units', () => {
    expect(formatCrackTime(35)).toBe('3 seconds') // 2^35 / 1e10 = 3.4 s
    expect(formatCrackTime(40)).toBe('2 minutes') // 110 s
    expect(formatCrackTime(46)).toBe('2 hours') // 7,036 s
    expect(formatCrackTime(50)).toBe('1 day') // 112,590 s = 1.3 days
    expect(formatCrackTime(70)).toMatch(/years$/)
  })
  it('never claims "unbreakable" or infinity', () => {
    for (const bits of [60, 80, 100, 128, 500, 5000]) {
      const text = formatCrackTime(bits)
      expect(text).not.toMatch(/unbreakable|∞|infinite/i)
    }
    expect(formatCrackTime(5000)).toBe('more than 1 billion years')
  })
  it('does not overflow for huge entropy', () => expect(formatCrackTime(1e6)).toBe('more than 1 billion years'))
})

describe('guessablePattern', () => {
  it.each(['password', 'Password1!', 'P@ssw0rd', 'qwerty123', 'iloveyou2024', 'aaaaaaaa', 'abababab', '12345678', 'Welcome1', 'abcdefgh'])(
    'flags %s',
    (pwd) => expect(guessablePattern(pwd)).not.toBeNull(),
  )
  it.each(['', 'k3#Vq9!zLp2@xR7w', 'Tr4vel-Mug-Ocean-77'])('does not flag %s', (pwd) =>
    expect(guessablePattern(pwd)).toBeNull(),
  )
})
