"use client";

import React, { useState } from "react";
import { Check, Copy, Palette, RotateCcw, X } from "lucide-react";
import { ThemePresetId, useArena } from "@/lib/arena-context";

const PRESETS: { id: ThemePresetId; name: string; sw: [string, string, string] }[] = [
  { id: "midnight-arena", name: "Midnight Arena", sw: ["#060b16", "#10b981", "#06b6d4"] },
  { id: "crimson-pro", name: "Crimson Pro", sw: ["#0b070c", "#f43f5e", "#fb923c"] },
  { id: "royal-cobalt", name: "Royal Cobalt", sw: ["#050a18", "#3b82f6", "#22d3ee"] },
  { id: "warm-sand", name: "Warm Sand (Light)", sw: ["#f5efe6", "#059669", "#0284c7"] },
];

export function ThemeStudioDrawer() {
  const {
    themePreset,
    setThemePreset,
    customColors,
    setCustomColors,
    themeDrawerOpen,
    setThemeDrawerOpen,
  } = useArena();
  const [copied, setCopied] = useState(false);

  if (!themeDrawerOpen || !customColors) return null;

  const cssSnippet = `:root {\n  --bg-canvas: ${customColors.canvasBg};\n  --accent-primary: ${customColors.accentPrimary};\n  --accent-secondary: ${customColors.accentSecondary};\n  --accent-gold: ${customColors.accentGold};\n  --gradient-cta: linear-gradient(135deg, ${customColors.accentPrimary} 0%, ${customColors.accentSecondary} 100%);\n}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(cssSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm">
      <div className="arena-glass h-full w-full max-w-md overflow-y-auto border-l border-[var(--border-strong)] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="arena-cta flex h-9 w-9 items-center justify-center rounded-xl">
              <Palette className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold">Live Color & Gradient Studio</h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Edit Tailwind v4 CSS tokens in real time
              </p>
            </div>
          </div>
          <button
            onClick={() => setThemeDrawerOpen(false)}
            className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-white/10"
            aria-label="Close theme studio"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Presets */}
        <div className="mt-6">
          <p className="mb-3 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
            Curated Themes
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {PRESETS.map((p) => {
              const active = themePreset === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setThemePreset(p.id)}
                  className={`flex items-center justify-between rounded-xl border p-3 text-left transition ${
                    active
                      ? "border-[var(--accent-primary)] bg-white/10"
                      : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <span className="text-xs font-semibold">{p.name}</span>
                  <span className="flex -space-x-1">
                    {p.sw.map((hex, i) => (
                      <span
                        key={i}
                        className="h-4 w-4 rounded-full border border-white/30"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom live pickers */}
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
              Custom Gradient & Surface Stops
            </p>
            <button
              onClick={() => setThemePreset(themePreset)}
              className="flex items-center gap-1 text-xs text-[var(--accent-secondary)] hover:underline"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>

          {[
            { label: "Primary Accent (Gradient Start)", key: "accentPrimary" as const },
            { label: "Secondary Accent (Gradient End)", key: "accentSecondary" as const },
            { label: "Championship Gold", key: "accentGold" as const },
            { label: "Canvas Background", key: "canvasBg" as const },
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-black/15 px-3.5 py-2.5"
            >
              <span className="text-xs font-medium">{item.label}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  {customColors[item.key]}
                </span>
                <input
                  type="color"
                  value={customColors[item.key]}
                  onChange={(e) =>
                    setCustomColors({
                      ...customColors,
                      [item.key]: e.target.value,
                    })
                  }
                  className="h-7 w-9 cursor-pointer rounded border-0 bg-transparent"
                />
              </div>
            </label>
          ))}
        </div>

        {/* Live Gradient Preview + Copy CSS */}
        <div className="mt-6 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
            Generated CSS Token Block (src/app/globals.css)
          </p>
          <div
            className="h-14 w-full rounded-xl border border-white/15 shadow-inner"
            style={{
              background: `linear-gradient(135deg, ${customColors.accentPrimary}, ${customColors.accentSecondary})`,
            }}
          />
          <pre className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-black/40 p-3 font-mono text-[11px] leading-relaxed text-emerald-300">
            {cssSnippet}
          </pre>
          <button
            onClick={handleCopy}
            className="arena-cta flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition hover:opacity-95"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied CSS Variables!" : "Copy CSS Tokens"}
          </button>
        </div>
      </div>
    </div>
  );
}
