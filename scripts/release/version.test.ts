import { describe, expect, test } from 'bun:test';
import { type Commit, determineBump, findLatestTag, formatNotes, Version } from './version';

const commit = (subject: string, body = ''): Commit => ({
  hash: '0123456789abcdef0123456789abcdef01234567',
  subject,
  body,
});

describe('Version.parse', () => {
  test.each([
    ['1.5.1', '1.5.1'],
    ['v2.0.10', '2.0.10'],
    [' 0.0.0 ', '0.0.0'],
  ])('shouldParse %p', (input, expected) => {
    expect(Version.parse(input)?.toString()).toBe(expected);
  });

  test.each(['', '1.5', '1.5.1-beta', 'latest', 'v1.x.0'])('shouldRejectInvalid %p', (input) => {
    expect(Version.parse(input)).toBeNull();
  });
});

describe('Version.bump', () => {
  test.each([
    ['major', '2.0.0'],
    ['minor', '1.6.0'],
    ['patch', '1.5.2'],
  ] as const)('shouldBump %p', (bump, expected) => {
    expect(Version.parse('1.5.1')?.bump(bump).toString()).toBe(expected);
  });
});

describe('determineBump', () => {
  test('shouldReturnNullWithoutCommits', () => {
    expect(determineBump([])).toBeNull();
  });

  test('shouldReturnNullForReleaseCommitsOnly', () => {
    expect(determineBump([commit('chore(release): 1.6.0')])).toBeNull();
  });

  test('shouldBumpPatchForFixesAndChores', () => {
    expect(determineBump([commit('fix: escape email'), commit('chore(deps): vite 8')])).toBe('patch');
  });

  test('shouldBumpPatchForNonConventionalSubjects', () => {
    expect(determineBump([commit('File moved')])).toBe('patch');
  });

  test('shouldBumpMinorForFeature', () => {
    expect(determineBump([commit('fix: typo'), commit('feat(seo): add 404 route')])).toBe('minor');
  });

  test('shouldBumpMajorForBangInHeader', () => {
    expect(determineBump([commit('feat: x'), commit('refactor(api)!: drop v1 routes')])).toBe('major');
  });

  test('shouldBumpMajorForBreakingChangeFooter', () => {
    expect(determineBump([commit('feat: new router', 'Details\n\nBREAKING CHANGE: routes renamed')])).toBe('major');
  });

  test('shouldIgnoreBreakingChangeMentionedMidLine', () => {
    expect(determineBump([commit('fix: x', 'no BREAKING CHANGE: here')])).toBe('patch');
  });
});

describe('findLatestTag', () => {
  test('shouldPickHighestSemverKeepingTagName', () => {
    const latest = findLatestTag(['1.4.0', 'v1.10.0', '1.5.1', 'nightly', '1.9.9']);
    expect(latest?.tag).toBe('v1.10.0');
    expect(latest?.version.toString()).toBe('1.10.0');
  });

  test('shouldReturnNullWithoutVersionTags', () => {
    expect(findLatestTag(['nightly', ''])).toBeNull();
  });
});

describe('formatNotes', () => {
  const url = 'https://github.com/owner/repo';

  test('shouldGroupCommitsByTypeAndLinkHashes', () => {
    const notes = formatNotes([
      commit('feat: version in footer'),
      commit('fix: escape email'),
      commit('chore(deps): vite 8'),
      commit('chore(release): 1.5.2'),
    ], url);

    expect(notes).toBe([
      '### Features',
      '',
      `- feat: version in footer ([0123456](${url}/commit/0123456789abcdef0123456789abcdef01234567))`,
      '',
      '### Fixes',
      '',
      `- fix: escape email ([0123456](${url}/commit/0123456789abcdef0123456789abcdef01234567))`,
      '',
      '### Other',
      '',
      `- chore(deps): vite 8 ([0123456](${url}/commit/0123456789abcdef0123456789abcdef01234567))`,
    ].join('\n'));
  });

  test('shouldListBreakingCommitOnlyOnce', () => {
    const notes = formatNotes([commit('feat!: new api')], url);
    expect(notes.match(/new api/g)?.length).toBe(1);
    expect(notes.startsWith('### Breaking Changes')).toBe(true);
  });
});
