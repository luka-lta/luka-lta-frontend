import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { NextConfig } from 'next';

/** Version aus package.json, wird im Footer angezeigt */
const { version } = JSON.parse(
  readFileSync(path.resolve(import.meta.dirname, 'package.json'), 'utf-8'),
) as { version: string };

/** Projektbilder liefert die API selbst aus (`<API>/projects/<id>/assets/<assetId>`) */
function apiImagePatterns(): URL[] {
  const apiUrl = process.env.VITE_API_URL;
  if (!apiUrl) return [];
  return [new URL(`${apiUrl.replace(/\/$/, '')}/projects/**`)];
}

const nextConfig: NextConfig = {
  // Für das Docker-Image: eigenständiger Server unter .next/standalone
  output: 'standalone',
  images: {
    remotePatterns: apiImagePatterns(),
    // Lokal läuft die API auf localhost; ohne Freigabe verweigert die Bildoptimierung private IPs
    dangerouslyAllowLocalIP: process.env.NODE_ENV === 'development',
  },
  experimental: {
    // Root-Layout liegt unter [lang] — für nicht zugeordnete URLs braucht es eine eigene 404-Seite
    globalNotFound: true,
  },
  // Die bestehenden VITE_*-Namen bleiben, damit Vercel- und lokale Env-Dateien unverändert weiterlaufen.
  // Alles hier landet im Client-Bundle — keine Geheimnisse eintragen.
  env: {
    APP_VERSION: version,
    VITE_API_URL: process.env.VITE_API_URL ?? '',
    VITE_API_KEY: process.env.VITE_API_KEY ?? '',
    VITE_SCRIPT_URL: process.env.VITE_SCRIPT_URL ?? '',
    VITE_SITE_ID: process.env.VITE_SITE_ID ?? '',
    // Nur in der Entwicklung wirksam: Dummy-Daten aus src/lib/dummy statt API-Aufrufen
    VITE_USE_DUMMY_DATA: process.env.VITE_USE_DUMMY_DATA ?? '',
  },
};

export default nextConfig;
