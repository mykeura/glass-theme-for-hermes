// SPDX-FileCopyrightText: 2026 Miguel Euraque
// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import { composite, contrast } from './helpers/contrast.mjs'

const source = await readFile(new URL('../desktop/plugin.js', import.meta.url), 'utf8')
const moduleSource = source.replace(
  "import { THEMES_AREA } from '@hermes/plugin-sdk'",
  "const THEMES_AREA = 'themes'"
)
const { glassTheme } = await import(`data:text/javascript,${encodeURIComponent(moduleSource)}`)

// Hermes Desktop styles.css supplies the defaults. Only count overrides
// that match the scoped color-mix declarations shipped by the theme.
const effectiveTextAlphas = { primary: 0.94, secondary: 0.74, tertiary: 0.54, quaternary: 0.36 }
const textRule = /--ui-text-(\w+):\s*color-mix\(in srgb,\s*var\(--ui-base\)\s+([\d.]+)%,\s*transparent\)/g
for (const [, tier, percent] of glassTheme.customCSS.matchAll(textRule)) {
  effectiveTextAlphas[tier] = Number(percent) / 100
}

test('Glass preserves four distinct text tiers', () => {
  const { primary, secondary, tertiary, quaternary } = effectiveTextAlphas
  assert.ok(primary > secondary && secondary > tertiary && tertiary > quaternary)
})

for (const [mode, colors] of Object.entries({ light: glassTheme.colors, dark: glassTheme.darkColors })) {
  test(`${mode} theme preserves composited text and UI contrast`, () => {
    // Mirror mixesFor() in themes/context.tsx and the neutral bases in styles.css.
    const dark = mode === 'dark'
    const neutralCard = dark ? '#161618' : '#fcfcfc'
    const chrome = composite(colors.background, dark ? '#0d0d0e' : '#f3f3f3', dark ? 0.74 : 0.92)
    const editor = composite(colors.card, neutralCard, dark ? 0.38 : 0.22)
    const elevated = composite(colors.popover, neutralCard, dark ? 0.46 : 0.28)
    const bubble = composite(colors.userBubble, neutralCard, dark ? 0.46 : 0)
    const surfaces = [chrome, editor, colors.sidebarBackground, elevated, bubble]

    for (const [tier, alpha] of Object.entries(effectiveTextAlphas)) {
      for (const background of surfaces) {
        const textColor = composite(colors.foreground, background, alpha)
        assert.ok(contrast(textColor, background) >= 4.5, `${mode}: ${tier} text on ${background} must be at least 4.5:1`)
      }
    }

    for (const background of surfaces) {
      assert.ok(
        contrast(colors.foreground, background) >= 4.5,
        `${mode}: foreground on ${background} must be at least 4.5:1`
      )
    }

    for (const [foreground, background, label] of [
      [colors.primaryForeground, colors.primary, 'primary'],
      [colors.secondaryForeground, colors.secondary, 'secondary'],
      [colors.accentForeground, colors.accent, 'accent'],
      [colors.destructiveForeground, colors.destructive, 'destructive']
    ]) {
      assert.ok(contrast(foreground, background) >= 4.5, `${mode}: ${label} text must be at least 4.5:1`)
    }

    for (const background of surfaces) {
      assert.ok(contrast(colors.border, background) >= 3, `${mode}: border UI contrast must be at least 3:1`)
      assert.ok(contrast(colors.midground, background) >= 3, `${mode}: focus/selection accent must be at least 3:1`)
      assert.ok(contrast(colors.input, background) >= 3, `${mode}: input boundary must be at least 3:1`)
      assert.ok(contrast(colors.ring, background) >= 3, `${mode}: focus ring must be at least 3:1`)
      assert.ok(contrast(colors.composerRing, background) >= 3, `${mode}: composer focus ring must be at least 3:1`)
    }

    for (const fill of [colors.userBubble, bubble]) {
      assert.ok(contrast(colors.userBubbleBorder, fill) >= 3, `${mode}: user bubble border must be at least 3:1`)
    }

    const selection = composite('#ffd24a', chrome, dark ? 0.38 : 0.55)
    assert.ok(contrast(colors.foreground, selection) >= 4.5, `${mode}: text on selection must be at least 4.5:1`)

    const terminal = mode === 'light' ? glassTheme.terminal : glassTheme.darkTerminal
    for (const [slot, value] of Object.entries(terminal)) {
      if (slot === 'selectionBackground') {
        continue
      }

      assert.ok(contrast(value, chrome) >= (slot === 'cursor' ? 3 : 4.5), `${mode}: terminal ${slot} must be readable on the concrete canvas`)
    }
    assert.ok(
      contrast(terminal.foreground, terminal.selectionBackground) >= 4.5,
      `${mode}: terminal selection must retain normal text contrast`
    )
  })
}

