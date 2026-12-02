'use client'
import {create} from 'zustand'
import {createJSONStorage,persist} from 'zustand/middleware'
import {newSession,type Session} from './engine'

export const useSession=create<{session:Session;patch:(patch:Partial<Session>)=>void;replace:(s:Session)=>void}>()(
  persist(set=>({session:newSession(),patch:patch=>set(state=>({session:{...state.session,...patch}})),replace:session=>set({session})}),{
    name:'rumbope-session',storage:createJSONStorage(()=>sessionStorage),
    merge:(saved,current)=>{
      const previous=(saved as {session?:Omit<Partial<Session>,'inMind'>&{inMind?:string|string[]}}|undefined)?.session
      if(!previous)return current
      const choices=typeof previous.inMind==='string'?(previous.inMind?[previous.inMind]:[]):previous.inMind??[]
      return {...current,session:{...current.session,...previous,inMind:[...new Set(choices)].slice(0,3)}}
    }
  })
)
export function clearSession(){
  useSession.getState().replace(newSession())
  useSession.persist.clearStorage()
}
