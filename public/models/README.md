# Local free 3D assets

This folder is intentionally a manifest and loader integration, not a claim that third-party binary assets have already been downloaded.

## Add a character (CC0 only)

1. Download a Quaternius character pack whose specific pack page or included license explicitly says **CC0**. Prefer a pack with a rigged humanoid and animation clips.
2. Convert the character to GLB with Blender if the source is FBX/Blend. Preserve the armature and animation clips.
3. Save it as `public/models/characters/quaternius-character.glb`.
4. Update `public/asset-manifest.json` with the exact pack name, source page, license, and animation clip names.
5. In `src/SecurityScene.tsx`, set `USE_QUATERNIUS_CHARACTER` to `true` and set the exact clip name in the `animation` prop (or omit it to use the first clip).

## Add Kenney props

Use only a pack individually marked CC0. Export individual props as GLB under `public/models/props/`. Do not copy an entire pack into this public repository unless its license permits redistribution.

## Add Poly Haven lighting

Download a CC0 HDRI from Poly Haven and store it in `public/hdri/`. Keep the source URL and license in the manifest. Use local files only; rendering must not make network requests.

## Deterministic animation

Use `AssetModel` for animated GLB characters. It evaluates the animation mixer at `frame / fps` using Remotion's current frame. Do not replace this with `useFrame`, timers, random motion, or wall-clock deltas.
