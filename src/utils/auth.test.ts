import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ADMIN_CREDENTIALS,
  normalizeCredentials,
  validateLoginInput,
  verifyAdminCredentials,
} from './auth';

test('normalizeCredentials fills missing username with default', () => {
  const normalized = normalizeCredentials({ email: 'custom@crafvanta.com', password: 'SecretPassword1!' });
  assert.equal(normalized.username, DEFAULT_ADMIN_CREDENTIALS.username);
  assert.equal(normalized.email, 'custom@crafvanta.com');
  assert.equal(normalized.password, 'SecretPassword1!');
});

test('validateLoginInput rejects empty username or password', () => {
  assert.deepEqual(validateLoginInput('   ', 'Crafvanta@2026'), {
    valid: false,
    error: 'Please enter your username.',
  });
  assert.deepEqual(validateLoginInput('admin', ''), {
    valid: false,
    error: 'Please enter your password.',
  });
  assert.deepEqual(validateLoginInput('admin', 'Crafvanta@2026'), {
    valid: true,
  });
});

test('verifyAdminCredentials validates username case-insensitively and password strictly', () => {
  assert.equal(verifyAdminCredentials('admin', 'Crafvanta@2026', DEFAULT_ADMIN_CREDENTIALS), true);
  assert.equal(verifyAdminCredentials('  ADMIN  ', 'Crafvanta@2026', DEFAULT_ADMIN_CREDENTIALS), true);
  assert.equal(verifyAdminCredentials('admin', 'crafvanta@2026', DEFAULT_ADMIN_CREDENTIALS), false);
  assert.equal(verifyAdminCredentials('wronguser', 'Crafvanta@2026', DEFAULT_ADMIN_CREDENTIALS), false);
});
