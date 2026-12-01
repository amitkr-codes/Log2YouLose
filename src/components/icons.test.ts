import { describe, expect, it } from 'vitest'
import { ICONS } from './icons'
import component from './PasswordEntropyChecker.vue?raw'
import indexHtml from '../../index.html?raw'

describe('icons', () => {
  it('every <Icon name="..."> used in the component exists', () => {
    const names = [...component.matchAll(/<Icon[^>]*\sname="([^"]+)"/g)].map((m) => m[1])
    expect(names.length).toBeGreaterThan(10)
    for (const name of names) expect(Object.keys(ICONS)).toContain(name)
  })
  it('no Font Awesome classes remain', () => {
    expect(component).not.toMatch(/\bfa-[a-z]|["']far /)
    expect(indexHtml).not.toMatch(/fontawesome|font-awesome/i)
  })
  it('every icon has at least one non-empty path', () => {
    for (const paths of Object.values(ICONS)) {
      expect(paths.length).toBeGreaterThan(0)
      for (const d of paths) expect(d).toMatch(/^[Mm]/)
    }
  })
})
