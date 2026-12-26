# Little Wonders — 3D figure production workflow

## Art direction

Six original miniature collectibles based on Christina's Wonderland heroine. Reference the existing [character sheet](../assets/wonderland-christina-model-sheet.png) as the character guide. The look combines a rounded sculptural collectible figure, storybook gouache colors, matte hand-painted resin, a subtle chalky surface, soft warm shadows, and a small themed diorama base. This references the *collectible-toy concept* common to capsule-collecting games while keeping the characters, machine and presentation original.

**Keep consistent:** warm skin, shoulder-length or longer dark espresso waves, chestnut eyes, small coral flower hair pin, cream Peter Pan collar, softly curved silhouette, Mary Jane shoes and miniature disc base. Let the variation come from colors, expressive pose, one chapter prop, and a couple of details on the base. Avoid copying the appearance of a Disney or Nintendo character or game asset. Do not include a plastic capsule shell in the figure-generation image: the shell is a separately animated web model.

## 1. Midjourney character designs

Use the character sheet as a character/visual reference in Midjourney. Start with the core design below. Select one successful result as the sculptural reference for the remaining five. Generate each figure separately rather than a large multi-character image. Export each selected result at the best available resolution; a front three-quarter view on a plain background, complete silhouette, no clipping. For Tripo multiview input, prepare consistent front, side and back views of the *same* selected figure, if the tool and model support that mode.

**Core prompt (use with the existing character sheet):**

> A single original collectible mini figurine of Christina, a storybook Wonderland explorer with warm skin, glossy chestnut eyes, softly waved espresso-brown hair, a small five-petal coral flower hair pin, cream Peter Pan collar, cream petal-shaped dress with a sage green waist ribbon, ivory socks and chocolate Mary Jane shoes. Full-body three-dimensional hand-painted matte resin designer toy, round expressive sculptural proportions, tactile gouache-like painted color, satin-matte rough surface, softly simplified form and miniature round diorama base, sculpted hair waves and clothing folds, carefully separated limbs, readable silhouette. Warm diffused studio lighting, gentle contact shadow, front three-quarter view at eye height, plain warm off-white backdrop, centered whole figure, no text, no capsule shell, no logo, no other figures. Original character, not an existing movie or game character. Portrait-square product photography composition.

Add one variation to the core prompt, replacing only the clothing color and prop per figure:

| File name | Chapter | Pose / accent / prop | Draw probability |
|---|---|---|---:|
| `white-rabbit.glb` | The White Rabbit | Cream dress, sage ribbon, a small ivory rabbit beside her on the base; gently curious pose. | 23% |
| `rabbit-hole.glb` | Down the Rabbit Hole | Powder-blue dress and dusty blue ribbon; hold one old brass pocket watch. | 22% |
| `mushroom.glb` | The Mushroom Grove | Cream/sage palette, little red ochre mushroom diorama, hand thoughtfully lifted. | 20% |
| `tea-party.glb` | A Mad Tea Party | Rose clay dress, mauve ribbon, hold a tiny porcelain teacup with saucer. | 17% |
| `rose-garden.glb` | The Queen's Garden | Cream dress with deep rose ribbon; hold a bouquet of three sculpted garden roses. | 13% |
| `secret-garden.glb` | The Secret Garden | Golden cream dress, lilac ribbon, small enchanted book with gold flower medallion. | 5% |

Use matching lighting and scale across the selected views. Avoid overly busy backgrounds, readable text, fabric transparency, thin loose strands, or props crossing the face; these make 3D reconstruction harder. Keep the full toy base visible.

## 2. Tripo AI: actual 3D assets

1. Upload the selected image (or consistent multi-view set, where supported). Generate a textured model of the figure **without** the capsule. Review the geometry from every side, including the hair, face, base, and the hand/prop intersection.
2. Iterate until the face, colors and silhouette remain consistent. Ensure the figure is a cohesive closed model, with correctly oriented normals and a stable round base.
3. Export as **GLB/glTF**, preferably with embedded textures. For web, target roughly 15–50k triangles per figure and 1–2K textures; aim for a 1–5 MB GLB where quality allows. The site automatically centers and scales the model in the 3D viewport. Keep the model upright (glTF Y-up) and front-facing (+Z). No animations, rig or physics are required for the collectible figure.
4. Replace `assets/models/<file name>.glb` with the Tripo export and `assets/figures/<file name without .glb>.webp` with a transparent product preview render. Keep the filenames, or update `figures` in `app.js` to match new IDs. If the new exporter uses compressed geometry, integrate its decoder before publishing; the provided uncompressed GLB viewer doesn't need a separate decoder.
5. Test with the actual cabinet: open a capsule, rotate and zoom the figure, then open it from Collection on desktop/mobile. Compare the face, hair flower and scale across all six. Review attribution and usage terms before publishing AI-generated model assets.

