import React from 'react'

const Can = ({ selectFlavor, setSelectFlavor}) => {
  return (
    <div className='relative flex justify-center w-1/2'>
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-3xl z-0" />
        {console.log(selectFlavor)
        }

      <img src={selectFlavor.image} alt={selectFlavor.alt} className='w-65 z-1 relative' />
      <img src={selectFlavor.decoration[0].image} alt="strawberry image" className='w-40 absolute left-22 bottom-22 transform scale-x-[-1] rotate-[-20deg] z-2' />
      {/* decoration 1 */} 
      <img src={selectFlavor.decoration[1].image} alt="" className='w-40 absolute right-[114px] top-[-54px] transform rotate-70' />
      <img src={selectFlavor.decoration[2].image} alt="mint leaf image" className='w-30 absolute right-26 bottom-3' />
      {console.log(selectFlavor.decoration[0])}
    </div>

  )
}

export default Can
