'use client'
import {create} from 'zustand'
import {createJSONStorage,persist} from 'zustand/middleware'
import {newSession,type Session} from './engine'

export const useSession=create<{session:Session;patch:(patch:Partial<Session>)=>void;replace:(s:Session)=>void}>()(
  persist(set=>({session:newSession(),patch:patch=>set(state=>({session:{...state.session,...patch}})),replace:session=>set({session})}),{
    name:'rumbope-session',storage:createJSONStorage(()=>sessionStorage)
  })
)
export function clearSession(){
  useSession.getState().replace(newSession())
  useSession.persist.clearStorage()
}
