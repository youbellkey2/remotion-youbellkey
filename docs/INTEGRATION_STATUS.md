# Storytelling 3D integration checkpoint

Date: 2026-12-10  
Working branch: `integration/storytelling-3d-main-assets` (tracks `origin/integration/storytelling-3d-main-assets`)  
Base branch: `main` (not modified)  
Remote: `https://github.com/youbellkey2/remotion-youbellkey.git`

## Completed in this checkpoint

- Initialized git repository in `/home/youbellkey/Documents/remotion`; branch `main` created, working branch `integration/storytelling-3d-main-assets` tracking remote.
- Connected remote `origin` → `https://github.com/youbellkey2/remotion-youbellkey.git`; pushed commits `aae319f`, `d96b1c8`, `adba572`.
- `npm install` completed (266 packages).
- `npm run typecheck` passes (`tsc --noEmit`, no errors).
- Blender 4.2.3 LTS installed (portable, `~/blender/blender`) after apt/flatpak blocked by permissions.
- `remotion.config.ts` uses `setChromiumOpenGlRenderer("swangle")` for headless software WebGL rendering.
- `.gitignore` created (node_modules, out/, .DS_Store, IDE, logs, env).
- Audio `public/audio/voiceover.mp3` probed via ffprobe: MP3 44.1 kHz, mono, 256 kbps, duration 142.289 s.
- Transcription: faster-whisper base (int8, CPU), 344 words, Indonesian → `src/data/word-timings.raw.json`.
- `src/data/transcript.id.json` — sentence-level transcript (S01–S22).
- `src/data/storyboard.ts` — 22 shots with startFrame/endFrame at 30fps.
- Blender conversion: `cctv-camera.glb`, `siren.glb`, `siren-toa.glb` in `public/models/`.
- Downloaded open-source GLB assets (CC0):
  - `public/models/security/`: security-camera.glb, pir-sensor.glb, motion-sensor.glb, pir-innerscene.glb
  - `public/models/props/`: dvr-recorder.glb, ups.desktop.glb, ups-innerscene.glb, tv.flatscreen.glb, magnet-horseshoe.glb
  - `public/models/environment/`: apartment-room.glb, front-door.glb
  - `public/models/characters/vuena-characters/GLB/`: 8 rigged low-poly characters (CC0), Mixamo-named skeleton, 10 animations each (idle, walk, run, jump, fall, wave, punch, death, cheer, dance)
  - `public/models/environment/vuena-apartment-props/`: CC0 apartment props
- `SecurityScene.tsx` refactored to use GLB assets via `staticFile()` (Remotion 4.0 requirement):
  - security-camera.glb (replaces procedural CCTV)
  - tv.flatscreen.glb + dvr-recorder.glb (replaces procedural TV)
  - pir-sensor.glb, motion-sensor.glb (walls)
  - front-door.glb + magnet-horseshoe.glb (door contact)
  - ups.desktop.glb
  - blocky_01_hero.glb with `animation="walk"` (Vuena hero, Mixamo-named skeleton)
- `npm run still` succeeded — `out/frame.png` rendered at **1080 × 1920** (vertical 9:16), 272KB.

## Blockers

### SLDPRT conversion — BLOCKED
- Source: `public/source-assets/Minking_PTZ_MG-TC25_Camera.SLDPRT`
- FreeCAD AppImage downloads (0.20.2, 0.21.2, 1.0.0) all return 404 — GitHub is blocking direct release downloads from this environment.
- apt/flatpak install blocked by permissions (no sudo).
- Blender does not natively import SLDPRT.
- Workaround: document as blocked; use blockout geometry or source an alternative PTZ camera GLB from open-source repos.

### Not yet completed
- Door contact sensor (dedicated two-part model) — horseshoe magnet integrated as placeholder.
- House exterior model — `apartment-room.glb` is interior only.
- TV model for live monitor scene (S01/S02) — `tv.flatscreen.glb` integrated as static prop.
- Character animation testing — Mixamo animations baked into GLB but not yet visually verified in rendered output.
- Visual QA, contact sheets, frame inspection.
- Final video render.

## Next sequence

1. Resolve SLDPRT blocker (alternative CAD source or document as blocked with blockout).
2. Source door contact sensor magnet model and TV monitor model if needed.
3. Visual QA — inspect rendered frame, adjust GLB scales/positions.
4. Build scenes per storyboard timing (22 shots).
5. Run typecheck, render contact sheets, inspect motion and audio sync.
6. Render final video.

## Integrity note

The source files are present in this working branch, but staging a source file is not the same as integrating or validating it in a rendered scene. Keep `public/asset-manifest.json` statuses accurate as each asset passes conversion and visual QA.
