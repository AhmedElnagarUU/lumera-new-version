"use client"
import { MousePointer2, Image, Type, Box, Layers } from 'lucide-react';
function SidparComponent() {
    const handelDragStart = (e:React.DragEvent<HTMLDivElement> , tag:string) =>{
        e.dataTransfer.setData("tag" , tag)
        const node = e.currentTarget.cloneNode(true) as HTMLDivElement
        
        node.style.opacity ="1"
        node.style.position="absolute"
        node.style.top="-100px"
        node.style.left="-100px"

        document.body.appendChild(node)

        e.dataTransfer.setDragImage(node,0,0)


        setTimeout(()=>{
          document.body.removeChild(node)
        },0)
    }
    
    

    return (

<section className="bg-linear-to-b from-slate-900 to-slate-800 w-1/4 p-4 border-r border-slate-700/50 shadow-xl"> 
  <h1 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-2">
    <Layers className="w-6 h-6 text-blue-400" />
    Components
  </h1>

  <div className="space-y-3">
    <div 
      draggable
      onDragStart={(e) => handelDragStart(e, "header")}
      className="group flex items-center gap-3 px-4 py-3 rounded-lg bg-linear-to-r from-blue-600 to-blue-500 text-white cursor-move transition-all hover:shadow-lg hover:shadow-blue-500/50 hover:scale-105 active:scale-95"
    >
      <MousePointer2 className="w-5 h-5" />
      <span className="font-medium">Header</span>
    </div>

    <div 
      draggable 
      onDragStart={(e) => handelDragStart(e, "hero")} 
      className="group flex items-center gap-3 px-4 py-3 rounded-lg bg-linear-to-r from-emerald-600 to-emerald-500 text-white cursor-move transition-all hover:shadow-lg hover:shadow-emerald-500/50 hover:scale-105 active:scale-95"
    >
      <Image className="w-5 h-5" />
      <span className="font-medium">Hero</span>
    </div>

    <div 
      draggable 
      onDragStart={(e) => handelDragStart(e, "features")} 
      className="group flex items-center gap-3 px-4 py-3 rounded-lg bg-linear-to-r from-violet-600 to-violet-500 text-white cursor-move transition-all hover:shadow-lg hover:shadow-violet-500/50 hover:scale-105 active:scale-95"
    >
      <Type className="w-5 h-5" />
      <span className="font-medium">Features</span>
    </div>

    <div 
      draggable 
      onDragStart={(e) => handelDragStart(e, 'pricing')} 
      className="group flex items-center gap-3 px-4 py-3 rounded-lg bg-linear-to-r from-orange-600 to-orange-500 text-white cursor-move transition-all hover:shadow-lg hover:shadow-orange-500/50 hover:scale-105 active:scale-95"
    >
      <Box className="w-5 h-5" />
      <span className="font-medium">Pricing</span>
    </div>

    <div 
      draggable 
      onDragStart={(e) => handelDragStart(e, "testimonials")} 
      className="group flex items-center gap-3 px-4 py-3 rounded-lg bg-linear-to-r from-slate-700 to-slate-600 text-slate-100 cursor-move transition-all hover:shadow-lg hover:shadow-slate-500/50 hover:scale-105 active:scale-95"
    >
      <Layers className="w-5 h-5" />
      <span className="font-medium">Testimonials</span>
    </div>
  </div>
</section>
    )
}


export default SidparComponent


