import {expect,it} from 'vitest'
import {checkCircuit,readCircuit} from '../lib/circuit'
import {reviewCare} from '../lib/care-scenarios'

it('accepts exactly the circuit arrangements matching each job',()=>{
  const solutions=Array.from({length:32},(_,mask)=>Array.from({length:5},(_,i)=>Boolean(mask&(1<<i))))
  const accepted=(round:number)=>solutions.filter(state=>checkCircuit(round,state)===null)
  expect(accepted(0)).toEqual([[true,true,false,true,false]])
  expect(accepted(1)).toEqual([[true,false,true,false,true]])
  expect(accepted(2)).toEqual([[true,true,false,true,true],[true,false,true,true,true]])
  expect(readCircuit([false,true,true,true,true])).toMatchObject({a:false,b:false,flow:false})
})

it('recognizes either helpful response and flags the unsafe selection independently',()=>{
  for(const round of [0,1]){
    for(const choice of [[0],[2],[0,2]])expect(reviewCare(round,choice)).toEqual({helpful:true,retry:false})
    expect(reviewCare(round,[1])).toEqual({helpful:false,retry:true})
    expect(reviewCare(round,[0,1])).toEqual({helpful:true,retry:true})
  }
})
