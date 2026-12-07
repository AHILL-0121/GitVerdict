import { OG_SIZE, ogImage } from '@/lib/server/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'GitVerdict: your commits, judged';

export default function Image() {
  return ogImage('ROASTED', 'Your commits, judged');
}
