# Zeitgeist’26

A scrollable website for the national-level technical carnival organized by the Department of CSE, UCEK, JNTUK.

## Run locally

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Edit the scene

`artwork/zeitgeist-ribbon.blend` is the editable Blender 4.5 scene. It contains three translucent ribbon surfaces, a 21-second shape-key loop, camera, and lighting. To regenerate it with Blender on the command path, run:

```sh
blender --background --factory-startup --python artwork/build_ribbon.py -- artwork/zeitgeist-ribbon.blend
```

The website runs independently of Blender. The Blender file previews the ribbon's hero geometry. The Three.js scene in `src/scene/festivalScene.js` bends the ribbon around each chapter and changes its tint and shape when visitors choose Code, Build, or Compete. The ribbon loops independently of pointer input. Drag the extruded hero shield sideways to rotate it, or focus it and use the arrow keys. The chapter sculptures morph across profiles defined in `src/scene/chapterSculpture.js`.

The static hero appears during loading and serves as the fallback for reduced motion and unavailable WebGL. Visitors can also switch to it using the Static view control.

## Festival details

Update `src/sections/Festival.jsx` with the approved event schedule and workshop information when available. Update `REGISTER_HREF` in `src/data/navigation.js` once registration has a confirmed URL.
