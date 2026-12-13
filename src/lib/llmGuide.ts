import type { ThemePreset } from '../themes/presets';

export function buildLlmGuideMarkdown(titles: string[], activeTheme: ThemePreset): string {
  const slideLines = titles
    .map((t, i) => `${i + 1}. **Slide ${String(i + 1).padStart(2, '0')}**: ${t}`)
    .join('\n');

  return `# T Sports No Man Show V2 — Presentation Guide

## Design System
- **Canvas**: 1920×1080 proportional ScaledSlide
- **Typography**: \`Ubuntu\` (headings), \`Poppins\` (body), \`Plus Jakarta Sans\` (cover)
- **Active Theme**: \`${activeTheme.id}\` (${activeTheme.label} — ${activeTheme.appearance})
- **Tokens**:
${Object.entries(activeTheme.vars)
  .map(([k, v]) => `  - \`${k}\`: \`${v}\``)
  .join('\n')}

## Slide Overviews (${titles.length} Slides)
${slideLines}

## URL Controls
- \`?slide=N\` — Jump directly to slide N
- \`?theme=<id>\` — Force a theme preset
- \`?builder=1\` — Enable Builder export tools in Presenter Menu
- \`?preview=1\` — Chrome-less isolated slide preview
`;
}
