export function isForwardExit({dx,dy,width,elapsed,cancelled=false}){
 if(cancelled||dx>=-18||Math.abs(dx)<Math.abs(dy)*.75)return false;
 return -dx>=Math.max(35,width*.12)||(-dx/Math.max(1,elapsed)>.45);
}
export function onceEntrance(run){
 let played=false,players=[];
 return {
  start(){if(played)return false;played=true;players=run()||[];return true;},
  settle(){played=true;for(const player of players)player.cancel();players=[];},
  get played(){return played;}
 };
}
