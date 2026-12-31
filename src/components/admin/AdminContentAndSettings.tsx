"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  KeyRound,
  Plus,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import type {
  AnimationLevel,
  FireworksIntensity,
  LanternSpeed,
  SiteContent,
  TextStyleConfig,
  ThemePreset,
} from "@/lib/types";
import { MediaDropzone } from "./MediaDropzone";
import { ThemedSelect } from "./ThemedSelect";

function TextStyleEditor({
  label,
  value,
  onChange,
}: {
  label: string;
  value: TextStyleConfig;
  onChange: (next: TextStyleConfig) => void;
}) {
  return (
    <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4">
      <p className="text-[11px] font-medium tracking-wider text-neutral-600 uppercase">
        {label} Typography & Style
      </p>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div>
          <label className="block text-[10px] text-neutral-500 uppercase">Font</label>
          <ThemedSelect
            className="mt-1"
            ariaLabel={`${label} font`}
            value={value.fontFamily}
            onChange={(val) =>
              onChange({ ...value, fontFamily: val as TextStyleConfig["fontFamily"] })
            }
            options={[
              { value: "serif", label: "Poetic Serif" },
              { value: "cinzel", label: "Cinematic Display" },
              { value: "sans", label: "Modern Sans" },
            ]}
          />
        </div>

        <div>
          <label className="block text-[10px] text-neutral-500 uppercase">Alignment</label>
          <ThemedSelect
            className="mt-1"
            ariaLabel={`${label} alignment`}
            value={value.alignment}
            onChange={(val) =>
              onChange({ ...value, alignment: val as TextStyleConfig["alignment"] })
            }
            options={[
              { value: "center", label: "Center" },
              { value: "left", label: "Left" },
            ]}
          />
        </div>

        <div>
          <label className="block text-[10px] text-neutral-500 uppercase">Glow</label>
          <ThemedSelect
            className="mt-1"
            ariaLabel={`${label} glow intensity`}
            value={value.glowIntensity}
            onChange={(val) =>
              onChange({
                ...value,
                glowIntensity: val as TextStyleConfig["glowIntensity"],
              })
            }
            options={[
              { value: "subtle", label: "Subtle" },
              { value: "radiant", label: "Radiant" },
              { value: "intense", label: "Intense" },
            ]}
          />
        </div>

        <div>
          <label className="block text-[10px] text-neutral-500 uppercase">Scale</label>
          <ThemedSelect
            className="mt-1"
            ariaLabel={`${label} scale`}
            value={value.scale}
            onChange={(val) =>
              onChange({ ...value, scale: val as TextStyleConfig["scale"] })
            }
            options={[
              { value: "compact", label: "Compact" },
              { value: "standard", label: "Standard" },
              { value: "grand", label: "Grand" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

export function AdminContentModule({
  draft,
  onChangeDraft,
}: {
  draft: SiteContent;
  onChangeDraft: (next: SiteContent) => void;
}) {
  const addWordMessage = () => {
    const nextIdx = draft.myWords.messages.length + 1;
    const nextMessages = [
      ...draft.myWords.messages,
      {
        id: `msg-${Date.now()}`,
        text: "Another note from my heart... 💛",
        note: `Note ${nextIdx}`,
        sortOrder: draft.myWords.messages.length,
      },
    ];
    onChangeDraft({
      ...draft,
      myWords: { ...draft.myWords, messages: nextMessages },
    });
  };

  const removeWordMessage = (id: string) => {
    const nextMessages = draft.myWords.messages
      .filter((m) => m.id !== id)
      .map((m, idx) => ({ ...m, sortOrder: idx }));
    onChangeDraft({
      ...draft,
      myWords: { ...draft.myWords, messages: nextMessages },
    });
  };

  const moveWordMessage = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= draft.myWords.messages.length) return;
    const copy = [...draft.myWords.messages];
    const [moved] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, moved);
    onChangeDraft({
      ...draft,
      myWords: {
        ...draft.myWords,
        messages: copy.map((m, i) => ({ ...m, sortOrder: i })),
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Page 1: /welcome */}
      <section className="space-y-4 rounded-xl border border-neutral-200 bg-white p-6">
        <h2 className="font-display text-sm tracking-wider text-neutral-900 uppercase">
          Page 1 · /welcome
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-medium text-neutral-600 uppercase">
              Greeting
            </label>
            <input
              type="text"
              value={draft.welcome.greeting}
              onChange={(e) =>
                onChangeDraft({
                  ...draft,
                  welcome: { ...draft.welcome, greeting: e.target.value },
                })
              }
              className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-neutral-600 uppercase">
              Button Label
            </label>
            <input
              type="text"
              value={draft.welcome.ctaLabel}
              onChange={(e) =>
                onChangeDraft({
                  ...draft,
                  welcome: { ...draft.welcome, ctaLabel: e.target.value },
                })
              }
              className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
            />
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-medium text-neutral-600 uppercase">
            Subtitle Message
          </label>
          <textarea
            rows={2}
            value={draft.welcome.subtitle}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                welcome: { ...draft.welcome, subtitle: e.target.value },
              })
            }
            className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
        </div>
        <TextStyleEditor
          label="Welcome"
          value={draft.welcome.style}
          onChange={(style) =>
            onChangeDraft({ ...draft, welcome: { ...draft.welcome, style } })
          }
        />
      </section>

      {/* Page 2: /2026 */}
      <section className="space-y-4 rounded-xl border border-neutral-200 bg-white p-6">
        <h2 className="font-display text-sm tracking-wider text-neutral-900 uppercase">
          Page 2 · /2026
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-medium text-neutral-600 uppercase">
              Page Title
            </label>
            <input
              type="text"
              value={draft.story2026.title}
              onChange={(e) =>
                onChangeDraft({
                  ...draft,
                  story2026: { ...draft.story2026, title: e.target.value },
                })
              }
              className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-neutral-600 uppercase">
              Subtitle
            </label>
            <input
              type="text"
              value={draft.story2026.subtitle}
              onChange={(e) =>
                onChangeDraft({
                  ...draft,
                  story2026: { ...draft.story2026, subtitle: e.target.value },
                })
              }
              className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
            />
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-medium text-neutral-600 uppercase">
            Emotional Storytelling
          </label>
          <textarea
            rows={3}
            value={draft.story2026.storyText}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                story2026: { ...draft.story2026, storyText: e.target.value },
              })
            }
            className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-medium text-neutral-600 uppercase">
              Last Sunday (Dec 27) Note
            </label>
            <textarea
              rows={2}
              value={draft.story2026.lastSundayNote}
              onChange={(e) =>
                onChangeDraft({
                  ...draft,
                  story2026: { ...draft.story2026, lastSundayNote: e.target.value },
                })
              }
              className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-neutral-600 uppercase">
              Final Morning (Dec 31) Note
            </label>
            <textarea
              rows={2}
              value={draft.story2026.finalMorningNote}
              onChange={(e) =>
                onChangeDraft({
                  ...draft,
                  story2026: { ...draft.story2026, finalMorningNote: e.target.value },
                })
              }
              className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
            />
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-medium text-neutral-600 uppercase">
            Final Evening (Dec 31) Note
          </label>
          <textarea
            rows={2}
            value={draft.story2026.finalEveningNote}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                story2026: { ...draft.story2026, finalEveningNote: e.target.value },
              })
            }
            className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
        </div>
        <TextStyleEditor
          label="2026 Story"
          value={draft.story2026.style}
          onChange={(style) =>
            onChangeDraft({ ...draft, story2026: { ...draft.story2026, style } })
          }
        />
      </section>

      {/* Page 3: /memories & Page 5: /countdown */}
      <section className="grid gap-6 rounded-xl border border-neutral-200 bg-white p-6 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="font-display text-sm tracking-wider text-neutral-900 uppercase">
            Page 3 · /memories
          </h2>
          <input
            type="text"
            value={draft.memoriesPage.title}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                memoriesPage: { ...draft.memoriesPage, title: e.target.value },
              })
            }
            className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
          <input
            type="text"
            value={draft.memoriesPage.subtitle}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                memoriesPage: { ...draft.memoriesPage, subtitle: e.target.value },
              })
            }
            className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-sm tracking-wider text-neutral-900 uppercase">
            Page 5 · /countdown
          </h2>
          <input
            type="text"
            value={draft.countdownPage.title}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                countdownPage: { ...draft.countdownPage, title: e.target.value },
              })
            }
            className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
          <textarea
            rows={2}
            value={draft.countdownPage.poeticMessage}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                countdownPage: { ...draft.countdownPage, poeticMessage: e.target.value },
              })
            }
            className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
        </div>
      </section>

      {/* Page 4: /my-words */}
      <section className="space-y-5 rounded-xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-sm tracking-wider text-neutral-900 uppercase">
            Page 4 · /my-words (Individual Paragraphs & Letter)
          </h2>
          <button
            type="button"
            onClick={addWordMessage}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-neutral-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-neutral-800"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Message Paragraph
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            value={draft.myWords.title}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                myWords: { ...draft.myWords, title: e.target.value },
              })
            }
            className="rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
          <input
            type="text"
            value={draft.myWords.subtitle}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                myWords: { ...draft.myWords, subtitle: e.target.value },
              })
            }
            className="rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
        </div>

        <div className="space-y-3">
          {draft.myWords.messages.map((msg, idx) => (
            <div
              key={msg.id}
              className="flex flex-col gap-2 rounded-lg border border-neutral-200 bg-neutral-50 p-3.5 sm:flex-row sm:items-start"
            >
              <input
                type="text"
                value={msg.note ?? ""}
                onChange={(e) => {
                  const next = draft.myWords.messages.map((m) =>
                    m.id === msg.id ? { ...m, note: e.target.value } : m
                  );
                  onChangeDraft({
                    ...draft,
                    myWords: { ...draft.myWords, messages: next },
                  });
                }}
                placeholder="Label"
                className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-xs font-medium text-neutral-800 sm:w-44"
              />
              <textarea
                rows={3}
                value={msg.text}
                onChange={(e) => {
                  const next = draft.myWords.messages.map((m) =>
                    m.id === msg.id ? { ...m, text: e.target.value } : m
                  );
                  onChangeDraft({
                    ...draft,
                    myWords: { ...draft.myWords, messages: next },
                  });
                }}
                className="flex-1 rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900"
              />
              <div className="flex items-center gap-1 self-end sm:self-center">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveWordMessage(idx, -1)}
                  className="cursor-pointer rounded border border-neutral-300 bg-white p-1.5 text-neutral-700 disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === draft.myWords.messages.length - 1}
                  onClick={() => moveWordMessage(idx, 1)}
                  className="cursor-pointer rounded border border-neutral-300 bg-white p-1.5 text-neutral-700 disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeWordMessage(msg.id)}
                  className="cursor-pointer rounded border border-rose-200 bg-rose-50 p-1.5 text-rose-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
          <h3 className="font-display text-xs font-semibold tracking-wider text-neutral-800 uppercase">
            Handwritten Final Letter
          </h3>
          <input
            type="text"
            value={draft.myWords.handwrittenLetter.salutation}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                myWords: {
                  ...draft.myWords,
                  handwrittenLetter: {
                    ...draft.myWords.handwrittenLetter,
                    salutation: e.target.value,
                  },
                },
              })
            }
            className="w-full rounded border border-neutral-300 bg-white px-3.5 py-2 text-sm text-neutral-900"
          />
          <textarea
            rows={4}
            value={draft.myWords.handwrittenLetter.body}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                myWords: {
                  ...draft.myWords,
                  handwrittenLetter: {
                    ...draft.myWords.handwrittenLetter,
                    body: e.target.value,
                  },
                },
              })
            }
            className="w-full rounded border border-neutral-300 bg-white px-3.5 py-2 text-sm text-neutral-900"
          />
          <input
            type="text"
            value={draft.myWords.handwrittenLetter.signature}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                myWords: {
                  ...draft.myWords,
                  handwrittenLetter: {
                    ...draft.myWords.handwrittenLetter,
                    signature: e.target.value,
                  },
                },
              })
            }
            className="w-full rounded border border-neutral-300 bg-white px-3.5 py-2 text-sm text-neutral-900"
          />
        </div>

        <TextStyleEditor
          label="My Words"
          value={draft.myWords.style}
          onChange={(style) =>
            onChangeDraft({ ...draft, myWords: { ...draft.myWords, style } })
          }
        />
      </section>
    </div>
  );
}

