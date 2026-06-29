import test from 'node:test';import assert from 'node:assert/strict';import {cleanUrl,cleanText,formatResults,shouldRemove} from '../src/index.js';
test('detects tracking keys',()=>{assert.equal(shouldRemove('utm_source'),true);assert.equal(shouldRemove('id'),false);});
test('cleans tracking params',()=>{const r=cleanUrl('https://x.test/?utm_source=a&id=1&fbclid=b');assert.equal(r.output,'https://x.test/?id=1');assert.equal(r.removed.length,2);});
test('sorts and strips hash',()=>{const r=cleanUrl('https://x.test/?b=2&a=1#top',{sort:true,stripHash:true});assert.equal(r.output,'https://x.test/?a=1&b=2');});
test('cleans text lines',()=>{assert.equal(cleanText('https://x.test/?gclid=a\nhttps://x.test/?id=1').length,2);});
test('formats outputs',()=>{const rs=cleanText('https://x.test/?utm_source=a&id=1');assert.match(formatResults(rs,'text'),/id=1/);assert.match(formatResults(rs,'markdown'),/Input/);assert.doesNotThrow(()=>JSON.parse(formatResults(rs,'json')));});
