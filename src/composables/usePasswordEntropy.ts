import { ref, computed } from 'vue'
import type { PasswordRequirement } from '../types/passwordChecker'
import { entropyBits, formatCrackTime, guessablePattern, rate } from './entropyMath'

export const usePasswordEntropy = () => {
  const password = ref<string>('')

  // Theoretical entropy: only meaningful if every character was chosen at random.
  const entropy = computed(() => entropyBits(password.value))

  // Set when the password looks guessable; real-world strength is then far below `entropy`.
  const guessable = computed(() => guessablePattern(password.value))

  const strength = computed(() => (guessable.value ? 'Weak' : rate(entropy.value)))

  const strengthClass = computed(() => {
    return {
      'text-red-400 drop-shadow-[0_0_8px_rgba(248,113,113,0.6)]': strength.value === 'Weak',
      'text-yellow-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]': strength.value === 'Moderate',
      'text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.6)]': strength.value === 'Strong',
    }
  })

  const crackTimeReadable = computed(() =>
    guessable.value ? 'seconds or less (guessable pattern)' : formatCrackTime(entropy.value),
  )

  const requirements = computed((): PasswordRequirement[] => {
    const pwd = password.value

    return [
      { label: 'Lowercase (a-z)', met: /[a-z]/.test(pwd), icon: 'a', description: 'Adds 26 possible characters per position' },
      { label: 'Uppercase (A-Z)', met: /[A-Z]/.test(pwd), icon: 'A', description: 'Adds 26 possible characters per position' },
      { label: 'Numbers (0-9)', met: /[0-9]/.test(pwd), icon: '1', description: 'Adds 10 possible characters per position' },
      { label: 'Special chars (!@#)', met: /[^a-zA-Z0-9]/.test(pwd), icon: '@', description: 'Adds ~32 possible characters per position' },
      { label: 'Min 8 characters', met: pwd.length >= 8, icon: '8', description: 'Each extra character multiplies the search space' },
      { label: 'Min 12 characters', met: pwd.length >= 12, icon: '12', description: 'Length matters more than variety' },
    ]
  })

  const overallScore = computed(() => {
    const metCount = requirements.value.filter(req => req.met).length
    return (metCount / requirements.value.length) * 100
  })

  return {
    password,
    entropy,
    strength,
    strengthClass,
    guessable,
    crackTimeReadable,
    requirements,
    overallScore,
  }
}
