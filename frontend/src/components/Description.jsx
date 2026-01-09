import React from 'react'
import { assets } from '../assets/assets'

const Description = () => {
  return (
    <div className='flex flex-col items-center justify-center my-24 p-6 max-w-6xl mx-auto'>
      
      <h1 className='text-4xl font-semibold mb-2 text-center'>
        Create AI Images
      </h1>
      <p className='text-gray-500 mb-12 text-center'>
        Turn Your Imagination into Visuals
      </p>

      <div className='flex flex-col md:flex-row gap-14 items-center'>
        
        <img
          src={assets.sample_img_1}
          alt=""
          className='w-96 rounded-xl shadow-lg'
        />

        <div className='max-w-xl'>
          <h2 className='text-3xl font-semibold mb-6 leading-tight'>
            Introducing the AI-Powered Text to Image Generator
          </h2>

          <p className='text-gray-600 mb-4 leading-relaxed'>
            Easily bring your ideas to life with our free AI image generator. Whether you need stunning visuals or unique imagery, our tool transforms your text into eye-catching images with just a few clicks. Imagine it, describe it, and watch it come to life instantly.
          </p>

          <p className='text-gray-600 leading-relaxed'>
            Simply type in a text prompt, and our cutting-edge AI will generate high-quality images in seconds.
            From product visuals to character designs and portraits, even concepts that don’t yet exist can be visualized effortlessly.
            Powered by advanced AI technology, the creative possibilities are limitless!
          </p>
        </div>

      </div>
    </div>
  )
}

export default Description
