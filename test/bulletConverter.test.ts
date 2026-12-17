import test from 'node:test';
import assert from 'node:assert/strict';
import { convertBullets } from '../src/bulletConverter';

test('converts asterisk bullets to dash bullets', () => {
  const input = '* first\n  * second\n- third';
  const expected = '- first\n  - second\n- third';

  assert.equal(convertBullets(input, 'asterisk-to-dash'), expected);
});

test('converts dash bullets to asterisk bullets', () => {
  const input = '- first\n  - second\n* third';
  const expected = '* first\n  * second\n* third';

  assert.equal(convertBullets(input, 'dash-to-asterisk'), expected);
});

test('does not change bold emphasis markers', () => {
  const input = 'This is **bold** text';

  assert.equal(convertBullets(input, 'asterisk-to-dash'), input);
  assert.equal(convertBullets(input, 'dash-to-asterisk'), input);
});
