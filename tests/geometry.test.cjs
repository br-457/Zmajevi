'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
const extract = name => script.split('\n').find(line => line.startsWith(`function ${name}(`));
const settings = { scale: 100, stretchX: 100, stretchY: 100, rotation: 0, posX: 50, posY: 60 };
let reads = 0;
let measures = 0;
const document = { createElement: () => ({ getContext: () => ({ measureText: text => {
  measures++; return { width: Array.from(text).reduce((a,c)=>a+c.codePointAt(0)%37+10,0)-(text.includes('AV')?3:0), actualBoundingBoxAscent: 190 };
} }) }) };
const ctx = vm.createContext({ num: id => { reads++; return settings[id]; }, document });
vm.runInContext([extract('bounds'),extract('transform'),extract('outlineMetrics')].join('\n'),ctx);
// Reference equations from v0.5.2; arithmetic and ordering must not change.
function referenceTransform(p) {
  let a=Infinity,b=Infinity,c=-Infinity,d=-Infinity;
  for(const line of p)for(const [x,y] of line){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y);}
  const cx=(a+c)/2,cy=(b+d)/2,s=settings.scale/100,sx=s*settings.stretchX/100,sy=s*settings.stretchY/100,angle=settings.rotation*Math.PI/180,cos=Math.cos(angle),sin=Math.sin(angle);
  return p.map(line=>line.map(([x,y])=>{x=(x-cx)*sx;y=(cy-y)*sy;return [settings.posX+x*cos-y*sin,settings.posY+x*sin+y*cos];}));
}
const cases=[{}, {rotation:45,scale:120,stretchX:75,stretchY:130,posX:-2.3,posY:42}, {rotation:-37,scale:0.1,stretchX:200,stretchY:35,posX:0,posY:0}];
const drawing=[Array.from({length:5000},(_,i)=>[Math.sin(i/30)*40,i/100]),[[0,0],[4,2],[8,0]]];
for(const c of cases){ Object.assign(settings,c); ctx.p=drawing; reads=0; const actual=vm.runInContext('transform(p)',ctx); assert.deepEqual(JSON.parse(JSON.stringify(actual)),referenceTransform(drawing)); assert.equal(reads,6); }
ctx.p=[];assert.equal(vm.runInContext('transform(p).length',ctx),0);
const m=vm.runInContext('outlineMetrics("Arial")',ctx);
const originalWidth=text=>Array.from(text).reduce((a,c)=>a+c.codePointAt(0)%37+10,0)-(text.includes('AV')?3:0);
for(let i=0;i<100;i++){ assert.equal(m.advance('A'),originalWidth('A')/190); assert.equal(m.advance('\t'),originalWidth('    ')/190); assert.equal(m.kerning('A','V'),(originalWidth('AV')-originalWidth('A')-originalWidth('V'))/190); assert.equal(m.kerning('A',' '),0); }
assert.equal(measures,5); // H, A, four spaces, AV, V: repeated widths are cached per layout.
console.log('PASS: identical transforms, six numeric reads per transform, cached font widths and unchanged kerning.');
