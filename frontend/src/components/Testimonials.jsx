import React from 'react'
import { assets, testimonialsData } from '../assets/assets'

const Testimonials = () => {
  return (
    <div className='flex flex-col items-center justify-center my-24 py-16 bg-[#faf7f2]'>

      <h1 className='text-4xl font-semibold mb-2 text-center'>
        Customer testimonials
      </h1>

      <p className='text-gray-500 mb-16 text-center'>
        What Our Users Are Saying
      </p>

      <div className='flex flex-col md:flex-row gap-10 max-w-6xl mx-auto px-6'>
        {testimonialsData.map((testimonail, index) => (
          <div
            key={index}
            className=' p-10 rounded-xl shadow-md border w-80 text-center hover:scale-[1.03] transition-all duration-300'
          >
            <div className='flex flex-col items-center'>

              <img
                src={testimonail.image}
                alt=""
                className='rounded-full w-16 mb-4'
              />

              <h2 className='text-lg font-semibold'>
                {testimonail.name}
              </h2>

              <p className='text-gray-500 text-sm mb-4'>
                {testimonail.role}
              </p>

              <div className='flex gap-1 mb-4'>
                {Array(testimonail.stars).fill().map((_, index) => (
                  <img
                    key={index}
                    src={assets.rating_star}
                    alt=""
                    className='w-4'
                  />
                ))}
              </div>

              <p className='text-sm text-gray-600 leading-relaxed'>
                {testimonail.text}
              </p>

            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Testimonials
