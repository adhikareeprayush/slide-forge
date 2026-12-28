import type { SlideTheme } from './SlideCanvas';

export interface DeckThemePreset extends SlideTheme {
  id: string;
  name: string;
  displayFont?: string;
  swatch?: string;
}

export const DECK_THEMES: Record<string, DeckThemePreset> = {
  default: {
    id: 'default',
    name: 'Warm Paper',
    swatch: '#f4efe6',
    fontFamily: "var(--sf-slide-body, 'DM Sans', system-ui, sans-serif)",
    displayFont: "var(--sf-slide-display, 'Fraunces', Georgia, serif)",
    background: 'linear-gradient(145deg, #faf7f2 0%, #f0ebe3 55%, #e8e2d8 100%)',
    color: '#1a1814',
    primaryColor: '#3d9b8f',
    spacing: '1rem',
    borderRadius: '0.5rem',
  },
  minimal: {
    id: 'minimal',
    name: 'Clean White',
    swatch: '#ffffff',
    fontFamily: "var(--sf-slide-body, 'DM Sans', system-ui, sans-serif)",
    displayFont: "var(--sf-slide-display, 'DM Sans', system-ui, sans-serif)",
    background: '#ffffff',
    color: '#111111',
    primaryColor: '#111111',
    spacing: '0.75rem',
    borderRadius: '0',
  },
  midnight: {
    id: 'midnight',
    name: 'Midnight',
    swatch: '#0f172a',
    fontFamily: "var(--sf-slide-body, 'DM Sans', system-ui, sans-serif)",
    displayFont: "var(--sf-slide-display, 'Fraunces', Georgia, serif)",
    background: 'linear-gradient(160deg, #0f172a 0%, #1e1b4b 45%, #312e81 100%)',
    color: '#f1f5f9',
    primaryColor: '#818cf8',
    spacing: '1rem',
    borderRadius: '0.75rem',
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean',
    swatch: '#e0f2fe',
    fontFamily: "var(--sf-slide-body, 'DM Sans', system-ui, sans-serif)",
    displayFont: "var(--sf-slide-display, 'Fraunces', Georgia, serif)",
    background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 40%, #7dd3fc 100%)',
    color: '#0c4a6e',
    primaryColor: '#0284c7',
    spacing: '1rem',
    borderRadius: '0.5rem',
  },
  sunset: {
    id: 'sunset',
    name: 'Sunset',
    swatch: '#fff7ed',
    fontFamily: "var(--sf-slide-body, 'DM Sans', system-ui, sans-serif)",
    displayFont: "var(--sf-slide-display, 'Fraunces', Georgia, serif)",
    background: 'linear-gradient(145deg, #fff7ed 0%, #ffedd5 50%, #fed7aa 100%)',
    color: '#431407',
    primaryColor: '#ea580c',
    spacing: '1rem',
    borderRadius: '0.5rem',
  },
  sage: {
    id: 'sage',
    name: 'Sage',
    swatch: '#ecfdf5',
    fontFamily: "var(--sf-slide-body, 'DM Sans', system-ui, sans-serif)",
    displayFont: "var(--sf-slide-display, 'Fraunces', Georgia, serif)",
    background: 'linear-gradient(160deg, #ecfdf5 0%, #d1fae5 50%, #a7f3d0 100%)',
    color: '#064e3b',
    primaryColor: '#059669',
    spacing: '1rem',
    borderRadius: '0.5rem',
  },
  bold: {
    id: 'bold',
    name: 'Bold Gold',
    swatch: '#d4a054',
    fontFamily: "var(--sf-slide-body, 'DM Sans', system-ui, sans-serif)",
    displayFont: "var(--sf-slide-display, 'Fraunces', Georgia, serif)",
    background: 'linear-gradient(135deg, #e8b86d 0%, #d4a054 50%, #b8862e 100%)',
    color: '#0c0b0a',
    primaryColor: '#0c0b0a',
    spacing: '1.25rem',
    borderRadius: '0',
  },
  dark: {
    id: 'dark',
    name: 'Dark Studio',
    swatch: '#0c0b0a',
    fontFamily: "var(--sf-slide-body, 'DM Sans', system-ui, sans-serif)",
    displayFont: "var(--sf-slide-display, 'Fraunces', Georgia, serif)",
    background: 'linear-gradient(180deg, #141210 0%, #0c0b0a 100%)',
    color: '#f4efe6',
    primaryColor: '#d4a054',
    spacing: '1rem',
    borderRadius: '0.5rem',
  },
  corporate: {
    id: 'corporate',
    name: 'Corporate',
    swatch: '#f0f4f8',
    fontFamily: "var(--sf-slide-body, 'DM Sans', system-ui, sans-serif)",
    displayFont: "var(--sf-slide-display, 'DM Sans', system-ui, sans-serif)",
    background: 'linear-gradient(180deg, #f8fafc 0%, #f0f4f8 100%)',
    color: '#1e293b',
    primaryColor: '#2563eb',
    spacing: '1rem',
    borderRadius: '0.375rem',
  },
};

export const DECK_THEME_LIST = Object.values(DECK_THEMES);

export function getDeckTheme(id: string): DeckThemePreset {
  return DECK_THEMES[id] ?? DECK_THEMES.default!;
}
