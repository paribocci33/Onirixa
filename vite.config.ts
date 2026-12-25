// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // On Vercel, build with nitro's vercel preset (zero-config .vercel/output);
  // locally and on Lovable the default cloudflare-module preset is used.
  ...(process.env.VERCEL ? { nitro: { preset: "vercel" } } : {}),
  tanstackStart: {
    // Keep route components in the main client bundle on Vercel.
    // This avoids a failed lazy route import replacing already rendered pages.
    ...(process.env.VERCEL ? { router: { codeSplittingOptions: { defaultBehavior: [] } } } : {}),
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
