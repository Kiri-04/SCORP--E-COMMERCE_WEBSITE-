import React from 'react'
import { logos } from '../assets/assets'

const Footer = () => {
  return (
    <div className='mt-40'>

      <div className='grid grid-cols-1 sm:grid-cols-[3fr_1fr_1fr] gap-14 text-sm'>

        <div>
          <img
            src={logos.logoscorp1}
            alt="Scorp Logo"
            className='mb-5 w-36'
          />

          <p className='w-full md:w-2/3 text-black'>
            Scorp is built for men who dress with quiet confidence.
            Our linen shirts, tailored trousers and office wear are made from breathable, quality fabrics.
            Every piece is designed to look sharp and feel comfortable all day.
            Timeless style, made to last, delivered to your door.
          </p>
        </div>


        <div>
          <p className='text-xl font-medium mb-5 text-black'>
            COMPANY
          </p>

          <ul className='flex flex-col gap-2 text-black'>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div>
          <p className='text-xl font-medium mb-5 text-black'>
            GET IN TOUCH
          </p>

          <ul className='flex flex-col gap-2 text-black'>
            <li>+1-22-3672-82636</li>
            <li>contactus@gmail.com</li>
          </ul>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className='mt-10'>
        <hr className='border-gray-700' />

        <p className='py-5 text-sm text-center bg-white text-black'>
          Copyright © 2026 Scorp.com. All Rights Reserved.
        </p>
      </div>

    </div>
  )
}

export default Footer
