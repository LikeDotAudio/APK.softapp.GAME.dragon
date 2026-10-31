// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
// Run: node --test   (from this folder; Node 18+, no dependencies)
//
// The game stays one file: the inline script is taken out of index.html and run
// in a vm against a stub DOM, and its pure rules are read off the context.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
function stub() {
    return new Proxy(function () {}, {
        get: (t, k) => (k === Symbol.toPrimitive ? () => 400 : stub()),
        set: () => true, apply: () => stub(), construct: () => stub(),
    });
}
const ctx = vm.createContext({ document: stub(), requestAnimationFrame() {}, Math });
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], ctx);
const { touches, ageBoxes } = ctx;
const BOX_LIFE_S = vm.runInContext('BOX_LIFE_S', ctx);
const P = { x: 100, y: 100, width: 30, height: 55 };
const box = (x, y, timer = 1) => ({ x, y, size: 25, timer });

test('touches: overlap on both axes collects', () => {
    assert.equal(touches(P, box(110, 120)), true);
    assert.equal(touches(P, box(80, 80)), true, 'box over the top-left corner');
    assert.equal(touches(P, box(125, 150)), true, 'box over the feet');
});

test('touches: edges that only meet, or one axis only, do not', () => {
    assert.equal(touches(P, box(130, 120)), false, 'right edge meets');
    assert.equal(touches(P, box(75, 120)), false, 'left edge meets');
    assert.equal(touches(P, box(110, 155)), false, 'below the shoes');
    assert.equal(touches(P, box(300, 120)), false, 'same row, far away');
});

test('touches: the whole 55 px sprite is the hit box (feet included)', () => {
    assert.equal(touches(P, box(105, 100 + 55 - 1)), true);
});

test('ageBoxes: removes every expired box, adjacent ones included', () => {
    const list = [box(0, 0, 0.05), box(0, 0, 0.05), box(0, 0, 2), box(0, 0, 0.01)];
    ageBoxes(list, 0.1);
    assert.equal(list.length, 1);
    assert.ok(Math.abs(list[0].timer - 1.9) < 1e-9);
});

test('box life is seconds, not frames', () => {
    assert.ok(Math.abs(BOX_LIFE_S - 350 / 60) < 1e-9);
    const list = [box(0, 0, BOX_LIFE_S)];
    ageBoxes(list, 5.8);
    assert.equal(list.length, 1, 'alive just under 5.83 s');
    ageBoxes(list, 0.1);
    assert.equal(list.length, 0);
});

test('page colours: the shared palette, plus this page\'s own roles only', () => {
    assert.match(html, /<link rel="stylesheet" href="\/FrontEnd\/shared\/apk-palette\.css">/);
    const css = html.match(/<style>([\s\S]*?)<\/style>/)[1];
    const rules = css.replace(/:root\s*\{[^}]*\}/g, '').replace(/@media[^{]*\{\s*\}/g, '');
    assert.doesNotMatch(rules, /#[0-9a-f]{3,6}\b/i, 'a literal colour outside :root');
    for (const shared of ['--surface:', '--surface-raised:', '--text:', '--text-muted:', '--border:'])
        assert.ok(!css.includes(shared), `redefines the shared ${shared}`);
});
