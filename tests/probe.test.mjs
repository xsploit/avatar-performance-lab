import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { probe } from '../skills/anime-avatar-transfer/scripts/probe.mjs';

const meta = {fps:60, length:3, keys:['a', 'b', 'c']};
const data = new Float32Array([0,1,1, 1,0,1, 0,1,1]);
const rig = (_, x) => i => ({raw:{b:x[3*i+1]}, weights: x[i*3] ? {smile:1} : {},
  bones:{head:[0,0,0]}, hair:[i ? x[3*(i-1)] : 0]});

test('delayed outputs count, raw inputs do not, constant signals are inconclusive', () => {
  const {controls, unmet} = probe(meta,data,rig,{require:meta.keys});
  assert.deepEqual(unmet,['b','c']);
  assert.deepEqual(controls.map(c=>c.state),['observed','no-output-change','unexercised']);
  assert.deepEqual(controls[0].outputs,['hair/0','weights/smile']);
  assert.equal(controls[0].affectedFrames,2);
  assert.equal(controls[0].firstFrame,1);
  assert.equal(data[3],1);
});
test('explicit neutral and effect routing', () => {
  const {controls} = probe(meta,data,(_,x)=>i=>({effects:[x[i*3+2]]}),{key:['c'], rest:{c:0}});
  assert.deepEqual(controls[0].outputs,['effects/0']);
  assert.equal(controls[0].affectedFrames,3);
});
test('bad samples, bad rest, unknown keys and non-repeatable output fail',()=>{
  let n=0;
  assert.throws(()=>probe(meta,data.slice(0,6),rig),/frame data/);
  assert.throws(()=>probe(meta,data,rig,{rest:{a:null}}),/baseline/);
  assert.throws(()=>probe(meta,data,rig,{key:['missing']}),/Unknown/);
  assert.throws(()=>probe(meta,data,()=>()=>({bones:{x:[NaN]}})),/Invalid channel/);
  assert.throws(()=>probe(meta,data,()=>()=>({weights:{random:++n}})),/Baseline/);
  assert.throws(()=>probe(meta,data,()=>()=>({raw:{x:1}})),/No weights/);
});
test('CLI distinguishes a missed required effect from invalid input',()=>{
  const file=fileURLToPath(new URL('../skills/anime-avatar-transfer/scripts/probe.mjs', import.meta.url));
  for (const [key,code] of [['gaze',0],['cheek',1],['unknown',2]]) {
    const r=spawnSync(process.execPath,[file,'--demo','--require',key],{encoding:'utf8'});
    assert.equal(r.status,code,r.stderr);
    if (code<2) assert.equal(JSON.parse(r.stdout).unmet.length,code);
  }
});
