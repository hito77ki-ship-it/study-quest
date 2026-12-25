import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = file => readFileSync(new URL('../../' + file, import.meta.url), 'utf8');
const widget = read('article-widgets.js');
const faq = widget.slice(widget.indexOf('function enhanceFAQAccordions()'), widget.indexOf("document.addEventListener('DOMContentLoaded', async function(){", widget.indexOf('function enhanceFAQAccordions()')));

test('All four childcare exam answers have an FAQ answer element', () => {
  const answers = read('hoikushi.html').match(/<details class="faq-item">[\s\S]*?<\/details>/g);
  assert.equal(answers.length, 4);
  for (const answer of answers) assert.match(answer, /<\/summary>\s*<div class="faq-answer">/);
});

test('Initial disclosure is silent, opening another question counts once and closes the previous answer', () => {
  const root = {}, events = [];
  const items = ['First', 'Second'].map(textContent => {
    const listeners = {}, classList = {add() {}};
    const listen = (name, fn) => { listeners[name] = fn; };
    const summary = {textContent, classList, addEventListener: listen, setAttribute(k,v) { this[k] = v; }};
    return {
      classList, dataset: {}, summary, listeners, open: false, closest: () => root,
      matches: tag => tag === 'details', addEventListener: listen,
      querySelector: selector => selector.includes('summary') ? summary : {classList}
    };
  });
  vm.runInNewContext(faq + '\nenhanceFAQAccordions();', {
    document:{querySelectorAll: () => items}, PAGE:'test', _gaEvent: (name, args) => events.push([name,args.question])
  });
  const [first, second] = items;
  assert.equal(first.open, true);
  assert.equal(second.open, false);
  first.listeners.toggle(); // Native details queues this even when opened by initialization.
  assert.deepEqual(events, []);
  function activate(item) {
    item.listeners.click({defaultPrevented:false});
    item.open = !item.open;
    item.listeners.toggle();
    assert.equal(item.summary['aria-expanded'], String(item.open));
  }
  activate(second);
  assert.equal(first.open, false);
  first.listeners.toggle();
  activate(second);
  assert.deepEqual(events, [['faq_open','Second']]);
  activate(first);
  assert.deepEqual(events, [['faq_open','Second'],['faq_open','First']]);
});
