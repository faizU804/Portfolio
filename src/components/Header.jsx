import React from 'react'
import { motion } from 'motion/react'
import 'remixicon/fonts/remixicon.css'
const Header = () => {
  return (
    <div className='fixed z-10 flex items-center justify-end w-full py-15 px-4 '>
        <motion.div
        whileTap={{
            scale:0.9
        }}
         className='bg-black rounded-2xl px-5 text-lg py-0.5  border-2 text-white hover:bg-gray-400 text-center'>Hire me
        </motion.div>
        <i className="ri-more-2-line text-2xl text-white ml-2 "></i>
    </div>
  )
}

export default Header