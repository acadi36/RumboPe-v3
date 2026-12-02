import type {Metadata} from 'next'
import './globals.css'

export const metadata: Metadata = {
  title:'RumboPe — No la adivines. Pruébala.',
  description:'Prueba cinco retos 2D y una misión 3D y explora tres caminos de estudio con su porqué. Proyecto del equipo JHANIC para HACK[CIS] UNI 2026.',
  icons:{icon:'/emoji/compass.png'}
}

export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="es-PE"><body>{children}</body></html>
}
