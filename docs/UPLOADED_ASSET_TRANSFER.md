# Uploaded Asset Transfer Inventory

## Status

**Binary transfer status: PENDING.** The six files listed below are present in the current ChatGPT working session under `/mnt/data`, but have not been copied into this GitHub branch. Do not mark them as repository assets until the actual binary files are committed and verified.

The repository already has a separate set of source assets that originated in the repository itself:
- `public/source-assets/cctv.blend`
- `public/source-assets/Siren.blend`
- `public/source-assets/siren (TOA).blend`
- `public/source-assets/Minking_PTZ_MG-TC25_Camera.SLDPRT`

These are **not** the six user-uploaded files listed below.

## User-uploaded files to transfer

| Uploaded file | Size | Intended destination | Purpose |
|---|---:|---|---|
| `Television_01_4k.blend.zip` | 14,965,508 bytes | `public/source-assets/environment/Television_01_4k.blend.zip` | TV model/source asset |
| `Ultimate Modular Men- Feb 2022-20261209T154241Z-1-001.zip` | 54,497,775 bytes | `public/source-assets/characters/Ultimate-Modular-Men.zip` | Character model and rig/animation source |
| `kenney_furniture-kit.zip` | 5,130,729 bytes | `public/source-assets/environment/kenney-furniture-kit.zip` | Furniture and environment props |
| `lebombo_4k.exr` | 15,377,784 bytes | `public/source-assets/lighting/lebombo_4k.exr` | HDRI lighting |
| `plastered_wall_04_4k.blend.zip` | 38,229,915 bytes | `public/source-assets/materials/plastered_wall_04_4k.blend.zip` | Wall material source |
| `wood_floor_4k.blend.zip` | 71,997,639 bytes | `public/source-assets/materials/wood_floor_4k.blend.zip` | Floor material source |

Total: **200,199,350 bytes** (approximately 191 MiB).

## Required transfer procedure

1. Transfer the original bytes without recompressing, renaming internally, or editing the source packages.
2. Verify each transferred file's byte size and SHA-256 checksum against the source.
3. Commit the six source files to the destination paths above. Keep the original source packages intact.
4. Inspect each archive and record its internal contents and license/attribution information in `docs/ASSET_REGISTER.md`.
5. Extract only the required working assets into `public/models/`, `public/textures/`, or other appropriate runtime directories. Keep source archives under `public/source-assets/`.
6. Validate models/materials in Blender and then in the Remotion scene. An archive being present is not equivalent to an integrated or visually validated asset.

## Important

The current GitHub file-writing integration available in this session supports text and Git object operations, but does not provide a reliable binary upload path for transferring these six local files (about 191 MiB total) from the session filesystem into the repository. The earlier attempt to use a local Git clone also failed because the runtime could not resolve GitHub. Therefore this document records the exact inventory and intended destinations; it does **not** claim the binary transfer has happened.

Do not delete the source files from the user's upload/workspace. Do not change the status to transferred until the files are visible in the branch and their checksums have been verified.
