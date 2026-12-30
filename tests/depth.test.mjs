import assert from 'node:assert/strict';
import {cameraAt,planeAt,gridLayout,smooth,damp,focusPosition,finalBump,finaleAt,galleryPose} from '../dist/depth-math.mjs';
const points=Array.from({length:11},(_,i)=>({x:(i%2?1:-1)*700,y:i*13}));
const gap=1800;
// Every stop must show its photograph centered at natural scale, without perspective cropping.
for(let i=0;i<points.length;i++){
 const camera=cameraAt(i,points,gap),plane=planeAt(i,camera,points,gap);
 assert.equal(plane.x,0);assert.equal(plane.y,0);assert.equal(plane.z,0);assert.equal(plane.opacity,1);assert.equal(plane.rotation,0);

}
// Traversal remains monotonic and bounded even at oversized inputs.
assert.equal(cameraAt(-100,points,gap).z,0);
assert.equal(cameraAt(100,points,gap).z,10*gap);
let previous=-1;
for(let step=0;step<=10;step+=.01){const pose=cameraAt(step,points,gap);assert.ok(pose.z>=previous);previous=pose.z;}
// Motion begins with the first scroll increment; there is no frozen intro or per-photo dead zone.
assert.ok(cameraAt(.01,points,gap).z>0);
assert.ok(cameraAt(.15,points,gap).z>cameraAt(.10,points,gap).z);
for(let i=1;i<10;i++){
 const a=cameraAt(i-.000001,points,gap),b=cameraAt(i+.000001,points,gap);
 assert.ok(Math.abs(a.x-b.x)<.1&&Math.abs(a.y-b.y)<.1&&Math.abs(a.z-b.z)<.1);
}
// Time-based easing must converge equally at 60 Hz and 120 Hz.
let at60=0,at120=0;
for(let i=0;i<60;i++)at60=damp(at60,5,1000/60);
for(let i=0;i<120;i++)at120=damp(at120,5,1000/120);
assert.ok(Math.abs(at60-at120)<1e-10);
// All eleven thumbnails fit the viewport and each other on both narrow and wide screens.
for(const [width,height] of [[390,844],[1363,936],[1920,1080]]){
 const slots=gridLayout(11,width,height);assert.equal(slots.length,11);
 for(const slot of slots){assert.ok(Math.abs(slot.x)+slot.width/2<width/2);assert.ok(Math.abs(slot.y)+slot.height/2<height/2);}
 for(let i=0;i<slots.length;i++)for(let j=i+1;j<slots.length;j++){
  const a=slots[i],b=slots[j];
  assert.ok(Math.abs(a.x-b.x)>=(a.width+b.width)/2||Math.abs(a.y-b.y)>=(a.height+b.height)/2);
 }
}
assert.equal(smooth(-2),0);assert.equal(smooth(4),1);
console.log('Depth route, eleven centered stops, continuous travel, frame-independent easing, camera bounds and eleven-image desktop/mobile overview: passed.');

// The viewing region is slower, never frozen: every small scroll advances the camera.
let lastPosition=-1;
for(let input=0;input<=10;input+=.001){
 const focus=focusPosition(input,10);assert.ok(focus>lastPosition);assert.ok(focus<=10);lastPosition=focus;
 if(input<9.999)assert.ok(focusPosition(input+.001,10)-focus>.00034);
}
for(let i=1;i<10;i++){
 const before=cameraAt(focusPosition(i-.2,10),points,1600),after=cameraAt(focusPosition(i+.2,10),points,1600);
 assert.ok(after.z>before.z);
 assert.equal(planeAt(i,before,points,1600).opacity,1);
 assert.equal(planeAt(i,after,points,1600).opacity,1);
 // The next image stays hidden throughout the full viewing region.
 assert.equal(planeAt(i+1,after,points,1600).opacity,0);
}
// Bump and white flash begin together, then clear before the photo dissolves.
assert.equal(finalBump(-1),0);assert.equal(finalBump(0),0);assert.equal(finalBump(561),0);
for(let elapsed=0;elapsed<=560;elapsed+=5)assert.ok(Math.abs(finalBump(elapsed))<=.025);
for(const elapsed of [1,16,50,95]){assert.ok(finaleAt(elapsed).bump>0);assert.ok(finaleAt(elapsed).flash>0);}
assert.equal(finaleAt(95).flash,.22);assert.equal(finaleAt(480).flash,0);
assert.equal(finaleAt(2499).fade,0);assert.equal(finaleAt(3950).fade,0);
assert.equal(finaleAt(2499).overview,0);assert.ok(finaleAt(3100).overview>0);assert.equal(finaleAt(3950).overview,1);
console.log('Continuous viewing and simultaneous final cue with a 2.5-second hold: passed.');

// The last print never blinks out; all prints land at exact fitted grid positions.
const slots=gridLayout(11,1363,936),size={width:960,height:640},pose={x:0,y:0,z:0,opacity:1,rotation:0};
for(let progress=0;progress<=1;progress+=.01){
 const last=galleryPose(10,10,slots[10],size,pose,progress,0);assert.equal(last.opacity,1);assert.ok(last.scale>0&&last.scale<=1);
}
for(let index=0;index<11;index++){
 const end=galleryPose(index,10,slots[index],size,pose,1,index);
 assert.equal(end.x,slots[index].x);assert.equal(end.y,slots[index].y);assert.equal(end.z,0);assert.equal(end.opacity,1);assert.ok(Math.abs(end.rotation)<1e-10);
 assert.ok(Math.abs(end.scale-Math.min(slots[index].width/size.width,slots[index].height/size.height))<1e-10);
 if(index!==10)assert.equal(galleryPose(index,10,slots[index],size,pose,0,index).opacity,0);
}
console.log('Continuous final-print morph and exact staggered contact-sheet landing: passed.');
