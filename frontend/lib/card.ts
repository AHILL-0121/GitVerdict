import { createElement } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import Blaze from '@/components/Blaze/Blaze';
import type { RoastSession } from '@/types';
import { grade, sentence, verdictFace } from './verdict';

/** Renders the mascot off screen and returns it as an image the canvas can draw. */
async function mascot(session: RoastSession): Promise<HTMLImageElement> {
  const host = document.createElement('div');
  const root = createRoot(host);
  flushSync(() => root.render(createElement(Blaze, { state: verdictFace(session), bench: true })));
  const svg = host.querySelector('svg')!;
  svg.setAttribute('width', '640');
  svg.setAttribute('height', '720');
  const markup = new XMLSerializer().serializeToString(svg);
  root.unmount();

  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
  await image.decode();
  return image;
}

/** Draws the shareable 1200x630 verdict card and downloads it as a PNG. */
export async function downloadCard(session: RoastSession) {
  // A link to this case only works for others when it is stored on the server.
  const site = (process.env.NEXT_PUBLIC_SITE_URL || window.location.origin).replace(/\/+$/, '');
  const url = session.shared ? `${site}/r/${session.id}` : site;

  const { default: QRCode } = await import('qrcode');
  const qr = document.createElement('canvas');
  const [blaze] = await Promise.all([
    mascot(session),
    QRCode.toCanvas(qr, url, { width: 132, margin: 2, color: { dark: '#141b2d', light: '#f4f1ea' } }),
    document.fonts.ready,
  ]);

  const canvas = Object.assign(document.createElement('canvas'), { width: 1200, height: 630 });
  const ctx = canvas.getContext('2d')!;
  const text = (value: string, x: number, y: number, font: string, color: string, maxWidth: number) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y, maxWidth);
  };

  ctx.fillStyle = '#141b2d';
  ctx.fillRect(0, 0, 1200, 630);
  ctx.strokeStyle = '#ff5a4e';
  ctx.lineWidth = 8;
  ctx.strokeRect(24, 24, 1152, 582);

  ctx.drawImage(blaze, 48, 70, 380, 427.5);

  ctx.textAlign = 'center';
  const centre = 790; // middle of the column to the right of Blaze
  text('GIT VERDICT', centre, 96, '900 60px Fraunces, serif', '#f4f1ea', 700);
  text(session.repo, centre, 144, "700 32px 'JetBrains Mono', monospace", '#b4b9c9', 700);

  ctx.save();
  ctx.translate(centre, 234);
  ctx.rotate(-0.07);
  const stamp = session.offenses ? 'ROASTED' : 'ACQUITTED';
  ctx.font = '900 96px Fraunces, serif';
  const width = Math.min(ctx.measureText(stamp).width, 600);
  ctx.strokeRect(-width / 2 - 28, -62, width + 56, 124);
  ctx.textBaseline = 'middle';
  text(stamp, 0, 4, ctx.font, '#ff5a4e', 600);
  ctx.restore();

  text(`Grade ${grade(session.averageScore)}  ·  Shame ${session.averageScore.toFixed(1)} / 10`, centre, 358, '900 44px Fraunces, serif', '#f4f1ea', 700);
  text(`${session.offenses} offenses in ${session.totalCommits} commits`, centre, 398, '600 26px Manrope, sans-serif', '#b4b9c9', 700);
  text(sentence(session.averageScore), centre, 434, '600 24px Manrope, sans-serif', '#f4f1ea', 700);

  ctx.drawImage(qr, 1020, 460);
  ctx.textAlign = 'right';
  text('Scan or visit to face the judge', 998, 546, '600 22px Manrope, sans-serif', '#b4b9c9', 900);
  text(url.replace(/^https?:\/\//, ''), 998, 578, "700 22px 'JetBrains Mono', monospace", '#ff5a4e', 940);

  const link = document.createElement('a');
  link.download = `gitverdict-${session.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
