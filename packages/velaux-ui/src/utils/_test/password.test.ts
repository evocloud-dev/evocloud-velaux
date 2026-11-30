import { expect } from 'chai';

import { checkUserPassword } from '../common';

describe('checkUserPassword', () => {
  it('accepts 8-64 characters with a letter and a number, symbols included', () => {
    [
      'abcdefg1',
      'Passw0rd!',
      'p@ss-w0rd_#2026',
      'a1b2c3d4e5f6g7h8',
      'a1b2c3d4e5f6g7h8i',
      'Test1!@#$%^&*()',
      'a1' + 'x'.repeat(62),
    ].forEach((p) => expect(checkUserPassword.test(p), p).to.equal(true));
  });

  it('refuses a password without a letter, without a number, or outside 8-64 characters', () => {
    ['12345678', 'abcdefgh', '!!!!!!!!1', 'abc1', 'a1' + 'x'.repeat(63)].forEach((p) =>
      expect(checkUserPassword.test(p), p).to.equal(false)
    );
  });

  it('refuses spaces and characters outside ASCII, as the server does', () => {
    ['pass word1', 'passw0rd ', 'pässw0rd1', 'passw0rd\t'].forEach((p) =>
      expect(checkUserPassword.test(p), p).to.equal(false)
    );
  });
});
