import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { analyzeStickySamples, comparePinInventory } from '../scripts/qa-creative-behavior-v2.7.mjs';

const root=resolve(fileURLToPath(new URL('.',import.meta.url)),'..');
const site=join(root,'test/fixtures/v27-static-site');
const contractPath=join(site,'visual-contract.json');
test('v2.7 validator accepts a fully static creative contract',()=>{
 const run=spawnSync(process.execPath,[join(root,'scripts/qa-creative-contract-v2.7.mjs'),contractPath],{encoding:'utf8',env:{...process.env,ADES_PATTERNS_DIR:join(root,'test/fixtures/v25-patterns')}});
 assert.equal(run.status,0,run.stdout + String.fromCharCode(10) + run.stderr);
 assert.match(run.stdout,/CONTRACT v2\.7 PASS/);
});
test('static fixture declares zero pins and no fake animated signature',()=>{
 const contract=JSON.parse(readFileSync(contractPath,'utf8'));
 const html=readFileSync(join(site,'index.html'),'utf8').replace(/<!--[\s\S]*?-->/g,'');
 assert.deepEqual(contract.motion.pins,[]);
 assert.deepEqual(contract.motion.patterns,[]);
 assert.deepEqual(contract.motion.vocabulary,[]);
 assert.deepEqual(contract.motion.interactions,[]);
 assert.equal(contract.motion.minHoverRules,0);
 assert.equal(contract.motion.minTransitionRules,0);
 assert.equal(contract.motion.statefulWidget,undefined);
 assert.equal(contract.motion.signature,undefined);
 assert.equal(contract.motion.budget.maxPinnedSections,0);
 assert.equal(contract.motion.budget.maxSignatureElements,0);
 assert.doesNotMatch(html,/data-scrub\b|data-horizontal\b|data-signature\b/);
});
test('browser audit inventory catches unmarked CSS sticky stages',()=>{
 const result=comparePinInventory([],[],[{section:'Components',marked:false,exempt:false}]);
 assert.equal(result.ok,false);
 assert.ok(result.issues.some(x=>x.includes('unmarked computed sticky')));
});
test('browser audit inventory accepts an explicitly declared pin',()=>{
 assert.equal(comparePinInventory([{section:'Visit'}],[{section:'Visit'}],[{section:'Visit',marked:true,exempt:false}]).ok,true);
});
test('mobile and reduced-motion contexts retain declaration markers but disable pinned positioning',()=>{
 assert.equal(comparePinInventory([{section:'Visit'}],[{section:'Visit'}],[],[]).ok,true);
});
test('scroll sample analysis verifies entry, hold, exit and follower continuity',()=>{
 const s=[{scrollY:0,rectTop:220,followerDocumentTop:1600},{scrollY:100,rectTop:120,followerDocumentTop:1600},{scrollY:200,rectTop:20,followerDocumentTop:1600},{scrollY:300,rectTop:20,followerDocumentTop:1600},{scrollY:400,rectTop:20,followerDocumentTop:1600},{scrollY:500,rectTop:-30,followerDocumentTop:1600}];
 s[2].visibleStates=['Visit::hours'];s[3].visibleStates=['Visit::cutoff'];s[4].visibleStates=['Visit::dropoff'];
 const a=analyzeStickySamples(s,20,2);
 assert.equal(a.entered,true);assert.equal(a.stickyActuallyHeld,true);assert.equal(a.exited,true);assert.equal(a.followerContinuityOk,true);
 assert.equal(a.visibleStateKeys.length,3);
});
test('sticky audit surfaces a follower discontinuity',()=>{
 const a=analyzeStickySamples([{scrollY:0,rectTop:140,followerDocumentTop:1000},{scrollY:100,rectTop:20,followerDocumentTop:1000},{scrollY:200,rectTop:20,followerDocumentTop:1000},{scrollY:300,rectTop:-20,followerDocumentTop:1008}],20,2);
 assert.equal(a.followerContinuityOk,false);assert.equal(a.followerMaxStepJumpPx,8);
});

test('Roda Pagi Treatment v2.7 contract and photo provenance are valid',()=>{
 const treatment=join(root,'experiments/creative-character-upgrade/roda-pagi-v2.7');
 const treatmentContract=join(treatment,'visual-contract.json');
 const run=spawnSync(process.execPath,[join(root,'scripts/qa-creative-contract-v2.7.mjs'),treatmentContract],{encoding:'utf8',env:{...process.env,ADES_PATTERNS_DIR:join(root,'data/patterns')}});
 assert.equal(run.status,0,run.stdout + String.fromCharCode(10) + run.stderr);
 assert.ok(run.stdout.includes('CONTRACT v2.7 PASS'));
 const contract=JSON.parse(readFileSync(treatmentContract,'utf8'));
 const html=readFileSync(join(treatment,'index.html'),'utf8').replace(/<!--[\\s\\S]*?-->/g,'');
 assert.equal(contract.sections.length,7);
 assert.equal(contract.motion.pins.length,1);
 assert.equal(contract.motion.pins[0].section,'Rencanakan drop-off');
 assert.equal(contract.motion.pins[0].measuredScrollRangePx,1540);
 assert.ok(html.includes('src="assets/workshop.jpg"'));
 assert.ok(html.includes('Bike workshop - bicycle repair shop.jpg'));
 assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'));
 assert.equal(html.split('data-pin-state=').length-1,3);
 assert.equal(html.split(' data-pin ').length-1,1);
 assert.ok(!html.includes('data-scrub'));
 assert.ok(!html.includes('data-horizontal'));
 assert.ok(!html.includes('data-signature'));
});
