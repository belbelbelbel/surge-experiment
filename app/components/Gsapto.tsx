'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

export default function Gsapto() {
    useGSAP(() => {
        gsap.to('#blue-box',{
            x:250,
            rotation:360,
            yoyo: true,
            repeat: -1,
            duration: 2,
            ease: 'elastic'
        })
    }, [])
  return (
    <div className=' bg-white w-full h-full justify-center items-center flex ' >
      <div className='w-50 h-50 flex justify-center items-center bg-blue-500 text-white rounded-xl' id='blue-box'>
        <div>blue gsap</div>
      </div>
    </div>
  )
}
