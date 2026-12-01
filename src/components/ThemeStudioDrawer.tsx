"use client";

import React, { useState } from "react";
import { Check, Copy, Palette, RotateCcw, X } from "lucide-react";
import { ThemePresetId, useArena } from "@/lib/arena-context";

const PRESETS: { id: ThemePresetId; name: string; subtitle: string; sw: [string, string, string] }[] = [
  { id: "arena-dark", name: "Midnight Stadium Cobalt", subtitle: "Obsidian Slate + Court Cobalt / Gold / Crimson", sw: ["#0c1018", "#2f73f0", "#f9a816"] },
  { id: "arena-light", name: "Day Arena Frost", subtitle: "Clean Athletic White + Cobalt Slate", sw: ["#f5f7fa", "#2563eb", "#f9a816"] },
  { id: "slate-crimson", name: "VS Crimson Arena", subtitle: "Tournament Slate + Coral Red", sw: ["#0b0d14", "#f13b60", "#f9a816"] },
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

  const cssSnippet = `/* Paste into src/app/globals.css */\n--primary-bright: ${customColors.primaryBright};\n--primary-darker: ${customColors.primaryDarker};\n--background: ${customColors.canvasBg};\n--card-bg: ${customColors.cardBg};`;

  const handleCopy = () => {
    navigator.clipboard.writeText(cssSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
      <div className="h-full w-full max-w-md overflow-y-auto border-l border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-6 text-[hsl(var(--foreground))]">
        <div className="flex items-center justify-between border-b border-[hsl(var(--border))] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="btn-brand flex h-9 w-9 items-center justify-center rounded-xl">
              <Palette className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-bold">Live Color & Surface Studio</h2>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                Dr. Arefin two-tone HSL token editor
              </p>
            </div>
          </div>
          <button
            onClick={() => setThemeDrawerOpen(false)}
            className="rounded-lg p-2 text-[hsl(var(--muted-foreground))] hover:bg-white/10"
            aria-label="Close theme studio"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6">
          <p className="mb-3 text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
            Approved Presets
          </p>
          <div className="space-y-2.5">
            {PRESETS.map((p) => {
              const active = themePreset === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setThemePreset(p.id)}
                  className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition ${
                    active
                      ? "border-[hsl(var(--primary-bright))] bg-[hsl(var(--card))]"
                      : "border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] hover:border-[hsl(var(--card-border-hover))]"
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold">{p.name}</div>
                    <div className="text-xs text-[hsl(var(--muted-foreground))]">{p.subtitle}</div>
                  </div>
                  <span className="flex -space-x-1">
                    {p.sw.map((hex, i) => (
                      <span
                        key={i}
                        className="h-5 w-5 rounded-full border border-white/30"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
              Custom Surface & Accent Stops
            </p>
            <button
              onClick={() => setThemePreset(themePreset)}
              className="flex items-center gap-1 text-xs font-medium text-[hsl(var(--primary-bright))] hover:underline"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>

          {[
            { label: "Resting Accent (--primary-bright)", key: "primaryBright" as const },
            { label: "Hover Accent (--primary-darker)", key: "primaryDarker" as const },
            { label: "Page Canvas (--background)", key: "canvasBg" as const },
            { label: "Card Surface (--card-bg)", key: "cardBg" as const },
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3.5 py-2.5"
            >
              <span className="text-xs font-medium">{item.label}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[hsl(var(--muted-foreground))]">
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

        <div className="mt-6 space-y-3">
          <pre className="overflow-x-auto rounded-xl border border-[hsl(var(--border))] bg-black/50 p-3 font-mono text-[11px] leading-relaxed text-sky-300">
            {cssSnippet}
          </pre>
          <button
            onClick={handleCopy}
            className="btn-brand flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied Token Snippet!" : "Copy CSS Tokens"}
          </button>
        </div>
      </div>
    </div>
  );
}
