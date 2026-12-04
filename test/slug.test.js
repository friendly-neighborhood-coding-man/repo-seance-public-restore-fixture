import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {slug} from '../src/slug.js';
test('trims before joining words', () => assert.equal(slug('  Hello World  '), 'hello-world'));
test('preserves normalized slug', () => assert.equal(slug('already-valid'), 'already-valid'));
test('preserves empty input', () => assert.equal(slug(''), ''));
