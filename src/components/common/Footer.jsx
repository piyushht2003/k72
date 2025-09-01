import React from 'react'

const Footer = () => {
  return (
    <div className='flex flex-col justify-between overflow-hidden min-h-[40vh] lg:h-[80vh] w-full bg-black text-white'>
      <div className='h-full w-full'>
      <div className='h-full w-full lg:flex justify-between p-2 gap-4'>
        <div className='h-full flex justify-between gap-2 lg:gap-10 items-start'>
          <div className=' hover:border-[#D3FD50] uppercase'>
            <h2 className='border-2 rounded-full px-6  lg:px-8 lg:leading-18 lg:text-[5vw]  text-3xl text-center hover:text-[#D3FD50] font-[font2] pt-2 '>Fb</h2>
        </div>
        <div className=' hover:border-[#D3FD50]  uppercase'>
            <h2 className='border-2 rounded-full px-6  lg:px-8 lg:leading-18 lg:text-[5vw]  text-3xl hover:text-[#D3FD50] text-center font-[font2] pt-2 '>ig</h2>
        </div>
        <div className=' hover:border-[#D3FD50]  uppercase'>
            <h2 className='border-2 rounded-full px-6  lg:px-8 lg:leading-18 lg:text-[5vw]  text-3xl text-center hover:text-[#D3FD50] font-[font2] pt-2 '>in</h2>
        </div>
        <div className=' hover:border-[#D3FD50]  uppercase'>
            <h2 className='border-2 rounded-full px-6  lg:px-8 lg:leading-18 lg:text-[5vw]  text-3xl text-center hover:text-[#D3FD50] font-[font2] pt-2 '>be</h2>
        </div>
        </div>
        <div className='mt-40 lg:mt-0'>
          <div className='border-2 hover:border-[#D3FD50] border-white flex rounded-full px-5 leading-15 items-center justify-center pt-1.5 uppercase'>
            <h2 className='lg:text-[5vw] text-5xl text-center hover:text-[#D3FD50] font-[font2] pt-1 '>Contact</h2>
        </div>
        </div>
      </div>
      </div>
      <div className='p-2'>
        <div className='h-full w-full lg:flex lg:items-center lg:justify-between text-center lg:text-center gap-4'>
          <h2 className='font-[font2] lg:text-xl text-sm uppercase'>Montereal_time</h2>
        <div className=' flex justify-start text-left uppercase p-2 gap-10'>
          <div className='lg:flex gap-6'>
            <h2 className='font-[font2] hover:text-[#D3FD50] text-xs lg:text-sm'>Politique de confidentialité</h2>
            <h2 className='font-[font2] hover:text-[#D3FD50] text-xs lg:text-sm'>Avis de confidentialité</h2>
            <h2 className='font-[font2] hover:text-[#D3FD50] text-xs lg:text-sm'>Rapport éthique</h2>
            <h2 className='font-[font2] hover:text-[#D3FD50] text-xs lg:text-sm'>options de consentemente</h2>
          </div>
        </div>
        <h2 className='font-[font2] lg:text-xl text-sm uppercase'>Retour en haut</h2>
        </div>
      </div>
    </div>
  )
}

export default Footer
