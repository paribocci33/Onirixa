// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

// Self-host the original open-source fonts. Network requests happen only at
// build time, never in the browser of an Onirixa reader. Pin the source revision
// and verify SHA-256 before placing files in the static asset directory.
const fontRevision = "ba5b6e57f9ba58c967fbe54dafb5eaa12fcc77c9";
const fontSource = "https://raw.githubusercontent.com/google/fonts/" + fontRevision + "/ofl/";
const fontFiles = [
  ["libre-baskerville.ttf", "librebaskerville/LibreBaskerville%5Bwght%5D.ttf", "05a95421961341c5b2556285e8415df9db27dab4f4abe22b446b3c6a8b916c5d"],
  ["ibm-plex-sans.ttf", "ibmplexsans/IBMPlexSans%5Bwdth%2Cwght%5D.ttf", "3b031aa4216174205bd8471f88a49b91f093169e9e87bd5262242bc5967fe2e3"],
  ["ibm-plex-mono-400.ttf", "ibmplexmono/IBMPlexMono-Regular.ttf", "6a3412f058c7d8dfd9170c41e85ade48e5156ecb89356110ca57a0a27734af46"],
  ["ibm-plex-mono-500.ttf", "ibmplexmono/IBMPlexMono-Medium.ttf", "a9b4c49bb299e05b5f6c481e7fb5e78943d2793249a0c8874ab574a2d1ea6755"],
  ["libre-baskerville-OFL.txt", "librebaskerville/OFL.txt", "3624eddd4c8f8a908130a417ae7cd089c9da69899c4e0ca1a5217d0a6fae16fd"],
  ["ibm-plex-sans-OFL.txt", "ibmplexsans/OFL.txt", "7e6b2818edbd8f6a01ae80641cc8f16a51080d08fb4e532be3a0b6f74adb07da"],
  ["ibm-plex-mono-OFL.txt", "ibmplexmono/OFL.txt", "7e6b2818edbd8f6a01ae80641cc8f16a51080d08fb4e532be3a0b6f74adb07da"],
] as const;

async function prepareLocalFonts() {
  const dir = resolve(process.cwd(), "public", "fonts");
  await mkdir(dir, { recursive: true });
  const digest = (data: Buffer) => createHash("sha256").update(data).digest("hex");
  await Promise.all(fontFiles.map(async ([name, source, expected]) => {
    const target = resolve(dir, name);
    const existing = await readFile(target).catch(() => null);
    if (existing && digest(existing) === expected) return;
    for (let attempt = 0; ; attempt++) {
      try {
        const response = await fetch(fontSource + source, { signal: AbortSignal.timeout(20000) });
        if (!response.ok) throw new Error("Font download failed: " + name + " (" + response.status + ")");
        const data = Buffer.from(await response.arrayBuffer());
        if (digest(data) !== expected) throw new Error("Font integrity check failed: " + name);
        await writeFile(target, data);
        return;
      } catch (error) {
        if (attempt === 1) throw error;
      }
    }
  }));
}

await prepareLocalFonts().catch((error) => {
  if (process.env.VERCEL) throw error;
  console.warn("[Onirixa fonts] Unable to prepare local fonts:", error);
});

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
