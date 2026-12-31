import assert from 'node:assert/strict';
import {foldGeometry} from '../dist/vendor/grabfold-0.2.0/geometry.js';
const input={spine:'left',width:900,height:600,progress:.35};
const top=foldGeometry({...input,grabY:70,lift:100});
const bottom=foldGeometry({...input,grabY:530,lift:-100});
assert.notDeepEqual(top.crease,bottom.crease);
const a=foldGeometry({...input,grabY:120,lift:0});
const b=foldGeometry({...input,grabY:120,lift:220});
assert.notDeepEqual(a.crease.normal,b.crease.normal);
for(const grabY of [0,30,300,570,600])for(const lift of [-300,0,300])for(const progress of [.05,.2,.5,.8,.95]){
 const f=foldGeometry({...input,grabY,lift,progress});
 for(const polygon of [f.leaf,f.uncovered,f.flap])for(const p of polygon)assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y));
 assert.ok(Number.isFinite(f.place.angle));
}
console.log('Grabfold real fold geometry: top/bottom origins, live vertical drag and finite folds: passed.');

const {view,firstPosition,lastPosition}=await import('../dist/vendor/grabfold-0.2.0/model.js');
const shape={sheets:11,covers:'none'};
assert.equal(firstPosition('single',shape),-1);assert.equal(lastPosition('single',shape),9);
for(let index=0;index<11;index++)assert.equal(view(index-1,'single',shape).right.sheet,index);
console.log('All eleven photo indices map correctly to Grabfold positions: passed.');