## 3. Current working prototype

The current six GLBs are original procedural Blender-modelled clay-toy prototypes, not Midjourney or Tripo outputs. The source script is at `source/build_figures.py`. The capsule machine is an original Blender-built, actual GLB model of the approved Version 2 Midjourney concept. Three.js animates its separate crank, hatch and capsule nodes, and handles the capsule opening. The GLB viewer uses Three.js and is entirely local, so the website has no third-party model-loading network dependency. The collection uses localStorage with transparent fixed odds and no purchase or currency. Duplicate pulls are counted.

The public site route is `creative-playground/gacha/`. The existing Wonderland menu and editorial project both link to it. The prototype's models can be replaced together or one at a time without changing the rest of the interaction.

For browsers that cannot initialize WebGL, the machine and capsule are rendered from actual 3D geometry in Blender using `source/render_fallbacks.py`. The figure inspector instead uses eight pre-rendered angles of each exact GLB (45-degree intervals), with drag and keyboard rotation. Run `source/render_turntables.py` and re-export WebP images after changing any model to keep the rendered fallback synchronized. This alternative is not a realtime 3D viewer.

## Approved Japanese machine (Version 2)

[Selected Midjourney design](https://www.midjourney.com/jobs/57823435-3311-4a7b-b9eb-12ea11119c71?index=1). Original selected concept is retained at `assets/machine/approved-v2.webp`; the display artwork is rectified to a texture in `display-card.jpg`. `source/build_machine_v2.py` builds actual geometry and exports `machine-v2.glb` plus its transparent render. The machine has independently named `CrankAssembly`, `HatchAssembly`, and `ReservoirCapsule_XX` nodes. This model is Blender-built, not generated in Tripo; the selected Midjourney image is its visual reference.

## Meshy figure rollout

The Sleepy Dormouse is from the selected Meshy-generated model (the tailless sleeping mouse in a teacup). The original export remains in the owner's saved files; the GLB published here uses a simplified 60,000-triangle mesh and scaled embedded textures, preserving the sculpt and its painted surface. Its thumbnail and eight non-WebGL turntable views depict that exact model. It joins the existing six as a seventh collectible; the original collection keys are unchanged. Current per-figure draw weights are defined in `app.js` and displayed in the live odds table. Other Meshy models should follow the same import and preview pipeline; do not regenerate or substitute the approved designs.

## Complete Meshy collectible series

The second collection contains ten selected textured Meshy creations (including the previously published Sleepy Dormouse). Only the finished textured variants were imported; their untextured intermediate models were not used. The Meshy models retain their original design and paint treatment, with the mesh reduced to approximately 60,000 triangles and compact embedded textures. Each model has its own square product thumbnail and eight pre-rendered views for non-WebGL browsers. The new figures share the existing capsule colors and matching fallback animations.

Finished Meshy figures: Blossom Bonnet Doll, Pocket Watch Bunny, Pastel Purrfection, Tiny Teacup Hatter, Sleepy Teacup Mouse (The Sleepy Dormouse), Teatime Bunny, Mushroom Meadow Caterpillar, Heartwood Princess, Petal Pals, Bunny Timekeeper.

The initial 16-figure release included ten Meshy designs and six original prototypes. The five superseded prototypes (The White Rabbit, Down the Rabbit Hole, The Mushroom Grove, A Mad Tea Party and The Queen’s Garden) were retired and their web model, thumbnail and turntable assets removed. The ten Meshy designs and the original Secret Garden mystery figure remain in the active 11-figure pool. Current per-figure odds: Common 11%, Uncommon 9%, Rare 6%, Secret 3% (100% total). The same localStorage key preserves counts for remaining figures; retired figures no longer count toward collection progress. Shared capsule-shell renders remain in use for the Meshy figures. The earlier prototype workflow above is retained for historical reference.
