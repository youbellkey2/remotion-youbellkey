# Storytelling 3D integration checkpoint

Date: 2026-12-09
Working branch: `integration/storytelling-3d-main-assets`
Base branch: `main`

## Completed in this checkpoint

- Created an isolated working branch from `main`; `main` was not modified.
- Staged the existing MP3 under `public/audio/voiceover.mp3` by reusing the same Git blob.
- Staged the existing Blender sources under `public/source-assets/`:
  - `cctv.blend`
  - `Siren.blend`
  - `siren (TOA).blend`
- Staged the existing SolidWorks source under `public/source-assets/Minking_PTZ_MG-TC25_Camera.SLDPRT`.
- Added the Remotion Three.js / React Three Fiber foundation from `visual-upgrade/3d-foundation`.
- Added a Blender-to-GLB conversion script and GitHub Actions workflow.
- Registered the 3D prototype composition at 1080x1920, 30fps.

## Not yet completed / not to be represented as complete

- Blender conversion has not yet been run or validated. GLB output files do not exist yet.
- The SolidWorks SLDPRT file is retained as a source only; Blender does not natively import it. A CAD conversion path must be selected and verified.
- The voice-over has not yet been duration-probed, transcribed, or aligned to word-level timestamps.
- The 3D scene is still a blocking prototype. Its CCTV and human are not yet replaced by validated imported hero assets.
- DVR, door contact sensor, PIR motion sensor, UPS, house exterior/interior, and other required hero props have not yet been sourced or integrated.
- The vertical camera framing and scene-specific compositions still require visual review.
- No final video has been rendered or inspected.

## Next sequence

1. Run the Blender conversion workflow and inspect the generated GLBs.
2. Probe the exact voice-over duration and generate word-level timestamps from the supplied audio.
3. Build the narration timeline by sentence, word timing, and pauses.
4. Source or create missing hero assets, recording provenance and licenses.
5. Replace blocking geometry with validated models and implement rigged character/device interactions.
6. Build scene transitions and camera choreography for 9:16.
7. Run typecheck, render frame/contact sheets, inspect motion and audio sync, then render the final video.

## Integrity note

The source files are present in this working branch, but staging a source file is not the same as integrating or validating it in a rendered scene. Keep `public/asset-manifest.json` statuses accurate as each asset passes conversion and visual QA.
