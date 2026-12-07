import { parseTarget } from '@/lib/repo';
import { grade, summarize } from '@/lib/verdict';
import { fetchCommits } from '@/lib/server/github';
import { allow } from '@/lib/server/ratelimit';

function badge(value: string, color: string, maxAge: number) {
  const left = 82;
  const right = value.length * 7 + 16;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${left + right}" height="20" role="img" aria-label="git verdict: ${value}">
<rect width="${left}" height="20" fill="#141b2d"/><rect x="${left}" width="${right}" height="20" fill="${color}"/>
<g font-family="Verdana,sans-serif" font-size="11" text-anchor="middle"><text x="${left / 2}" y="14" fill="#f4f1ea">git verdict</text><text x="${left + right / 2}" y="14" fill="#141b2d">${value}</text></g></svg>`;
  return new Response(svg, {
    headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': `public, max-age=${maxAge}, s-maxage=${maxAge}` },
  });
}

export async function GET(request: Request, { params }: { params: Promise<{ owner: string; repo: string }> }) {
  const { owner, repo } = await params;
  const target = parseTarget(`${owner}/${repo}`);
  if (!target || !(await allow(request, 'badge', 30))) return badge('unavailable', '#b4b9c9', 60);

  try {
    const commits = await fetchCommits(target);
    if (!commits.length) return badge('no evidence', '#b4b9c9', 3600);
    const { averageScore } = summarize(commits);
    return badge(`${grade(averageScore)} ${averageScore}/10`, averageScore <= 2.5 ? '#f4f1ea' : '#ff5a4e', 3600);
  } catch {
    return badge('unavailable', '#b4b9c9', 60);
  }
}
