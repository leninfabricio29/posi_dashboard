// Evita compilar con una versión de Next distinta de la fijada en package.json
// (pasa cuando se hace `git pull` sin volver a instalar dependencias).
import { existsSync, readFileSync } from "node:fs";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const expected = read("../package.json").dependencies.next;
const installedPath = "../node_modules/next/package.json";
const installed = existsSync(new URL(installedPath, import.meta.url))
  ? read(installedPath).version
  : "ninguna";

if (installed !== expected) {
  console.error(
    `\n[seguridad] Next instalado: ${installed}. Esperado: ${expected}.\n` +
      "Ejecuta `npm ci` antes de compilar.\n",
  );
  process.exit(1);
}
