// Small hand-drawn stroke icons (24x24 grid) used instead of an icon font. Each icon is a list of path data.
const SHIELD = 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'
const CIRCLE = 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z'
const LOCK_BODY = 'M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z'

export const ICONS = {
  shield: [SHIELD],
  'shield-check': [SHIELD, 'm9 12 2 2 4-4'],
  info: [CIRCLE, 'M12 16v-4', 'M12 8h.01'],
  key: ['m21 2-2 2', 'M15.5 7.5 19 4l3 3-3.5 3.5', 'M10.5 12.5a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8z', 'm10.5 12.5 5-5'],
  lock: [LOCK_BODY, 'M7 11V7a5 5 0 0 1 10 0v4'],
  'lock-open': [LOCK_BODY, 'M7 11V7a5 5 0 0 1 9.9-1'],
  list: ['M8 6h13', 'M8 12h13', 'M8 18h13', 'M3 6h.01', 'M3 12h.01', 'M3 18h.01'],
  check: ['M20 6 9 17l-5-5'],
  'check-circle': ['M22 11.08V12a10 10 0 1 1-5.93-9.14', 'M22 4 12 14.01l-3-3'],
  'chart-line': ['M3 3v18h18', 'm19 9-5 5-4-4-3 3'],
  bars: ['M12 20V10', 'M18 20V4', 'M6 20v-4'],
  calculator: ['M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z', 'M8 6h8', 'M8 10h.01', 'M12 10h.01', 'M16 10h.01', 'M8 14h.01', 'M12 14h.01', 'M16 14h.01', 'M8 18h.01', 'M12 18h.01', 'M16 18h.01'],
  clock: [CIRCLE, 'M12 6v6l4 2'],
  bulb: ['M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5', 'M9 18h6', 'M10 22h4'],
  star: ['M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'],
} as const

export type IconName = keyof typeof ICONS
