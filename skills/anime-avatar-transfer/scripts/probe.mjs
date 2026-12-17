#!/usr/bin/env node
// Controlled replay of a trusted, deterministic local mapper. Node 18+, no packages.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const usage = `node probe.mjs --demo
node probe.mjs META.json SAMPLES.f32 MAPPER.mjs [--key NAME ...] [--require NAME ...] [--rest REST.json] [--epsilon N]
Runs local JavaScript. Use a trusted mapper. JSON goes to stdout. A missing required effect exits 1.`;

function check(ok, msg) { if (!ok) throw Error(msg); }
function flat(frame) {
  // Exclude raw inputs, diagnostic fields and time. A mirror of input is not movement.
  const result = new Map();
  for (const group of ['weights', 'bones', 'hair', 'effects']) {
    if (frame[group] === undefined) continue;
    check(frame[group] && typeof frame[group] === 'object', 'Invalid group ' + group);
    for (const [name, val] of Object.entries(frame[group])) {
      const vector = Array.isArray(val) || ArrayBuffer.isView(val);
      const values = vector ? Array.from(val) : [val];
      check(values.length && values.every(Number.isFinite), 'Invalid channel ' + group + '/' + name);
      for (const [i, n] of values.entries()) {
        const path = group + '/' + name + (vector ? '/' + i : '');
        check(!result.has(path), 'Ambiguous output path ' + path);
        result.set(path, n);
      }
    }
  }
  return result;
}

export function probe(meta, samples, episode, options = {}) {
  const {keys, length: n, fps} = meta;
  const {epsilon = 1e-6, rest = {}, require: required = [], key = []} = options;
  check(Array.isArray(keys) && keys.length && keys.every(k => typeof k === 'string' && k)
    && new Set(keys).size === keys.length, 'Expected unique control names');
  check(Number.isInteger(n) && n > 0 && Number.isFinite(fps) && fps > 0
    && samples.length === n * keys.length && samples.every(Number.isFinite), 'Invalid frame data');
  check(Number.isFinite(epsilon) && epsilon >= 0, 'Invalid epsilon');
  check(rest && typeof rest === 'object' && !Array.isArray(rest), 'Invalid rest map');
  const selected = new Set(key.length ? [...key, ...required] : keys);
  for (const name of [...selected, ...required, ...Object.keys(rest)])
    check(keys.includes(name), 'Unknown control ' + name);
  const replay = data => {
    const pose = episode(structuredClone(meta), data);
    check(typeof pose === 'function', 'Expected episode(meta, samples) to return a frame function');
    return i => flat(pose(i));
  };
  const base = replay(samples.slice());
  const frames = Array.from({length:n}, (_, i) => base(i));
  check(frames.some(f => f.size), 'No weights, bones, hair or effects outputs found');
  function diff(pose) {
    let count = 0, first = null;
    const outputs = new Set();
    for (let i = 0; i < n; ++i) {
      const a = frames[i], b = pose(i);
      let changed = false;
      // An absent sparse weight is zero. Vector components are compared separately.
      for (const [k, v] of a) if (Math.abs(v - (b.get(k) ?? 0)) > epsilon) {
        outputs.add(k); changed = true;
      }
      for (const [k, v] of b) if (!a.has(k) && Math.abs(v) > epsilon) {
        outputs.add(k); changed = true;
      }
      if (changed) {count++; first ??= i;}
    }
    return {affectedFrames:count, firstFrame:first, outputs:[...outputs].sort()};
  }
  check(diff(replay(samples.slice())).affectedFrames === 0, 'Baseline changed on repeat. Freeze noise, time and state first.');
  const controls = [];
  for (const name of selected) {
    const col = keys.indexOf(name);
    const neutral = Object.hasOwn(rest, name) ? rest[name] : samples[col];
    check(Number.isFinite(neutral) && Number.isFinite(Math.fround(neutral)), 'Invalid baseline for ' + name);
    const muted = samples.slice();
    let changedInputs = 0, min = Infinity, max = -Infinity;
    for (let i = col; i < muted.length; i += keys.length) {
      min = Math.min(min, samples[i]); max = Math.max(max, samples[i]);
      muted[i] = neutral;
      if (samples[i] !== muted[i]) changedInputs++;
    }
    const impact = changedInputs ? diff(replay(muted)) : {affectedFrames:0, firstFrame:null, outputs:[]};
    const state = !changedInputs ? 'unexercised' : impact.affectedFrames ? 'observed' : 'no-output-change';
    controls.push({name, min, max, baseline:Math.fround(neutral), changedInputs, state, ...impact});
  }
  const unmet = controls.filter(c => required.includes(c.name) && c.state !== 'observed').map(c => c.name);
  return {frames:n, fps, epsilon, controls, unmet};
}

async function main() {
  const multi = {type:'string', multiple:true};
  const {values:v, positionals:p} = parseArgs({allowPositionals:true, options:{
    key:multi, require:multi, rest:{type:'string'}, epsilon:{type:'string'}, demo:{type:'boolean'}, help:{type:'boolean'}
  }});
  if (v.help) return console.log(usage);
  const opts = {key:v.key, require:v.require, epsilon:v.epsilon === undefined ? 1e-6 : Number(v.epsilon)};
  const json = path => JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''));
  if (v.rest) opts.rest = json(v.rest);
  let result;
  if (v.demo) {
    check(!p.length, usage);
    const meta = {keys:['gaze','cheek','brow'], length:3, fps:60};
    const data = new Float32Array([0,0,0, 1,0.3,0, 0,0.5,0]);
    result = probe(meta, data, (_,a) => i => ({weights:{look:a[i*3]}, raw:a}), opts);
  } else {
    check(p.length === 3, usage);
    const bytes = readFileSync(p[1]);
    check(bytes.length % 4 === 0, 'Expected little-endian float32 data');
    const samples = new Float32Array(bytes.length / 4);
    for (let i=0; i<samples.length; ++i) samples[i] = bytes.readFloatLE(i*4);
    const {episode} = await import(pathToFileURL(p[2]));
    result = probe(json(p[0]), samples, episode, opts);
  }
  console.log(JSON.stringify(result,null,2));
  if (result.unmet.length) process.exitCode = 1;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main().catch(e => {console.error(e.message); process.exitCode = 2;});
