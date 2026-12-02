import {describe,expect,it} from 'vitest'
import {games} from '../lib/engine'
import {fieldPoint,missions} from '../lib/missions'
import {fieldCampaign} from '../lib/field-campaign'
import {roomWalkAreas,roomWalkBounds} from '../lib/room-world'
import {accessPoint,canWalk,nearStation,stepWalk,yawTo,type Point2} from '../lib/walker'

describe('physical navigation and campaign routes',()=>{
  it('blocks the room boundary and furniture, but walks and strafes',()=>{
    const spawn={x:0,z:2.5,yaw:0,pitch:0}
    const right=stepWalk(spawn,{forward:0,side:1},.5,roomWalkBounds,[])
    expect(right.x).toBeCloseTo(.5)
    const straight=stepWalk(spawn,{forward:1,side:0},14,roomWalkBounds,[{minX:-.4,maxX:.4,minZ:.9,maxZ:1.1}])
    expect(straight.z).toBeGreaterThan(1.2)
    const edge=stepWalk(spawn,{forward:-1,side:0},10,roomWalkBounds,[])
    expect(edge.z).toBeLessThan(roomWalkBounds.maxZ)
    expect(yawTo(spawn,[-2,1,0])).toBeGreaterThan(0)
  })
  it('all three stations in every room have a walkable connection from spawn',()=>{
    const unit=.16
    for(const {id} of games){
      const obstacles=roomWalkAreas[id]
      const targets=[...missions[id].stations.map(s=>s.point),fieldPoint]
      const cells:Point2[]=[{x:0,z:2.5}]
      const visited=new Set(['0,2.50'])
      expect(canWalk(cells[0],roomWalkBounds,obstacles)).toBe(true)
      for(let i=0;i<cells.length;i++){
        const {x,z}=cells[i]
        for(const [dx,dz] of [[unit,0],[-unit,0],[0,unit],[0,-unit]]){
          const p={x:x+dx,z:z+dz}
          const key=`${p.x.toFixed(2)},${p.z.toFixed(2)}`
          if(visited.has(key)||!canWalk(p,roomWalkBounds,obstacles))continue
          visited.add(key);cells.push(p)
        }
      }
      for(const t of targets){
        expect(accessPoint(t,roomWalkBounds,obstacles),id).toBeDefined()
        expect(cells.some(p=>nearStation(p,t)),id).toBe(true)
      }
    }
  })
  it('every registered route requires six tasks and ends at one of two distinct outcomes',()=>{
    for(const {id,signals} of games){
      const data=fieldCampaign[id]
      const steps=new Map(data.steps.map(s=>[s.id,s]))
      const ends=new Set<string>()
      const visited=new Set<string>()
      function search(stepId:string,prior:string[],station?:string){
        const detail=steps.get(stepId)!
        expect(detail,id).toBeDefined()
        expect(prior).not.toContain(stepId)
        expect(detail.station).not.toBe(station)
        visited.add(stepId)
        for(const choice of detail.choices){
          expect(choice.requiredTokens?.every(t=>detail.tokens?.some(a=>a.id===t))??true).toBe(true)
          if(choice.ending){
            expect(prior.length+1).toBe(6)
            expect(signals).toContain(data.outcomes[choice.ending].activity)
            ends.add(choice.ending)
          }else if(choice.next)search(choice.next,[...prior,stepId],detail.station)
        }
      }
      search(data.steps[0].id,[])
      expect(ends.size).toBe(2)
      expect(visited.size).toBe(8)
    }
  })
})
