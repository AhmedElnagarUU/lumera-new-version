"use client"
import React from 'react'
import { useState } from 'react'

function RenderData({ node , index  }: { node: any , index?:number }) {
    
    if (!node) return null
    const { tag, text , children , meta , ...props} = node
      
    

    
    return (

        React.createElement(
            tag,
            { ...props   , key:index  , draggable:true } ,
            text,
            
            children && children?.map((child: any , index:number) => <RenderData node={child} key={index} />)
        )
    )
}

export default RenderData