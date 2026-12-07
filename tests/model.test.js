import test from 'node:test';import assert from 'node:assert/strict';import {assess,allItems} from '../public/model.js';
const ratings=n=>Object.fromEntries(allItems.map(i=>[i.id,i.pillar==='digital'&&n===4?5:n]));
test('all absent produces zero and 16 target gaps',()=>{const r=assess(ratings(0));assert.equal(r.score,0);assert.equal(r.actions.length,16);assert.equal(r.actions[0].gap,3);});
test('fully embedded produces 100 and no gaps',()=>{const r=assess(ratings(4),4);assert.equal(r.score,100);assert.equal(r.actions.length,0);});
test('mixed ratings score equally and prioritize largest gaps',()=>{const a=ratings(3);a.standard=0;a.sop=1;const r=assess(a);assert.equal(r.score,64);assert.equal(r.scores[0].score,56);assert.equal(r.actions[0].id,'standard');assert.equal(r.actions[1].id,'sop');});
test('incomplete and invalid input cannot generate misleading scores',()=>{assert.throws(()=>assess({}));for(const bad of [-1,5,'2',null,NaN])assert.throws(()=>assess({...ratings(2),standard:bad}));assert.throws(()=>assess(ratings(2),5));});
test('target changes gaps without changing baseline score',()=>{assert.equal(assess(ratings(2),2).actions.length,0);assert.equal(assess(ratings(2),4).actions.length,16);assert.equal(assess(ratings(2),4).score,48);});

test('digital has six levels and reaches full score at five',()=>{const a=ratings(0);for(const i of allItems.filter(i=>i.pillar==='digital'))a[i.id]=5;assert.equal(assess(a).scores[3].score,100);assert.equal(assess(a).score,25);for(const i of allItems.filter(i=>i.pillar==='digital'))a[i.id]=4;assert.equal(assess(a).scores[3].score,80);assert.throws(()=>assess({...a,workflow:6}));});
