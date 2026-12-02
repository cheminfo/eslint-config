import assert from 'node:assert';
import { test } from 'node:test';

import { loadESLint } from 'eslint';

globalThis.process.env.LINT_NOT_OK = 'true';

const ESLint = await loadESLint({ useFlatConfig: true });
/**
 * @type {import('eslint').ESLint}
 */
const eslint = new ESLint();

test('ok file', async () => {
  const [okResult] = await eslint.lintFiles(['test/__tests__/ok.test.js']);
  const okErrors = okResult.messages.filter(isError).filter(isUnusedVars);
  assert.deepStrictEqual(okErrors, [], 'ok.js should have no error');
});

test('not ok file', async () => {
  const [notOkResult] = await eslint.lintFiles(['test/not-ok.js']);
  const errors = notOkResult.messages
    .filter(isError)
    .filter(isUnusedVars)
    .map((error) => error.ruleId)
    .toSorted((a, b) => a.localeCompare(b));

  assert.deepStrictEqual(errors, [
    'import/extensions',
    'import/no-absolute-path',
    'import/no-unassigned-import',
    'import/no-unresolved',
    'import/no-unresolved',
    'import/no-unresolved',
    'import/order',
    'no-console',
    'no-redeclare',
    'no-var',
    'no-var',
    'one-var',
    'strict',
    'unicorn/consistent-destructuring',
    'unicorn/name-replacements',
    'unicorn/no-array-reduce',
    'unicorn/no-this-outside-of-class',
    'unicorn/prefer-import-meta-properties',
    'unicorn/prefer-node-protocol',
  ]);
});

test('ok test file', async () => {
  const [okResult] = await eslint.lintFiles(['test/ok.js']);
  const okErrors = okResult.messages.filter(isError).filter(isUnusedVars);
  assert.deepStrictEqual(okErrors, []);
});

test('not ok test file', async () => {
  const [notOkResult] = await eslint.lintFiles(['test/not_ok.test.js']);
  const errors = notOkResult.messages
    .filter(isError)
    .filter(isUnusedVars)
    .map((error) => error.ruleId)
    .toSorted((a, b) => a.localeCompare(b));

  assert.deepStrictEqual(errors, [
    'vitest/consistent-test-it',
    'vitest/consistent-test-it',
    'vitest/expect-expect',
    'vitest/no-alias-methods',
  ]);
});

function isError(message) {
  return message.severity === 2;
}

// eslint-disable-next-line unicorn/name-replacements
function isUnusedVars(message) {
  return message.ruleId !== 'no-unused-vars';
}
