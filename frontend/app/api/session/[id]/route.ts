import { NextResponse } from 'next/server';
import { fail } from '@/lib/server/http';
import { getSession } from '@/lib/server/sessions';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession((await params).id);
  return session ? NextResponse.json(session) : fail(404, 'NOT_FOUND', 'No such session.');
}
