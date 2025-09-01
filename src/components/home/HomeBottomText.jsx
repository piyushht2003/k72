import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex items-center justify-center gap-4 '>
      <p className='absolute lg:w-[20vw] lg:text-start text-left w-66 lg:right-6 right-3 bottom-16 lg:bottom-36 font-[font1] lg:text-sm text-xs leading-4 p-2'>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.</p>
      <div className='rounded-full border-3 hover:border-[#D3FD50] uppercase hover:text-[#D3FD50] lg:text-[6.5vw] text-2xl px-2 lg:px-8 pt-1 lg:pt-6 leading-[4.5vw] mb-3 overflow-hidden'>
        <Link to='/projects'>Projets</Link>
      </div>
      <div className='rounded-full border-3 hover:border-[#D3FD50] uppercase hover:text-[#D3FD50] lg:text-[6.5vw] text-2xl px-2 lg:px-8 pt-1 lg:pt-6 leading-[4.5vw] mb-3 overflow-hidden'>
        <Link to='/agence'>agence</Link>
      </div>
    </div>
  )
}

export default HomeBottomText
