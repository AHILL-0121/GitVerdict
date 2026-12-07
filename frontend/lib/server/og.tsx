import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };

export function ogImage(stamp: string, line: string) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#141b2d', color: '#f4f1ea' }}>
        <div style={{ fontSize: 84, letterSpacing: 6 }}>GIT VERDICT</div>
        <div style={{ display: 'flex', border: '10px solid #ff5a4e', color: '#ff5a4e', fontSize: 120, padding: '0 40px', margin: '36px 0', transform: 'rotate(-6deg)' }}>{stamp}</div>
        <div style={{ fontSize: 38 }}>{line}</div>
      </div>
    ),
    OG_SIZE
  );
}
