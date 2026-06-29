import test from 'node:test';import assert from 'node:assert/strict';import {spawnSync} from 'node:child_process';
test('CLI cleans URL',()=>{const r=spawnSync(process.execPath,['bin/url-query-cleaner.js','https://x.test/?utm_source=a&id=1'],{encoding:'utf8'});assert.equal(r.status,0);assert.equal(r.stdout.trim(),'https://x.test/?id=1');});
test('CLI emits JSON from file',()=>{const r=spawnSync(process.execPath,['bin/url-query-cleaner.js','--file','examples/urls.txt','--format','json'],{encoding:'utf8'});assert.equal(r.status,0);assert.equal(JSON.parse(r.stdout).count,2);});
