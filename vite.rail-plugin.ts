import { readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';

// Exposes the file names in public/rail/ as `virtual:rail-files` so the hero
// can use a cut-out PNG when one exists and fall back to the product photo.
// Files stay in /public (served as /rail/<name>), so nothing is bundled twice.
const VIRTUAL_ID = 'virtual:rail-files';
const RESOLVED_ID = '\0' + VIRTUAL_ID;

export function railFilesPlugin(): Plugin {
  let railDir = '';
  const list = () => existsSync(railDir)
    ? readdirSync(railDir).filter(f => /\.(png|webp)$/i.test(f)).sort()
    : [];
  return {
    name: 'rex-rail-files',
    configResolved(config) {
      railDir = resolve(config.publicDir || resolve(config.root, 'public'), 'rail');
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined;
    },
    load(id) {
      if (id === RESOLVED_ID) return `export default ${JSON.stringify(list())};`;
    },
    configureServer(server) {
      server.watcher.add(railDir);
      const refresh = (file: string) => {
        if (!file.startsWith(railDir)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', refresh);
      server.watcher.on('unlink', refresh);
    },
  };
}
