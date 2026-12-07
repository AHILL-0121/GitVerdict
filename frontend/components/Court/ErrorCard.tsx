import Blaze from '@/components/Blaze/Blaze';
import type { BlazeState } from '@/types';

export type Failure = 'not-found' | 'recess' | 'empty' | 'mistrial';

export const failureFor = (status: number): Failure =>
  status === 404 ? 'not-found' : status === 429 ? 'recess' : status === 409 ? 'empty' : 'mistrial';

const CARDS: Record<Failure, { state: BlazeState; title: string; text: string }> = {
  'not-found': { state: 'confused', title: 'Case dismissed', text: 'Not found, or it is private.' },
  recess: { state: 'sleepy', title: 'Court in recess', text: 'Rate limit reached. Try again shortly.' },
  empty: { state: 'shocked', title: 'No evidence', text: 'There are no commits to judge.' },
  mistrial: { state: 'sleepy', title: 'Mistrial', text: 'The judge could not reach a verdict.' },
};

export default function ErrorCard({ kind, children }: { kind: Failure; children: React.ReactNode }) {
  const card = CARDS[kind];
  return (
    <div className="err solo" role="alert">
      <Blaze state={card.state} />
      <h3>{card.title}</h3>
      <p>{card.text}</p>
      <div className="actions">{children}</div>
    </div>
  );
}
