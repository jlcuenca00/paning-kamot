export const clamp=(value,min=0,max=1)=>Math.max(min,Math.min(max,value));
export const mix=(a,b,t)=>a+(b-a)*t;
export const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};

// Continuous cardinal interpolation: camera speed no longer stops and restarts at each photo.
const cardinal=(a,b,c,d,t)=>{const t2=t*t,t3=t2*t;return .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3);};
export const damp=(current,target,deltaMs)=>mix(current,target,1-Math.exp(-Math.max(0,deltaMs)/145));
export function cameraAt(step,points,gap){
 const position=clamp(step,0,points.length-1);
 const index=Math.min(points.length-1,Math.floor(position)),t=position-index;
 const a=points[Math.max(0,index-1)],b=points[index],c=points[Math.min(points.length-1,index+1)],d=points[Math.min(points.length-1,index+2)];
 return {x:cardinal(a.x,b.x,c.x,d.x,t),y:cardinal(a.y,b.y,c.y,d.y,t),z:position*gap,index,t};
}
export function gridLayout(count,width,height){
 const columns=width<700?2:4;
 const rows=Math.ceil(count/columns);
 const contentWidth=Math.min(width*.88,1700);
 const contentHeight=height*(width<700?.79:.78);
 const cellWidth=contentWidth/columns,cellHeight=contentHeight/rows;
 return Array.from({length:count},(_,index)=>{
  const row=Math.floor(index/columns),col=index%columns;
  const rowCount=Math.min(columns,count-row*columns);
  return {x:(col-(rowCount-1)/2)*cellWidth,y:(row-(rows-1)/2)*cellHeight,width:cellWidth*.84,height:cellHeight*.80};
 });
}
export function planeAt(index,camera,points,gap){
 const z=camera.z-index*gap;
 // Reveal the next photograph later; keep the current one opaque as it moves past focus.
 const far=smooth((z+gap*.76)/(gap*.63));
 const passed=1-smooth((z-240)/420);
 return {x:points[index].x-camera.x,y:points[index].y-camera.y,z,opacity:far*passed,rotation:clamp((index-camera.z/gap)*3,-6,6)};
}

// Slow through the viewing region without a zero-speed plateau anywhere on the route.
export function focusPosition(step,last){
 const position=clamp(step,0,last);
 return position-.65*Math.sin(position*Math.PI*2)/(Math.PI*2);
}
export const FINALE_DURATION=3950;
export function finalBump(elapsed){
 if(elapsed<0||elapsed>560)return 0;
 const t=elapsed/560;
 return Math.sin(t*Math.PI*2)*Math.exp(-3.6*t)*.025;
}
export function finaleAt(elapsed){
 if(elapsed<0)return {bump:0,flash:0,fade:0,overview:0};
 // Bump and flash share the same onset and peak; dissolve only after both settle.
 const flash=elapsed<95?.22*smooth(elapsed/95):.22*(1-smooth((elapsed-95)/385));
 return {bump:finalBump(elapsed),flash,fade:0,overview:clamp((elapsed-2500)/1450)};
}

const smoother=t=>{t=clamp(t);return t*t*t*(t*(t*6-15)+10);};
// The final print stays visible as it shrinks into its own contact-sheet slot.
// Other prints join in a short, ordered wave, already near their final scale.
export function galleryPose(index,last,slot,size,pose,progress,order=0){
 const gridScale=Math.min(slot.width/size.width,slot.height/size.height);
 if(index===last){
  const t=smoother(progress);
  return {x:mix(pose.x,slot.x,t),y:mix(pose.y,slot.y,t),z:mix(pose.z,0,t),scale:mix(1,gridScale,t),opacity:1,rotation:mix(pose.rotation,0,t)};
 }
 const delay=.08+order*.018,t=smoother((progress-delay)/(1-delay));
 return {x:mix(slot.x*.90,slot.x,t),y:mix(slot.y*.90+Math.min(28,slot.height*.2),slot.y,t),z:mix(-180,0,t),scale:mix(gridScale*.92,gridScale,t),opacity:t,rotation:(index%2?1:-1)*1.8*(1-t)};
}
