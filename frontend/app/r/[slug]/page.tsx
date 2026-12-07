import type { Metadata } from 'next';
import { getSession } from '@/lib/server/sessions';
import { grade } from '@/lib/verdict';
import SharedView from './SharedView';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const session = await getSession((await params).slug);
  if (!session) return { title: 'Shared roast | GitVerdict' };

  const title = `${session.repo}: grade ${grade(session.averageScore)} | GitVerdict`;
  const description = `${session.offenses} offenses in ${session.totalCommits} commits. Shame score ${session.averageScore}/10.`;
  return { title, description, openGraph: { title, description }, twitter: { card: 'summary_large_image', title, description } };
}

export default async function SharePage({ params }: Props) {
  const { slug } = await params;
  return <SharedView slug={slug} initial={await getSession(slug)} />;
}
