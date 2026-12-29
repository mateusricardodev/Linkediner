import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/main.ts'],
  format: ['esm'],
  target: 'node24',
  platform: 'node',
  sourcemap: true,
  clean: true,
  // Pacotes do monorepo são TypeScript puro: entram no bundle.
  noExternal: [/^@linkediner\//],
  // Dependências CommonJS que entram no bundle (o mammoth, via @linkediner/core) chamam require().
  // No ESM ele não existe: sem isto, o processo cai ao iniciar com "Dynamic require of 'url'".
  banner: {
    js: "import { createRequire as __linkedinerCreateRequire } from 'node:module'; const require = __linkedinerCreateRequire(import.meta.url);",
  },
});
