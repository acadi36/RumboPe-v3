export type Point2 = {x:number;z:number}
export type WalkBounds = {minX:number;maxX:number;minZ:number;maxZ:number}
export type Pose = Point2 & {yaw:number;pitch:number}
type Intent = {forward:number;side:number}
const radius=.19

export function canWalk(p:Point2,bounds:WalkBounds,obstacles:readonly WalkBounds[]){
  if(p.x<bounds.minX+radius||p.x>bounds.maxX-radius||p.z<bounds.minZ+radius||p.z>bounds.maxZ-radius)return false
  return !obstacles.some(o=>p.x>o.minX-radius&&p.x<o.maxX+radius&&p.z>o.minZ-radius&&p.z<o.maxZ+radius)
}
export function stepWalk(pose:Pose,intent:Intent,distance:number,bounds:WalkBounds,obstacles:readonly WalkBounds[]){
  const {forward,side}=intent
  const scale=distance/Math.max(1,Math.hypot(forward,side))
  const x=((side*Math.cos(pose.yaw))-(forward*Math.sin(pose.yaw)))*scale
  const z=((-forward*Math.cos(pose.yaw))-(side*Math.sin(pose.yaw)))*scale
  // Resolve each axis on its own so the player can slide along walls.
  const steps=Math.max(1,Math.ceil(Math.hypot(x,z)/.09))
  let next={...pose}
  for(let i=0;i<steps;i++){
    const a={...next,x:next.x+x/steps}
    if(canWalk(a,bounds,obstacles))next=a
    const b={...next,z:next.z+z/steps}
    if(canWalk(b,bounds,obstacles))next=b
  }
  return next
}
export function nearStation(p:Point2,station:readonly [number,number,number],reach=1.82){
  return Math.hypot(station[0]-p.x,station[2]-p.z)<=reach
}
export function yawTo(p:Point2,t:readonly [number,number,number]){
  return Math.atan2(p.x-t[0],p.z-t[2])
}
export function accessPoint(target:readonly [number,number,number],bounds:WalkBounds,obstacles:readonly WalkBounds[]){
  for(const r of [.55,.9,1.25,1.6,1.8]){
    for(const [x,z] of [[0,1],[1,0],[-1,0],[.71,.71],[-.71,.71],[0,-1],[.71,-.71],[-.71,-.71]]){
      const p={x:target[0]+x*r,z:target[2]+z*r}
      if(canWalk(p,bounds,obstacles))return p
    }
  }
  return undefined
}
