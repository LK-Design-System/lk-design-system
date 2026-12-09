import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

// Select·Textarea·DatePicker·TimePicker는 테두리와 halo를 그 요소에 직접 그린다.
// 전역 2px-offset 링이 더해지면 세 겹으로 보이므로, 이 요소들은 data-lds-field-focus로
// Input과 같은 한 겹(테두리에 붙은 2px outline, halo 없음)을 쓴다.
const owners = [
  ['packages/core/src/components/forms/Select.jsx', 1],
  ['packages/core/src/components/forms/Textarea.jsx', 1],
  ['packages/core/src/components/forms/DatePicker.jsx', 1],
  ['packages/product/src/components/forms/TimePicker.jsx', 2],
];

for (const [file, count] of owners) test(`${file} marks its bordered control as the field focus owner`, async () => {
  const source = await readFile(file, 'utf8');
  assert.equal(source.split('data-lds-field-focus=""').length - 1, count);
  const mirror = file.replace(/^packages\/(core|product)\/src\//, '');
  assert.equal(await readFile(mirror, 'utf8'), source, `${mirror} mirrors ${file}`);
});

for (const file of ['tokens/focus.css', 'packages/core/tokens/focus.css']) test(`${file} draws one ring touching the field border`, async () => {
  const css = await readFile(file, 'utf8');
  const rule = css.match(/:where\(\[data-lds-field-focus\]\):focus-visible \{([^}]*)\}/);
  assert.ok(rule, 'field focus rule exists');
  assert.match(rule[1], /outline-offset: 0 !important/);
  assert.match(rule[1], /box-shadow: none !important/);
  assert.ok(css.indexOf(rule[0]) > css.indexOf(':focus-visible {'), 'comes after the global ring so it wins');
  assert.match(css, /@media \(forced-colors: active\)[^@]*:where\(\[data-lds-field-focus\]\):focus-visible/);
  // Input처럼 테두리도 포커스 색으로 바꿔 회색 선이 링 안에 남지 않게 한다. 오류 칸은 빨간 테두리를 둔다.
  const border = css.match(/:where\(\[data-lds-field-focus\]\):not\(\[aria-invalid="true"\]\):focus-visible \{([^}]*)\}/);
  assert.ok(border, 'field focus border rule exists');
  assert.match(border[1], /border-color: var\(--component-input-border-color-focus\) !important/);
});
