export function posterContrast(a:string,b:string){
  const luminance=(color:string)=>{
    const [r,g,bl]=[1,3,5].map(i=>{
      const s=Number.parseInt(color.slice(i,i+2),16)/255
      return s<=.04045?s/12.92:((s+.055)/1.055)**2.4
    })
    return r*.2126+g*.7152+bl*.0722
  }
  const [lite,dark]=[luminance(a),luminance(b)].sort((x,y)=>y-x)
  return (lite+.05)/(dark+.05)
}
