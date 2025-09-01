import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
  return (
    <div className='font-[font1] mt-80 lg:text-[9.5vw] text-[11.5vw] text-center flex flex-col items-center justify-center leading-[0.9] lg:mt-3 uppercase'>
        <div>
            L'étincelle
        </div>
        <div className='flex justify-center  items-center gap-4'>
            qui 
            <div className='w-[16vw] h-[7vw] mb-3 overflow-hidden rounded-full'>
              <Video />
            </div>
            génère
        </div> 
        <div>
            la créativité
        </div>
      
    </div>
  )
}

export default HomeHeroText
