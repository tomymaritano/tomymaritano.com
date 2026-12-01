import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';

export const alt = `${profile.name} · ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const font = (file: string) => readFile(path.join(process.cwd(), 'node_modules/@fontsource', file));

/** The card links unfurl into: name, role and a row of project keycaps in their brand colors. */
export default async function OpenGraphImage() {
  const [black, medium] = await Promise.all([
    font('inter-tight/files/inter-tight-latin-900-normal.woff'),
    font('inter/files/inter-latin-500-normal.woff'),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#08090C', color: '#F2F0EA', fontFamily: 'Inter' }}>
        <div style={{ display: 'flex', fontSize: 28, color: '#9A9DA6' }}>
          <span style={{ color: '#D7F25A', marginRight: 12 }}>›_</span>tomymaritano.com
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Inter Tight', fontSize: 104, lineHeight: 0.9, letterSpacing: -4, textTransform: 'uppercase' }}>
          <span>{profile.name}</span>
          <span style={{ color: '#D7F25A' }}>{profile.role}</span>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          {projects.map((p) => (
            <div key={p.slug} style={{ width: 84, height: 84, borderRadius: 18, background: p.brand.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter Tight', fontSize: 40, color: '#0A0B0D', boxShadow: 'inset 0 -8px 0 rgba(0,0,0,0.25)' }}>
              {p.key}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Inter Tight', data: black, weight: 900 }, { name: 'Inter', data: medium, weight: 500 }] },
  );
}
