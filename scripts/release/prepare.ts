// Bereitet ein Release vor: ermittelt die nächste Version aus den Commits seit dem letzten
// Versions-Tag, schreibt sie in package.json und die Release-Notes in eine Datei.
// Gibt `version` und `notes_file` für GitHub Actions aus; ohne relevante Commits `version=`.
//
// Usage: bun scripts/release/prepare.ts <repository-url> <notes-file>
import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { type Commit, determineBump, findLatestTag, formatNotes, Version } from './version';

/** Trennzeichen für git log: Unit Separator zwischen Feldern, Record Separator zwischen Commits */
const FIELD_SEPARATOR = '\x1f';
const RECORD_SEPARATOR = '\x1e';

const PACKAGE_JSON = 'package.json';

function git(...args: string[]): string {
  return execFileSync('git', args, { encoding: 'utf-8' });
}

function loadCommitsSince(tag: string | null): Commit[] {
  const range = tag === null ? 'HEAD' : `${tag}..HEAD`;
  const format = ['%H', '%s', '%b'].join(FIELD_SEPARATOR) + RECORD_SEPARATOR;
  return git('log', '--no-merges', `--format=${format}`, range)
    .split(RECORD_SEPARATOR)
    .map((record) => record.trim())
    .filter((record) => record.length > 0)
    .map((record) => {
      const [hash, subject, body = ''] = record.split(FIELD_SEPARATOR);
      return { hash, subject, body };
    });
}

function loadPackageVersion(): Version {
  const { version } = JSON.parse(readFileSync(PACKAGE_JSON, 'utf-8')) as { version: string };
  const parsed = Version.parse(version);
  if (parsed === null) throw new Error(`Invalid version in ${PACKAGE_JSON}: ${version}`);
  return parsed;
}

function writePackageVersion(version: Version): void {
  const content = readFileSync(PACKAGE_JSON, 'utf-8');
  const updated = content.replace(/("version":\s*")[^"]*(")/, `$1${version.toString()}$2`);
  if (updated === content) throw new Error(`Could not update version in ${PACKAGE_JSON}`);
  writeFileSync(PACKAGE_JSON, updated);
}

function setOutput(name: string, value: string): void {
  const outputFile = process.env.GITHUB_OUTPUT;
  if (!outputFile) {
    console.log(`${name}=${value}`);
    return;
  }
  appendFileSync(outputFile, `${name}=${value}\n`);
}

function main(): void {
  const [repositoryUrl, notesFile] = process.argv.slice(2);
  if (!repositoryUrl || !notesFile) throw new Error('Usage: prepare.ts <repository-url> <notes-file>');

  const latest = findLatestTag(git('tag', '--list').split('\n'));
  const commits = loadCommitsSince(latest?.tag ?? null);
  const bump = determineBump(commits);
  if (bump === null) {
    setOutput('version', '');
    return;
  }

  // Basis ist die höhere von Tag- und package.json-Version, damit nie rückwärts gezählt wird
  const packageVersion = loadPackageVersion();
  const base = latest !== null && latest.version.isGreaterThan(packageVersion) ? latest.version : packageVersion;
  const next = base.bump(bump);

  writePackageVersion(next);
  writeFileSync(notesFile, formatNotes(commits, repositoryUrl) + '\n');
  setOutput('version', next.toString());
  setOutput('notes_file', notesFile);
}

main();
