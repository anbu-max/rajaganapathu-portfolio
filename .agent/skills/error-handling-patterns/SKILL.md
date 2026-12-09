---
name: error-handling-patterns
description: Master error handling patterns across TypeScript, React/Next.js, and media loading including graceful degradation, Result types, and resource cleanup. Use when implementing error handling or debugging production issues.
---

# Error Handling Patterns

1. **Graceful Degradation:** Always provide static fallbacks for WebGL/Three.js, `createImageBitmap`, and `navigator.vibrate`.
2. **Resource Cleanup:** Dispose Three.js geometries/materials/renderers, cancel `requestAnimationFrame`, and call `bitmap.close()` on evicted frames.
3. **Result Types:** Prefer explicit `{ ok: true; value } | { ok: false; error }` for parsing and external fetches.
