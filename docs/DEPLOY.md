# Despliegue y seguridad — Triada POS (panel)

## Actualizar el servidor

Desde la carpeta del proyecto:

```bash
git pull --ff-only
npm ci
npm run build
pm2 restart posi-dashboard
```

- **`npm ci` es obligatorio después de cada `git pull`.** El `pull` solo trae el código; las versiones
  corregidas de las dependencias se instalan con `npm ci`, que respeta exactamente `package-lock.json`.
  No uses `npm install` en el servidor: puede modificar el lockfile.
- `npm run build` se detiene si el Next instalado no coincide con el de `package.json`
  (`scripts/check-next-version.mjs`). Si aparece ese aviso, falta ejecutar `npm ci`.
- Hazlo con el local cerrado: mientras corren `npm ci` y el build, el panel puede fallar unos minutos.
- Si un paso falla, no reinicies PM2.
- `.env.production` debe existir **antes** de compilar: `NEXT_PUBLIC_API_BASE` queda fijada en el build.

Primera vez en un servidor: crea `.env.production` a partir de `.env.example`, ejecuta `npm ci` y
`npm run build`, y arranca con `pm2 start ecosystem.config.js && pm2 save`.

## Versiones mínimas

| Paquete | Mínima | Motivo |
|---|---|---|
| `next` | `15.5.29` | Correcciones de seguridad de la línea 15.5, incluida la ejecución remota de código en React Server Components (CVE-2025-55182 / CVE-2025-66478) |
| `sharp` | `0.35.6` | Corrige CVE-2026-96889 (procesamiento de SVG) |

No vuelvas a una versión anterior ni despliegues commits previos a esta actualización.
`next` va fijado sin `^`, y `sharp` y `postcss` se fuerzan con `overrides` en `package.json`.

## Mantenimiento

- Revisa las dependencias una vez al mes y cuando Next publique un aviso: `npm run audit:prod`.
- Avisos oficiales: <https://nextjs.org/blog>.
- Para subir de versión: cambia `next` y `eslint-config-next` a la misma versión, ejecuta `npm install`,
  compila, prueba y sube `package.json` junto con `package-lock.json`.
- Nunca subas archivos `.env` al repositorio.