export function AdminCelebrationModule({
  draft,
  onChangeDraft,
}: {
  draft: SiteContent;
  onChangeDraft: (next: SiteContent) => void;
}) {
  const celeb = draft.celebration;
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const handleUploadCelebrationVideo = async (file: File) => {
    setVideoFile(file);
    setUploadingVideo(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "celebration");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { url?: string; mediaKind?: string };
      if (res.ok && data.url && data.mediaKind === "video") {
        onChangeDraft({
          ...draft,
          celebration: { ...celeb, celebrationVideoUrl: data.url },
        });
      }
    } finally {
      setUploadingVideo(false);
    }
  };

  const addWish = () => {
    onChangeDraft({
      ...draft,
      celebration: {
        ...celeb,
        wishes2027: [
          ...(celeb.wishes2027 ?? []),
          "I want to make another unforgettable 2027 moment with you. ✨💛",
        ],
      },
    });
  };

  const updateWish = (idx: number, value: string) => {
    const next = (celeb.wishes2027 ?? []).map((w, i) => (i === idx ? value : w));
    onChangeDraft({
      ...draft,
      celebration: { ...celeb, wishes2027: next },
    });
  };

  const removeWish = (idx: number) => {
    const next = (celeb.wishes2027 ?? []).filter((_, i) => i !== idx);
    onChangeDraft({
      ...draft,
      celebration: { ...celeb, wishes2027: next },
    });
  };

  const addStory = () => {
    const current = celeb.stories2027 ?? [];
    onChangeDraft({
      ...draft,
      celebration: {
        ...celeb,
        stories2027: [
          ...current,
          {
            id: `st-${Date.now()}`,
            chapterTag: `Chapter ${current.length + 1} · 2027`,
            title: "Another Story Waiting For Us ✨",
            moodEmoji: "💛",
            body: "Write a heartfelt 2027 story or memory plan for Kanmani here...",
          },
        ],
      },
    });
  };

  const updateStory = (
    idx: number,
    patch: Partial<{ chapterTag: string; title: string; body: string; moodEmoji: string }>
  ) => {
    const next = (celeb.stories2027 ?? []).map((st, i) =>
      i === idx ? { ...st, ...patch } : st
    );
    onChangeDraft({
      ...draft,
      celebration: { ...celeb, stories2027: next },
    });
  };

  const removeStory = (idx: number) => {
    const next = (celeb.stories2027 ?? []).filter((_, i) => i !== idx);
    onChangeDraft({
      ...draft,
      celebration: { ...celeb, stories2027: next },
    });
  };

  const addPromise = () => {
    const current = celeb.promises2027 ?? [];
    onChangeDraft({
      ...draft,
      celebration: {
        ...celeb,
        promises2027: [
          ...current,
          {
            id: `pr-${Date.now()}`,
            frontTitle: "My 2027 Promise",
            backMessage: "I will always stand beside you in every chapter of 2027. 💛",
            emoji: "🤞",
          },
        ],
      },
    });
  };

  const updatePromise = (
    idx: number,
    patch: Partial<{ frontTitle: string; backMessage: string; emoji: string }>
  ) => {
    const next = (celeb.promises2027 ?? []).map((pr, i) =>
      i === idx ? { ...pr, ...patch } : pr
    );
    onChangeDraft({
      ...draft,
      celebration: { ...celeb, promises2027: next },
    });
  };

  const removePromise = (idx: number) => {
    const next = (celeb.promises2027 ?? []).filter((_, i) => i !== idx);
    onChangeDraft({
      ...draft,
      celebration: { ...celeb, promises2027: next },
    });
  };

  const addBucketItem = () => {
    const current = celeb.bucketList2027 ?? [];
    onChangeDraft({
      ...draft,
      celebration: {
        ...celeb,
        bucketList2027: [
          ...current,
          {
            id: `bk-${Date.now()}`,
            title: "New 2027 Adventure Together",
            subtitle: "A special outing, coffee meetup, or celebration plan.",
            seasonTag: "2027 Plan",
            emoji: "✨",
          },
        ],
      },
    });
  };

  const updateBucketItem = (
    idx: number,
    patch: Partial<{ title: string; subtitle: string; seasonTag: string; emoji: string }>
  ) => {
    const next = (celeb.bucketList2027 ?? []).map((bk, i) =>
      i === idx ? { ...bk, ...patch } : bk
    );
    onChangeDraft({
      ...draft,
      celebration: { ...celeb, bucketList2027: next },
    });
  };

  const removeBucketItem = (idx: number) => {
    const next = (celeb.bucketList2027 ?? []).filter((_, i) => i !== idx);
    onChangeDraft({
      ...draft,
      celebration: { ...celeb, bucketList2027: next },
    });
  };

  return (
    <div className="space-y-6 rounded-xl border border-neutral-200 bg-white p-6">
      <div className="flex items-center gap-2 text-neutral-900">
        <Sparkles className="h-4 w-4" />
        <h2 className="font-display text-sm tracking-wider uppercase">
          Countdown Target & 2027 Celebration Settings
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-[11px] font-medium text-neutral-600 uppercase">
            New Year Greeting
          </label>
          <input
            type="text"
            value={celeb.greeting}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                celebration: { ...celeb, greeting: e.target.value },
              })
            }
            className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-neutral-600 uppercase">
            Replay Button Label
          </label>
          <input
            type="text"
            value={celeb.replayLabel}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                celebration: { ...celeb, replayLabel: e.target.value },
              })
            }
            className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-medium text-neutral-600 uppercase">
          Blessing Message
        </label>
        <textarea
          rows={2}
          value={celeb.blessing}
          onChange={(e) =>
            onChangeDraft({
              ...draft,
              celebration: { ...celeb, blessing: e.target.value },
            })
          }
          className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
        />
      </div>

      <div>
        <label className="block text-[11px] font-medium text-neutral-600 uppercase">
          Final Personal Message
        </label>
        <textarea
          rows={3}
          value={celeb.personalMessage}
          onChange={(e) =>
            onChangeDraft({
              ...draft,
              celebration: { ...celeb, personalMessage: e.target.value },
            })
          }
          className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-[11px] font-medium text-neutral-600 uppercase">
            Fireworks Intensity
          </label>
          <ThemedSelect
            className="mt-1.5"
            ariaLabel="Fireworks Intensity"
            value={celeb.fireworksIntensity}
            onChange={(val) =>
              onChangeDraft({
                ...draft,
                celebration: {
                  ...celeb,
                  fireworksIntensity: val as FireworksIntensity,
                },
              })
            }
            options={[
              { value: "gentle", label: "Gentle" },
              { value: "grand", label: "Grand" },
              { value: "spectacular", label: "Spectacular" },
            ]}
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-neutral-600 uppercase">
            3D Sky Lantern Count ({celeb.lanternCount})
          </label>
          <input
            type="range"
            min={40}
            max={240}
            step={10}
            value={celeb.lanternCount}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                celebration: { ...celeb, lanternCount: Number(e.target.value) },
              })
            }
            className="mt-3 w-full accent-neutral-900 cursor-pointer"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-neutral-600 uppercase">
            Lantern Motion Speed
          </label>
          <ThemedSelect
            className="mt-1.5"
            ariaLabel="Lantern Motion Speed"
            value={celeb.lanternSpeed}
            onChange={(val) =>
              onChangeDraft({
                ...draft,
                celebration: {
                  ...celeb,
                  lanternSpeed: val as LanternSpeed,
                },
              })
            }
            options={[
              { value: "slow", label: "Slow & Poetic" },
              { value: "serene", label: "Serene" },
              { value: "lively", label: "Lively" },
            ]}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-[11px] font-medium text-neutral-600 uppercase">
            Target Date & Time (Wall Clock, ISO)
          </label>
          <input
            type="text"
            value={celeb.targetIso}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                celebration: { ...celeb, targetIso: e.target.value },
              })
            }
            placeholder="2027-01-01T00:00:00"
            className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-neutral-600 uppercase">
            Countdown Timezone (IANA)
          </label>
          <input
            type="text"
            value={celeb.timezone}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                celebration: { ...celeb, timezone: e.target.value },
              })
            }
            placeholder="Asia/Kolkata"
            className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
        </div>
      </div>

      {/* 2027 Wishes List */}
      <div className="space-y-3 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-xs font-semibold tracking-wider text-neutral-800 uppercase">
              2027 Wishes & Promises For Kanmani
            </h3>
            <p className="text-xs text-neutral-500">
              Shown during the 2027 celebration (coffee date, special plans, love notes).
            </p>
          </div>
          <button
            type="button"
            onClick={addWish}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-neutral-900 px-3 py-1.5 text-xs text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Add 2027 Wish
          </button>
        </div>

        <div className="space-y-2.5">
          {(celeb.wishes2027 ?? []).map((wish, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <textarea
                rows={2}
                value={wish}
                onChange={(e) => updateWish(idx, e.target.value)}
                className="flex-1 rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900"
              />
              <button
                type="button"
                onClick={() => removeWish(idx)}
                className="cursor-pointer rounded border border-rose-200 bg-rose-50 p-2 text-rose-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 2027 Stories / Storybook Chapters */}
      <div className="space-y-3 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-xs font-semibold tracking-wider text-neutral-800 uppercase">
              Our 2027 Stories & Storybook Chapters
            </h3>
            <p className="text-xs text-neutral-500">
              Interactive multi-chapter 2027 stories shown inside /celebration.
            </p>
          </div>
          <button
            type="button"
            onClick={addStory}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-neutral-900 px-3 py-1.5 text-xs text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Add 2027 Story
          </button>
        </div>

        <div className="space-y-3">
          {(celeb.stories2027 ?? []).map((story, idx) => (
            <div key={story.id} className="space-y-2 rounded-lg border border-neutral-200 bg-white p-3">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={story.moodEmoji}
                  onChange={(e) => updateStory(idx, { moodEmoji: e.target.value })}
                  className="w-16 rounded border border-neutral-300 px-2 py-1.5 text-center text-sm"
                  placeholder="☕"
                />
                <input
                  type="text"
                  value={story.chapterTag}
                  onChange={(e) => updateStory(idx, { chapterTag: e.target.value })}
                  className="flex-1 rounded border border-neutral-300 px-3 py-1.5 text-xs text-neutral-900"
                  placeholder="Chapter tag"
                />
                <button
                  type="button"
                  onClick={() => removeStory(idx)}
                  className="cursor-pointer rounded border border-rose-200 bg-rose-50 p-1.5 text-rose-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <input
                type="text"
                value={story.title}
                onChange={(e) => updateStory(idx, { title: e.target.value })}
                className="w-full rounded border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-900"
                placeholder="Story title"
              />
              <textarea
                rows={3}
                value={story.body}
                onChange={(e) => updateStory(idx, { body: e.target.value })}
                className="w-full rounded border border-neutral-300 px-3 py-2 text-sm text-neutral-900"
                placeholder="Story content..."
              />
            </div>
          ))}
        </div>
      </div>

      {/* 2027 Tap-to-Open Promises */}
      <div className="space-y-3 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-xs font-semibold tracking-wider text-neutral-800 uppercase">
              2027 Sealed Promises (Tap-to-Open Cards)
            </h3>
            <p className="text-xs text-neutral-500">
              Sealed promise cards Kanmani can tap open during the 2027 finale.
            </p>
          </div>
          <button
            type="button"
            onClick={addPromise}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-neutral-900 px-3 py-1.5 text-xs text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Promise
          </button>
        </div>

        <div className="space-y-2.5">
          {(celeb.promises2027 ?? []).map((pr, idx) => (
            <div key={pr.id} className="space-y-2 rounded-lg border border-neutral-200 bg-white p-3">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={pr.emoji}
                  onChange={(e) => updatePromise(idx, { emoji: e.target.value })}
                  className="w-16 rounded border border-neutral-300 px-2 py-1.5 text-center text-sm"
                />
                <input
                  type="text"
                  value={pr.frontTitle}
                  onChange={(e) => updatePromise(idx, { frontTitle: e.target.value })}
                  className="flex-1 rounded border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-900"
                />
                <button
                  type="button"
                  onClick={() => removePromise(idx)}
                  className="cursor-pointer rounded border border-rose-200 bg-rose-50 p-1.5 text-rose-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <textarea
                rows={2}
                value={pr.backMessage}
                onChange={(e) => updatePromise(idx, { backMessage: e.target.value })}
                className="w-full rounded border border-neutral-300 px-3 py-1.5 text-sm text-neutral-900"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 2027 Bucket List */}
      <div className="space-y-3 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-xs font-semibold tracking-wider text-neutral-800 uppercase">
              2027 Interactive Bucket List
            </h3>
            <p className="text-xs text-neutral-500">
              Interactive plan cards Kanmani can check off during 2027.
            </p>
          </div>
          <button
            type="button"
            onClick={addBucketItem}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-neutral-900 px-3 py-1.5 text-xs text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Plan
          </button>
        </div>

        <div className="space-y-2.5">
          {(celeb.bucketList2027 ?? []).map((item, idx) => (
            <div key={item.id} className="space-y-2 rounded-lg border border-neutral-200 bg-white p-3">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={item.emoji}
                  onChange={(e) => updateBucketItem(idx, { emoji: e.target.value })}
                  className="w-16 rounded border border-neutral-300 px-2 py-1.5 text-center text-sm"
                />
                <input
                  type="text"
                  value={item.seasonTag}
                  onChange={(e) => updateBucketItem(idx, { seasonTag: e.target.value })}
                  className="w-40 rounded border border-neutral-300 px-3 py-1.5 text-xs text-neutral-900"
                  placeholder="Season / Tag"
                />
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => updateBucketItem(idx, { title: e.target.value })}
                  className="flex-1 rounded border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-900"
                />
                <button
                  type="button"
                  onClick={() => removeBucketItem(idx)}
                  className="cursor-pointer rounded border border-rose-200 bg-rose-50 p-1.5 text-rose-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <input
                type="text"
                value={item.subtitle}
                onChange={(e) => updateBucketItem(idx, { subtitle: e.target.value })}
                className="w-full rounded border border-neutral-300 px-3 py-1.5 text-xs text-neutral-700"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Optional Video Lantern Backdrop */}
      <div className="space-y-3 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
        <h3 className="font-display text-xs font-semibold tracking-wider text-neutral-800 uppercase">
          Optional Video-Lantern Backdrop (MP4 / WebM)
        </h3>
        <p className="text-xs text-neutral-500">
          By default, /celebration renders the real-time 3D WebGL paper lanterns & fireworks. You can optionally drag & drop a looping lantern video behind it.
        </p>
        <MediaDropzone
          accept="video/*"
          file={videoFile}
          onFileSelect={(f) => {
            if (f) {
              void handleUploadCelebrationVideo(f);
            } else {
              setVideoFile(null);
            }
          }}
          label="Drop or Choose Celebration Video"
          folderHint="/nwwish/celebration"
        />
        <div className="flex flex-wrap items-center gap-3">
          {uploadingVideo && (
            <span className="text-xs text-neutral-700">Uploading to ImageKit (/nwwish/celebration)...</span>
          )}
          {celeb.celebrationVideoUrl && (
            <button
              type="button"
              onClick={() => {
                setVideoFile(null);
                onChangeDraft({
                  ...draft,
                  celebration: { ...celeb, celebrationVideoUrl: null },
                });
              }}
              className="cursor-pointer rounded border border-rose-200 bg-rose-50 px-3 py-1 text-xs text-rose-700"
            >
              Remove Custom Video
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function AdminWebsiteSettingsModule({
  draft,
  onChangeDraft,
  onSaveDraft,
  onPublish,
  onTogglePreview,
  previewEnabled,
  onNotify,
}: {
  draft: SiteContent;
  onChangeDraft: (next: SiteContent) => void;
  onSaveDraft: () => Promise<void>;
  onPublish: () => Promise<void>;
  onTogglePreview: (enable: boolean) => Promise<void>;
  previewEnabled: boolean;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [updatingPwd, setUpdatingPwd] = useState(false);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdatingPwd(true);
    try {
      const res = await fetch("/api/auth/session", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Password update failed");
      setCurrentPassword("");
      setNewPassword("");
      onNotify("Administrator password updated.");
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Failed to update password.", true);
    } finally {
      setUpdatingPwd(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="space-y-5 rounded-xl border border-neutral-200 bg-white p-6">
        <h2 className="font-display text-sm tracking-wider text-neutral-900 uppercase">
          Website Appearance & Publishing Controls
        </h2>

        <div>
          <label className="block text-[11px] font-medium text-neutral-600 uppercase">
            Website Title
          </label>
          <input
            type="text"
            value={draft.website.websiteTitle}
            onChange={(e) =>
              onChangeDraft({
                ...draft,
                website: { ...draft.website, websiteTitle: e.target.value },
              })
            }
            className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-medium text-neutral-600 uppercase">
              Color Theme
            </label>
            <ThemedSelect
              className="mt-1.5"
              ariaLabel="Color Theme"
              value={draft.website.theme}
              onChange={(val) =>
                onChangeDraft({
                  ...draft,
                  website: { ...draft.website, theme: val as ThemePreset },
                })
              }
              options={[
                { value: "midnight-gold", label: "Midnight Blue & Metallic Gold" },
                { value: "royal-sapphire", label: "Royal Sapphire & Champagne" },
                { value: "obsidian-champagne", label: "Obsidian Black & Warm Gold" },
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-neutral-600 uppercase">
              Animation Level
            </label>
            <ThemedSelect
              className="mt-1.5"
              ariaLabel="Animation Level"
              value={draft.website.animationLevel}
              onChange={(val) =>
                onChangeDraft({
                  ...draft,
                  website: {
                    ...draft.website,
                    animationLevel: val as AnimationLevel,
                  },
                })
              }
              options={[
                { value: "cinematic", label: "Cinematic Full" },
                { value: "balanced", label: "Balanced Performance" },
                { value: "reduced", label: "Reduced Motion" },
              ]}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onSaveDraft}
            className="cursor-pointer rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-medium tracking-wider text-neutral-800 uppercase hover:border-neutral-900"
          >
            Save as Draft
          </button>

          <button
            type="button"
            onClick={() => onTogglePreview(!previewEnabled)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-medium tracking-wider uppercase ${
              previewEnabled
                ? "border-sky-300 bg-sky-50 text-sky-800"
                : "border-neutral-300 bg-white text-neutral-700"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            {previewEnabled ? "Disable Draft Preview" : "Preview Draft Changes"}
          </button>

          <button
            type="button"
            onClick={onPublish}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-neutral-900 px-5 py-2 text-xs font-medium tracking-wider text-white uppercase hover:bg-neutral-800"
          >
            <Send className="h-3.5 w-3.5" />
            Publish Changes Live
          </button>
        </div>
      </section>

      {/* Change Admin Password */}
      <form
        onSubmit={handlePasswordChange}
        className="space-y-4 rounded-xl border border-neutral-200 bg-white p-6"
      >
        <div className="flex items-center gap-2 text-neutral-900">
          <KeyRound className="h-4 w-4" />
          <h2 className="font-display text-sm tracking-wider uppercase">
            Security · Change Admin Password
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Current password"
            className="rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
          <input
            type="password"
            required
            minLength={4}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password (min 4 characters)"
            className="rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900"
          />
        </div>

        <button
          type="submit"
          disabled={updatingPwd}
          className="cursor-pointer rounded-lg bg-neutral-900 px-5 py-2.5 text-xs font-medium tracking-wider text-white uppercase hover:bg-neutral-800"
        >
          {updatingPwd ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}
