"use client"
import SidparComponent from "@/modules/sidpar/components/SidparComponent"
import React, { useState } from "react";
import RenderData from "../editor-core/RenderData";
import elementData from "@/modules/data/elementData.json"
import {tagConfig} from "@/modules/elements/tagConfig" 
import { createGhostElement } from "@/utils/createGhostElement";
function EditorComponent() {
  const [item, setItem] = useState<any[]>([])
  const [dragindex, setDragIndex] = useState<number | null>(null)
  const handelEditorDrag = (e:React.DragEvent<HTMLDivElement>  , index:number  ,tag:string) =>{
    e.dataTransfer.setData("editor", "editor")
    setDragIndex(index)
    
    // Create a small ghost element
    
   


    createGhostElement(e,tag)
    
  
  }

  
    
  const [data, setData] = useState(elementData)
 
const moveItem= () =>{
  
}
const addElement= () =>{
  
}

const dropStrategy = {
  moveItem,
  addElement
}
  const handelOnDrop = (e: React.DragEvent<HTMLDivElement> , dropIndex?:number  , tag?:string) => {
    e.preventDefault()
    // if(any thing not from those becase i get error whrn the drage is wrrong get the basic text from broweser and say text is null property can not red it )
    if(e.dataTransfer.getData("editor")) {
    

      if(dropIndex === dragindex || dragindex === null || dropIndex === undefined){
        return
      }

      setItem( prev => {
        const copy = [...prev]
         const [movedItem] = copy.splice(dragindex,1)
         copy.splice(dropIndex,0,movedItem)
         return copy
        } )  
        setDragIndex(null)
    }

    else{
      const tag = e.dataTransfer.getData("tag")
      
      setItem((prev) => [...prev, tag])
    }
  }



  const renderItem = (tag:any , index:number) =>{
    const config = tagConfig[tag] ?? {tag:"div" , text:"Unknown" , className:"text-red-500"}
 
    return {
     ...config,
       draggable:true,
          onDrop: (e:any) => handelOnDrop(e,index , tag),
          onDragStart :(e:any) => handelEditorDrag(e, index, tag) ,
          onDragOver:(e :React.DragEvent<HTMLDivElement>) => e.preventDefault(),
          meta :{editable : true}
    }

    

  }
 


  return (
    <section className="flex min-h-screen">
      <div className="flex-1">
        <div className="min-h-screen bg-slate-950 text-slate-100 p-6 box-border">
          <h1 className="text-2xl font-semibold mb-4 text-center">
            Editor
          </h1>

          <div
            onDrop={(e) => handelOnDrop(e)}
            onDragOver={(e) => { e.preventDefault() }}
            className="bg-slate-900 min-h-[70vh] p-6 border-2 border-slate-800 rounded-lg border-dashed">
            {/* Editor content goes here */}
           {item.map((item, index) => <RenderData key={index} node={renderItem(item , index)} index={index} />)}
          </div>
        </div>
      </div>
      <SidparComponent />
    </section>
  );
}

export default EditorComponent;
 