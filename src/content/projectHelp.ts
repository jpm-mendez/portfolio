import { projects } from './projects'

const copy: Record<string, { overview: string; details: string[] }> = {
  '1352586659': {
    overview:
      'This portfolio brings my projects together with real previews and interactive motion. Its intro leads into a selection reel with direct project links.',
    details: [
      `The live reel contains ${projects.length} projects, with their own media and resource links.`,
      'The active site includes the typography intro, project reel and accessible controls.',
    ],
  },
  '1000000003': {
    overview:
      'Miku Desktop is a Hatsune Miku themed Arch Linux and Hyprland desktop with a custom Quickshell sidebar, a dashboard, a rain lock screen and Light, Miku and Dark appearances.',
    details: [
      'Adapted from an MIT-licensed Hyprland setup, recoloured and re-themed, with install, monitor setup and recovery tools.',
      'Still an untested adaptation: the files have only been checked for syntax.',
    ],
  },
  '1506414755': {
    overview:
      'A minimal monochrome CachyOS Hyprland desktop built around Caelestia Shell, featuring a native 1920×1080 wallpaper, switchable accent colors, and keyboard-driven navigation.',
    details: [
      'Includes an interactive showcase, doctor/plan/verify installer with transaction-based rollback, and VS Code theming.',
      'MIT-licensed dotfiles covering dashboard, media, performance, weather, launcher, and session controls.',
    ],
  },
  '1000000001': {
    overview:
      'MikuBoard is a Windows desktop application that turns your microphone into Hatsune Miku and mixes it with soundboard clips into a virtual microphone for Discord, Roblox Voice Chat, VRChat, OBS, and PC games.',
    details: [
      'RVC v2 CUDA voice conversion runs in an isolated process so the UI and audio callbacks never freeze.',
      'Includes global fullscreen-safe hotkeys, noise gate with optional RNNoise, and VB-Audio Virtual Cable routing.',
    ],
  },
  '1492337733': {
    overview:
      'Hermes Workspace is a local-first workspace for persistent projects, streamed local LLM conversations, attachments, voice capture, and explicit permission boundaries.',
    details: [
      'Runs against a local llama.cpp runtime with an unprivileged loopback UI and server-held approval policies.',
      'Includes nested project folders, recoverable deletion, and separately gated guest-execution controls.',
    ],
  },
  '1000000002': {
    overview:
      'FeliVet Insight is an on-device feline skin screening app. It runs a YOLOv11 model on a photo of a cat’s skin to look for scabies, ringworm, and flea allergy, then combines that with optional symptoms for a Stable, Moderate, or High urgency summary.',
    details: [
      'Everything runs locally on device with no photos uploaded, plus multi-cat profile tracking and PDF report export.',
      'Triage aid only, not a medical diagnosis. Always consult a licensed veterinarian.',
    ],
  },
  '1492275180': {
    overview:
      'codex-hermes-router is a small, model-agnostic delegation layer that lets Codex offload bounded scouting, research, review, and prototyping to local FAST or STRONG Hermes workers while keeping final authority.',
    details: [
      'Explicit mode and tier routing (scout, research, review, prototype) with fail-closed Hermes guard hooks.',
      'Prototype mode isolates edits in an exact-HEAD worktree while Codex owns verification and Git integration.',
    ],
  },
  '1353608040': {
    overview:
      'The README introducing my public GitHub work. It connects my profile to the projects and experiences I build.',
    details: [
      'A documentation project in the jpm-mendez/jpm-mendez repository.',
      'Links connect the profile to MikuBoard, FeliVet Insight and other public projects.',
    ],
  },
}

export function projectHelp(id: string) {
  const project = projects.find((p) => p.id === id)
  if (!project || !copy[id]) throw new Error(`Missing project help: ${id}`)
  return { project, ...copy[id] }
}
