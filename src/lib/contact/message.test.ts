import { describe, expect, test } from 'bun:test';
import { escapeHtml, parseContactMessage, toHtml } from './message';

const valid = {
  name: 'Erika Musterfrau',
  email: 'erika@host.tld',
  phone: '+49 30 1234567',
  message: 'Ich brauche eine Landingpage.',
};

describe('parseContactMessage', () => {
  test('shouldParseValidBodyAndTrimFields', () => {
    expect(parseContactMessage({ ...valid, name: '  Erika Musterfrau ', email: ' erika@host.tld ' })).toEqual(valid);
  });

  test.each([undefined, null, '', ' '])('shouldTreatMissingPhone %p as null', (phone) => {
    expect(parseContactMessage({ ...valid, phone })?.phone).toBeNull();
  });

  test.each([[42], [true], [['+49']], [{ number: '+49' }]])('shouldRejectNonStringPhone %p', (phone: unknown) => {
    expect(parseContactMessage({ ...valid, phone })).toBeNull();
  });

  test.each([null, undefined, 'text', 42])('shouldRejectNonObjectBody %p', (body) => {
    expect(parseContactMessage(body)).toBeNull();
  });

  test.each(['', '   ', 42])('shouldRejectInvalidName %p', (name) => {
    expect(parseContactMessage({ ...valid, name })).toBeNull();
  });

  test.each([
    'keine-mail',
    'erika@host',
    'eri ka@host.tld',
    '<script>@host.tld',
    'erika@host.tld<b>',
    '"erika"@host.tld',
    42,
  ])('shouldRejectInvalidEmail %p', (email) => {
    expect(parseContactMessage({ ...valid, email })).toBeNull();
  });

  test('shouldAcceptNonAsciiEmail', () => {
    expect(parseContactMessage({ ...valid, email: 'jürgen@müller.de' })?.email).toBe('jürgen@müller.de');
  });

  test.each(['Kurz', '  123456789  '])('shouldRejectMessageShorterThanTenCharacters %p', (message) => {
    expect(parseContactMessage({ ...valid, message })).toBeNull();
  });

  test('shouldAcceptMessageOfExactlyTenCharacters', () => {
    expect(parseContactMessage({ ...valid, message: '1234567890' })?.message).toBe('1234567890');
  });
});

describe('escapeHtml', () => {
  test('shouldEscapeAllHtmlSpecialCharacters', () => {
    expect(escapeHtml(`<a href="x" title='y'>&</a>`)).toBe('&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;&amp;&lt;/a&gt;');
  });
});

describe('toHtml', () => {
  test('shouldEscapeEveryUserField', () => {
    const html = toHtml({
      name: '<b>Name</b>',
      email: 'erika@host.tld',
      phone: '<i>1</i>',
      message: '<script>alert(1)</script>',
    });

    expect(html).not.toContain('<b>Name</b>');
    expect(html).not.toContain('<i>1</i>');
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });

  test('shouldShowDashWithoutPhone', () => {
    expect(toHtml({ ...valid, phone: null })).toContain('<b>Telefon:</b> –');
  });
});
