export type Bump = 'major' | 'minor' | 'patch';

export interface Commit {
  hash: string;
  subject: string;
  body: string;
}

/** Semver-Version ohne Präfix, z.B. 1.5.1 */
export class Version {
  private constructor(
    readonly major: number,
    readonly minor: number,
    readonly patch: number,
  ) {}

  static parse(input: string): Version | null {
    const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(input.trim());
    if (match === null) return null;
    return new Version(Number(match[1]), Number(match[2]), Number(match[3]));
  }

  bump(bump: Bump): Version {
    if (bump === 'major') return new Version(this.major + 1, 0, 0);
    if (bump === 'minor') return new Version(this.major, this.minor + 1, 0);
    return new Version(this.major, this.minor, this.patch + 1);
  }

  isGreaterThan(other: Version): boolean {
    if (this.major !== other.major) return this.major > other.major;
    if (this.minor !== other.minor) return this.minor > other.minor;
    return this.patch > other.patch;
  }

  toString(): string {
    return `${this.major}.${this.minor}.${this.patch}`;
  }
}

/** Conventional-Commit-Kopf: type(scope)!: Beschreibung */
const HEADER_PATTERN = /^(\w+)(?:\([^)]*\))?(!)?:\s*(.+)$/;

/** Commits des Release-Workflows selbst lösen kein neues Release aus */
const RELEASE_COMMIT_PATTERN = /^chore\(release\):/;

export function isReleaseCommit(commit: Commit): boolean {
  return RELEASE_COMMIT_PATTERN.test(commit.subject);
}

function getType(commit: Commit): string | null {
  const match = HEADER_PATTERN.exec(commit.subject);
  if (match === null) return null;
  return match[1].toLowerCase();
}

function isBreaking(commit: Commit): boolean {
  if (HEADER_PATTERN.exec(commit.subject)?.[2] === '!') return true;
  return /^BREAKING[ -]CHANGE:/m.test(commit.body);
}

/** Höchster Sprung über alle Commits; null, wenn nichts zu releasen ist */
export function determineBump(commits: Commit[]): Bump | null {
  const relevant = commits.filter((commit) => !isReleaseCommit(commit));
  if (relevant.length === 0) return null;
  if (relevant.some(isBreaking)) return 'major';
  if (relevant.some((commit) => getType(commit) === 'feat')) return 'minor';
  return 'patch';
}

/** Tag mit der höchsten gültigen Version aus einer Tag-Liste */
export function findLatestTag(tags: string[]): { tag: string; version: Version } | null {
  let latest: { tag: string; version: Version } | null = null;
  for (const tag of tags) {
    const version = Version.parse(tag);
    if (version === null) continue;
    if (latest !== null && !version.isGreaterThan(latest.version)) continue;
    latest = { tag, version };
  }
  return latest;
}

const SECTIONS: { title: string; matches: (commit: Commit) => boolean }[] = [
  { title: 'Breaking Changes', matches: isBreaking },
  { title: 'Features', matches: (commit) => getType(commit) === 'feat' },
  { title: 'Fixes', matches: (commit) => getType(commit) === 'fix' },
  { title: 'Performance', matches: (commit) => getType(commit) === 'perf' },
];

/** Länge der abgekürzten Commit-Hashes in den Release-Notes */
const SHORT_HASH_LENGTH = 7;

/** Release-Notes, gruppiert nach Commit-Typ; jeder Commit erscheint genau einmal */
export function formatNotes(commits: Commit[], repositoryUrl: string): string {
  const remaining = commits.filter((commit) => !isReleaseCommit(commit));
  const line = (commit: Commit): string => {
    const shortHash = commit.hash.slice(0, SHORT_HASH_LENGTH);
    return `- ${commit.subject} ([${shortHash}](${repositoryUrl}/commit/${commit.hash}))`;
  };

  const blocks: string[] = [];
  for (const section of SECTIONS) {
    const matching = remaining.filter(section.matches);
    if (matching.length === 0) continue;
    blocks.push(`### ${section.title}\n\n${matching.map(line).join('\n')}`);
    matching.forEach((commit) => remaining.splice(remaining.indexOf(commit), 1));
  }
  if (remaining.length > 0) {
    blocks.push(`### Other\n\n${remaining.map(line).join('\n')}`);
  }
  return blocks.join('\n\n');
}
