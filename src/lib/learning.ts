import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { getCollection, type CollectionEntry } from 'astro:content';

export type LearningPost = CollectionEntry<'learning'>;

function getPostTimestampMs(post: LearningPost): number {
  const filePath = post.filePath;
  if (!filePath) return 0;

  try {
    const added = execFileSync(
      'git',
      ['log', '--diff-filter=A', '--follow', '-1', '--format=%ct', '--', filePath],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
    ).trim();
    if (added) return Number(added) * 1000;

    const latest = execFileSync(
      'git',
      ['log', '-1', '--format=%ct', '--', filePath],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
    ).trim();
    if (latest) return Number(latest) * 1000;
  } catch {
    // Fall back to filesystem timestamps if git metadata is unavailable.
  }

  try {
    const stat = statSync(filePath);
    return stat.birthtimeMs || stat.mtimeMs;
  } catch {
    return 0;
  }
}

export async function getSortedLearningPosts(): Promise<LearningPost[]> {
  const posts = await getCollection('learning', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true
  );

  const createdAt = new Map<string, number>();
  for (const post of posts) {
    createdAt.set(post.id, getPostTimestampMs(post));
  }

  return posts.sort((a, b) => {
    const dateDiff = b.data.date.valueOf() - a.data.date.valueOf();
    if (dateDiff !== 0) return dateDiff;

    const timeDiff = (createdAt.get(b.id) ?? 0) - (createdAt.get(a.id) ?? 0);
    if (timeDiff !== 0) return timeDiff;

    return b.id.localeCompare(a.id);
  });
}
