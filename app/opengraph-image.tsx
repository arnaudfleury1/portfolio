import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site';

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0a0a0b',
          color: '#f2f0e9',
          padding: '64px',
          fontFamily: 'Arial, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', width: 480, height: 480, borderRadius: 480, right: -80, top: -160, background: '#8b7cff', opacity: 0.35 }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 20, letterSpacing: 4 }}>
          <span>AF / PORTFOLIO</span>
          <span style={{ color: '#c8ff5a' }}>DESIGN · CODE · MOTION</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: -8, lineHeight: 0.9 }}>ARNAUD</div>
          <div style={{ fontSize: 142, fontStyle: 'italic', color: '#c8ff5a', lineHeight: 1 }}>Fleury.</div>
        </div>
        <div style={{ display: 'flex', fontSize: 24, color: '#a7a79f' }}>{siteConfig.role}</div>
      </div>
    ),
    size,
  );
}
