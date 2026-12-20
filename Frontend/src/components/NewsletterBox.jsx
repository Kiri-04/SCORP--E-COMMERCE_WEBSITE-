import React from 'react'

const NewsletterBox = () => {

    const onSubmitHandler = (event) =>{
        event.PreventDefault();
    }

  return (
    <div className='text-center py-18'>
      <p className='text-2xl font-medium text-black'>Subscribe Now and get 20% off</p>
      <p className='text-black mt-3'>Subscribe for new arrivals, exclusive offers and 10% off your first order</p>
      <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'>
        <input className='w-full sm:flex-1 outline-none text-black bg-white' type="email" placeholder='Enter your email required' />
        <button type='submit' className='bg-red-500 text-black text-xs px-10 py-4'>Subscribe</button>
      </form>
    </div>
  )
}

export default NewsletterBox
