import { OG_SIZE, ogImage } from '@/lib/server/og';
import { getSession } from '@/lib/server/sessions';
import { grade } from '@/lib/verdict';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'GitVerdict shared verdict';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const session = await getSession((await params).slug);
  if (!session) return ogImage('ROASTED', 'Your commits, judged');
  return ogImage(
    session.offenses ? 'ROASTED' : 'ACQUITTED',
    `${session.repo}  |  Grade ${grade(session.averageScore)}  |  Shame ${session.averageScore}/10`
  );
}
