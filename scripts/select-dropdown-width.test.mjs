import assert from 'node:assert/strict';
import { test } from 'node:test';
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Source-only SSR check: an open Select's list is as wide as its field,
// also when the list renders inline (withinPortal={false}) inside a drawer.
const require = createRequire(import.meta.url);
const bundle = await build({
  stdin: { contents: `export { Select } from './packages/core/src/components/forms/Select.jsx';`, resolveDir: process.cwd() },
  bundle: true, write: false, format: 'cjs', platform: 'node',
  jsx: 'automatic', external: ['react', 'react/jsx-runtime', 'react-dom'], logLevel: 'silent',
});
const compiled = { exports: {} };
new Function('require', 'module', 'exports', bundle.outputFiles[0].text)(require, compiled, compiled.exports);
const { Select } = compiled.exports;

test('inline Select list fills the field width', () => {
  const html = renderToStaticMarkup(React.createElement(Select, {
    label: '기관명', defaultOpen: true, withinPortal: false,
    options: [{ value: 'a', label: '엘케이로보틱스' }, { value: 'b', label: 'keti' }],
  }));
  const listbox = html.match(/<div[^>]*role="listbox"[^>]*>/)?.[0];
  assert.ok(listbox, 'open inline Select renders its listbox');
  assert.match(listbox, /position:absolute/);
  assert.match(listbox, /width:100%/);
  assert.match(listbox, /box-sizing:border-box/);
});
