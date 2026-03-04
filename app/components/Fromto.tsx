'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

export default function Fromto() {
    useGSAP(() => {
        gsap.fromTo('#green-box', {
            x:0,
            rotation: 0,
            borderRadius: '0%'
        },
    {
        x:250,
        rotation: 360,
        repeat: -1,
        yoyo: true,
        borderRadius: '100%',
        duration: 2,
        ease: 'bounce.out'
    })
    })
  return (
    <div className=''>
      <div className='w-60  text-black  flex items-center justify-center h-60 bg-white' id='green-box'>
        <div>grandparents</div>
      </div>
    </div>
  )
}
