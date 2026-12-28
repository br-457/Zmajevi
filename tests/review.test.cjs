'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
const lines = script.split('\n');
const elements = new Map();
const $ = id => {
  if (!elements.has(id)) elements.set(id, {checked:false, disabled:false, textContent:'', classList:{toggle(){}}});
  return elements.get(id);
};
let downloads = 0, validationCalls = 0, codeCalls = 0;
const ctx = vm.createContext({ $, validate(){validationCalls++;return '';}, download(){downloads++;},
  gcode(){codeCalls++;return 'mock';}, paths:[], num:id=>({bedW:256,bedH:256,margin:10,offX:0,offY:0,safeL:0,safeR:0,safeF:0,safeB:0}[id]),
  theme:'light', view:{s:1}, clamp:(v,min,max)=>Math.max(min,Math.min(max,v)), Math });
const extract = name => lines.find(line=>line.startsWith('function '+name+'('));
const handler = lines.find(line=>line.startsWith("$('exportG').onclick=")).split(";$('exportSvg').onclick=")[0];
vm.runInContext([extract('clearanceReviewActive'),extract('reachable'),extract('drawReach'),handler].join('\n'),ctx);
assert.ok(html.includes('id="clearanceReview"'));
$('clearanceReview').checked = true;
$('exportG').onclick();
assert.equal(downloads,0);
assert.equal(validationCalls,0);
assert.equal(codeCalls,0);
assert.ok(extract('refresh').includes("$('exportG').disabled=!!warning||review"));
assert.ok(extract('refresh').includes("textContent=review?t('Pregled risbe: G-code ni na voljo.')"));
const dashed=[];
ctx.canvas = { save(){},restore(){},fillRect(){},strokeRect(){},setLineDash(v){if(v.length)dashed.push(Array.from(v));} };
vm.runInContext("drawReach(canvas,([x,y])=>[x,256-y],{warning:'#a50'},256,256)",ctx);
assert.deepEqual(dashed,[[9,5]]);
console.log('PASS: review blocks G-code generation and export, adds a dashed design boundary.');
