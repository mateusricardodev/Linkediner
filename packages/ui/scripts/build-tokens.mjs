// Gera src/generated/tokens.css a partir de tokens/*.json (fonte da verdade).
// Tema claro em :root. O escuro segue o sistema (prefers-color-scheme), a menos que a pessoa tenha
// escolhido o claro (data-theme="light"), e também vale quando ela escolhe o escuro (data-theme="dark").
// [data-stage="dark"] leva os tokens do escuro a um trecho da página (os palcos escuros da landing).
import StyleDictionary from 'style-dictionary';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';

const tmp = '.tokens-tmp/';
const build = async (theme, selector, filter) => {
  const sd = new StyleDictionary({
    source: ['tokens/base.json', `tokens/${theme}.json`],
    log: { verbosity: 'silent', warnings: 'disabled' },
    platforms: {
      css: {
        transformGroup: 'css',
        buildPath: tmp,
        files: [
          {
            destination: `${theme}.css`,
            format: 'css/variables',
            filter,
            options: { selector, outputReferences: false },
          },
        ],
      },
    },
  });
  await sd.buildAllPlatforms();
  return (await readFile(tmp + `${theme}.css`, 'utf8')).replace(/\/\*\*[\s\S]*?\*\/\n/, '');
};

// No escuro, só muda o que o dark.json define: as cores semânticas e as sombras do tema.
const fromDarkFile = (t) => t.filePath.replaceAll('\\', '/').endsWith('tokens/dark.json');
const light = await build('light', ':root', undefined);
const darkBody = (await build('dark', ':root', fromDarkFile))
  .replace(/^\s*:root\s*{\n/, '')
  .replace(/}\s*$/, '');

const indent = (text) =>
  text
    .split('\n')
    .map((line) => (line ? `  ${line}` : line))
    .join('\n');

const out = `/* Gerado por scripts/build-tokens.mjs. Não edite à mão: altere packages/ui/tokens/*.json. */
${light}
/* Escuro do sistema, a menos que a pessoa tenha escolhido o claro. */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
${indent(darkBody).trimEnd()}
  }
}

/* Escuro escolhido pela pessoa, e os palcos escuros da página pública, escuros em qualquer tema. */
:root[data-theme='dark'],
[data-stage='dark'] {
${darkBody.trimEnd()}
}
`;
await mkdir('src/generated', { recursive: true });
await writeFile('src/generated/tokens.css', out);
await rm(tmp, { recursive: true, force: true });
console.log('tokens.css gerado');
