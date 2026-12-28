// SPDX-FileCopyrightText: 2026 Miguel Euraque
// SPDX-License-Identifier: MIT

import { THEMES_AREA } from '@hermes/plugin-sdk'

export const glassTheme = {
  name: 'glass',
  label: 'Glass',
  description: 'Glass surfaces in light and dark',
  // Hermes derives muted text from --ui-base, independently of mutedForeground.
  // Keep its 94% primary tier and retain the hierarchy on light glass.
  customCSS: `
    :root[data-hermes-theme="glass"] {
      --ui-text-secondary: color-mix(in srgb, var(--ui-base) 84%, transparent);
      --ui-text-tertiary: color-mix(in srgb, var(--ui-base) 74%, transparent);
      --ui-text-quaternary: color-mix(in srgb, var(--ui-base) 70%, transparent);
    }
  `,
  colors: {
    background: '#f3f7f8',
    foreground: '#17333a',
    card: '#fbfeff',
    cardForeground: '#17333a',
    muted: '#e7eff0',
    mutedForeground: '#46626a',
    popover: '#f9fcfd',
    popoverForeground: '#17333a',
    primary: '#1b6f78',
    primaryForeground: '#ffffff',
    secondary: '#d8e9eb',
    secondaryForeground: '#17333a',
    accent: '#d8f0ef',
    accentForeground: '#17333a',
    border: '#5f858c',
    input: '#5f858c',
    ring: '#1f8791',
    midground: '#287d86',
    midgroundForeground: '#ffffff',
    composerRing: '#287d86',
    destructive: '#a33f42',
    destructiveForeground: '#ffffff',
    sidebarBackground: '#e8f1f2',
    sidebarBorder: '#5f858c',
    userBubble: '#d4e9ec',
    userBubbleBorder: '#5f858c'
  },
  darkColors: {
    background: '#0e1c21',
    foreground: '#ecf8f7',
    card: '#14282f',
    cardForeground: '#ecf8f7',
    muted: '#1d363e',
    mutedForeground: '#b7ced1',
    popover: '#162c33',
    popoverForeground: '#ecf8f7',
    primary: '#62d4d5',
    primaryForeground: '#102124',
    secondary: '#28444d',
    secondaryForeground: '#e9f5f5',
    accent: '#28525a',
    accentForeground: '#e9f5f5',
    border: '#5f858c',
    input: '#5f858c',
    ring: '#7ae2dd',
    midground: '#5fc8c9',
    midgroundForeground: '#102124',
    composerRing: '#7ae2dd',
    destructive: '#ef7777',
    destructiveForeground: '#2b0f13',
    sidebarBackground: '#12262c',
    sidebarBorder: '#5f858c',
    userBubble: '#20414a',
    userBubbleBorder: '#729198'
  },
  terminal: {
    foreground: '#17333a',
    cursor: '#1b6f78',
    selectionBackground: '#9cc9cd',
    black: '#17333a',
    red: '#a33f42',
    green: '#1e765f',
    yellow: '#8b671e',
    blue: '#245d9d',
    magenta: '#78578a',
    cyan: '#267a83',
    white: '#45595d',
    brightBlack: '#46626a',
    brightRed: '#8c3035',
    brightGreen: '#17654f',
    brightYellow: '#745514',
    brightBlue: '#1a4b83',
    brightMagenta: '#624572',
    brightCyan: '#1d6870',
    brightWhite: '#263f46'
  },
  darkTerminal: {
    foreground: '#ecf8f7',
    cursor: '#7ae2dd',
    selectionBackground: '#3d777b',
    black: '#b5cdcc',
    red: '#ef7777',
    green: '#67c9a3',
    yellow: '#dfc27b',
    blue: '#82b7ef',
    magenta: '#c6a0d8',
    cyan: '#7ae2dd',
    white: '#d9eceb',
    brightBlack: '#729198',
    brightRed: '#ff9696',
    brightGreen: '#91e1bd',
    brightYellow: '#f2d994',
    brightBlue: '#a8d0ff',
    brightMagenta: '#ddb8ef',
    brightCyan: '#a2efeb',
    brightWhite: '#ffffff'
  },
}

export default {
  id: 'glass-theme',
  name: 'Glass Theme',
  description: 'A glass-inspired theme for Hermes Desktop.',
  register(ctx) {
    ctx.register({ id: 'glass', area: THEMES_AREA, data: glassTheme })
  }
}
