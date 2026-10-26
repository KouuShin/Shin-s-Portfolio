# Sink — typography and motion

The approved foundation is an English, warm-paper portfolio with generous whitespace and original project media. This refinement gives the name a soft, expressive typographic voice without adding illustration clutter.

- Fredoka gives the wordmark, hero name, and section headings the rounded, playful character of the approved blue direction. DM Sans carries navigation, subheads, project information, captions, and reading text. Both are loaded from Google Fonts with swap rendering and system fallbacks.
- The name is the focal interaction: subtle letter movement on hover. Cobalt echoes the existing editorial portrait; the red period and sparse annotations keep its risograph accent. One selected editorial portrait appears on Home and About.
- Projects use the React-only Bencho CardSwap adaptation (https://bencho.dev/licence): four visible depth slots, a 600 ms slot transition, bounded drag and manual cycling. Filters, the index and arrow controls share one selection. Auto is off; reduced motion removes transitions. A separate action opens the existing project details. The canvas scales to its container, preserves screenshot composition and permits vertical touch scrolling.
- Native project dialogs retain focus containment, Escape and focus restoration. Entry is 320 ms, exit 150 ms. Reduced motion removes spatial effects.
- Existing image and video files are untouched. The older locally hosted Fraunces asset remains in the repository but is no longer loaded by the active site.
- Product films use existing source videos. In the work gallery they preview silently only while visible and when reduced motion is off; opening the project offers full native playback controls.
