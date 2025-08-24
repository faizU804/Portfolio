import React from 'react'

const Page3 = () => {
  return (
    <div className='h-screen relative bg-white flex justify-center items-center'>
        <img className='absolute z-20' src="/src/assets/laptopimg2.png" alt="laptopTwo" />
       <video
         className="object-cover z-10 h-[55vh] w-[38vw]"
         preload="auto"
         autoPlay
         muted
         loop
         src="/src/assets/WhatsApp Video 2025-08-23 at 3.41.49 PM.mp4"
        //  controls
       ></video>
       <div className='h-0.5 w-3/5 z-0 top-[45%] bg-black absolute'></div>
       <div className='h-0.5 w-4/5 z-0 top-[55%] bg-black absolute'></div>
       <div className='h-0.5 w-full z-0 top-[65%] bg-black absolute'></div>
    </div>
  )
}

export default Page3