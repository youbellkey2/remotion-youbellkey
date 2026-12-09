# remotion-youbellkey

A Remotion project for a vertical 3D storytelling video about a home CCTV/security system.

## Antigravity production brief

[![Download Antigravity Master Instructions](https://img.shields.io/badge/Download-Antigravity%20Master%20Instructions-2ea44f?style=for-the-badge&logo=markdown&logoColor=white)](https://github.com/youbellkey2/remotion-youbellkey/raw/refs/heads/integration/storytelling-3d-main-assets/docs/ANTIGRAVITY_MASTER_INSTRUCTIONS.md?download=1)

**Start here:** [Read the complete Antigravity Master Instructions](docs/ANTIGRAVITY_MASTER_INSTRUCTIONS.md).

The master brief defines the final visual target, technical rules, asset requirements, staged production plan, validation gates, QA evidence, and the first task Antigravity must execute. Give Antigravity that document before asking it to modify the project.

> Work on `integration/storytelling-3d-main-assets`. Do not modify or merge into `main` without the owner's approval.

## Project target

- Vertical video: **1080 × 1920 (9:16)**
- Frame rate: **30 fps**
- Language: Indonesian
- Voice-over source: `public/audio/voiceover.mp3`
- Visual direction: cinematic 3D explainer/storytelling
- Required timing: sentence/shot timeline plus word-level timestamps aligned to the actual voice-over

## Production documents

| Document | Purpose |
|---|---|
| [Antigravity Master Instructions](docs/ANTIGRAVITY_MASTER_INSTRUCTIONS.md) | Main production contract and step-by-step execution instructions |
| [Integration Status](docs/INTEGRATION_STATUS.md) | Verified current state, completed work, and blockers |
| [Asset Pipeline](ASSET_PIPELINE.md) | Model conversion and asset pipeline notes |
| [Asset Manifest](public/asset-manifest.json) | Current asset inventory/status metadata |

## Current project structure

```text
.
├── docs/
│   ├── ANTIGRAVITY_MASTER_INSTRUCTIONS.md
│   └── INTEGRATION_STATUS.md
├── public/
│   ├── audio/
│   │   └── voiceover.mp3
│   ├── models/
│   └── source-assets/
├── scripts/
│   └── blender_to_glb.py
├── src/
│   ├── AssetModel.tsx
│   ├── HelloWorld.tsx
│   ├── Root.tsx
│   ├── SecurityScene.tsx
│   └── index.ts
├── .github/
│   └── workflows/
└── package.json
```

The master instructions describe the intended modular structure. Refactor toward it incrementally; do not move files blindly before imports, workflows, typecheck, and render are validated.

## Requirements

- Node.js 18 or later (Node 22 is also suitable for the current environment)
- npm
- Blender for the `convert:models` script
- FFmpeg/FFprobe for audio/video inspection and final media QA

## Install dependencies

```bash
npm install
```

## Start Remotion Studio

```bash
npm run dev
```

## Typecheck

```bash
npm run typecheck
```

## Convert Blender models

```bash
npm run convert:models
```

This requires Blender to be installed and available on PATH. Conversion output must still be inspected and tested in Remotion before an asset is marked integrated.

## Render

```bash
npm run render
```

The current script targets the `SecurityScene` composition and writes `out/security-scene.mp4`. Verify the composition and duration before treating this as the final storytelling render.

## Important status note

The repository currently contains staged source assets and an initial 3D foundation. This does **not** mean every asset has been converted, integrated, or visually validated. The voice-over still needs actual duration probing, transcription, and word-level alignment; the final scene build and final render QA remain production tasks. See [Integration Status](docs/INTEGRATION_STATUS.md) and follow the gates in the master instructions.
