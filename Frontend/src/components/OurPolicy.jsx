import React from 'react'
import { logos } from '../assets/assets'

const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-6 text-sx sm:text-sm md:text-base bg-[#F5F0E6] text-black'>
      
        <div>
            <img src={logos.returnpolicy} className='w-12 m-auto mb-5' alt="" />
            <p className='font-semibold'>Easy Exchange Policy</p>
            <p className='text-black'>We Offer hassle free exchange policy</p>
        </div>
        <div>
            <img src={logos.quality} className='w-12 m-auto mb-5' alt="" />
            <p className='font-semibold'>7 Days Return Policy</p>
            <p className='text-black'>We Provide 7 days Free return policy</p>
        </div>
        <div>
            <img src={logos.services} className='w-12 m-auto mb-5' alt="" />
            <p className='font-semibold'>Best Customer Support</p>
            <p className='text-black'>We Provide 24/7 Customer Support</p>
        </div>

    </div>
  )
}

export default OurPolicy
