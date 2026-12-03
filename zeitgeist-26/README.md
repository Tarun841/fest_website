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

The website runs independently of Blender. The Blender file previews the ribbon's hero geometry. The Three.js scene in `src/scene/festivalScene.js` bends the ribbon around each chapter and changes its tint and shape with the event filters. The ribbon loops independently of pointer input. Drag the extruded hero shield sideways or focus it and use the arrow keys. A translucent shield stays centered behind the chapters with a gentle rotation.

The static hero appears during loading and serves as the automatic fallback for reduced motion and unavailable WebGL.

## Festival details

Edit event descriptions and rules in `src/data/events.js`. Update the registration destination and contact information in `src/data/site.js`, and the schedule and gallery in `src/sections/UpdatesSection.jsx`.
