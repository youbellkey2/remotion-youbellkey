# Free 3D asset pipeline

This project keeps the render pipeline local and free: Remotion + Three.js + React Three Fiber. No paid API, hosted renderer, subscription asset store, or runtime asset API is required.

## Asset roles

- **Quaternius**: primary animated human characters and larger environment kits. Check the license included with each downloaded pack. Quaternius packs can be CC0 or QAL; QAL allows use in videos and other projects but prohibits redistributing the asset files as standalone assets. Do not assume every pack has the same license.
- **Kenney**: props, furniture, electronics, modular buildings, and set dressing. Prefer individual packs marked CC0; record the pack name and license in the asset manifest.
- **Poly Haven**: photoreal PBR materials, HDRIs, and scanned props. Its assets are CC0. Download locally and use them as textures/environment maps; do not depend on its API at render time.

## Suggested folder layout

    public/
      models/characters/
      models/props/
      models/environments/
      textures/polyhaven/
      hdri/
      asset-manifest.json

## Import rules

1. Prefer GLB/glTF for Three.js runtime loading. Convert FBX/Blend only when necessary, keeping a copy of the original pack outside the public web root.
2. Use 2K PBR textures for hero objects and 1K for background props; use KTX2/WebP where the pipeline supports it.
3. Keep model scale, origin, forward axis, and animation names documented per model.
4. Use Remotion frame time (useCurrentFrame) for all visible animation. Avoid wall-clock timers and frame-rate-dependent useFrame motion so renders remain deterministic.
5. Keep the asset license text and source URL beside the manifest entry. Do not commit packs whose license is unclear.

## Official sources

- Quaternius assets: https://quaternius.com/ — license: https://quaternius.com/license.html — FAQ: https://quaternius.com/faq.html
- Kenney assets: https://kenney.nl/assets — verify the individual pack license before use.
- Poly Haven assets: https://polyhaven.com/ — license: https://polyhaven.com/license

## Current scene status

src/SecurityScene.tsx is a deterministic procedural 3D blocking pass: room shell, TV, wall-mounted CCTV camera, cable, lighting, and a moving human placeholder. It proves the 3D render path and camera choreography. The human is deliberately marked as a placeholder and should be replaced with a licensed Quaternius rigged GLB. Kenney props and Poly Haven PBR/HDRI files are not yet bundled in this repository; add the actual downloaded files and manifest entries before describing them as integrated assets.
