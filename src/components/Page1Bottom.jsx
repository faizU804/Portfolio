import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

const Page1Bottom = () => {


  useGSAP(function(){
    gsap.to('#banner img' ,{
      rotate:360,
      duration:3,
      repeat:-1,  
      ease:"linear"
    })
  })
  return (
    <div className='w-full absolute left-0 bottom-0 flex justify-between items-end p-10'>
        <div>
            <h2 className='font-[fz4] ml-7 text-3xl m-1 text-white'> BRAND DESIGN | WEBSITE DESIGN </h2>
            <h2 className='font-[fz1] ml-7 m-1 text-gray-600'> BESPOKE FREELANCE </h2>
        </div>
        <div id='banner'>
            <img className='mb-5' src="https://static.wixstatic.com/media/f1c650_ed71078001ef401889b71537cca76dc4~mv2.png/v1/fill/w_89,h_89,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/cssda-wotd-white.png" alt="" />
            <img src="https://static.wixstatic.com/media/f1c650_ed71078001ef401889b71537cca76dc4~mv2.png/v1/fill/w_89,h_89,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/cssda-wotd-white.png" alt="" />
        </div>
    </div>
  )
}

export default Page1Bottom