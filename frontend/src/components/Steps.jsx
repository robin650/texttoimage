// import React from 'react'
// import { stepsData } from '../assets/assets'

// const Steps = () => {
//   return (
//     <div className='flex flex-col items-center justify-center my-32'>
//         <h1 className='text-3xl font-semibold mb-2 '>How It Works</h1>
//         <p className='text-lg text-gray-600 mb-8'>Transform words into images</p>
//         <div className='space-y-4 w-full max-w-3xl text-sm'>
//             {stepsData.map((item,index)=>(
//                 <div  className='flex items-center gap-4 p-5 px-8 bg-white/20 shadow-md border cursor-pointer hover:scale-[1.02] transition-all duration-300 rounded-lg' key={index}>
//                     <img width={40} src={item.icon} alt="" />
//                     <div  >
//                         <h2 className='text-xl font-medium '>{item.title}</h2>
//                         <p className='text-gray-500'>{item.description}</p>
//                     </div>
//                 </div>

//             ))}
//         </div>
//     </div>
//   )
// }

// export default Steps


import React from 'react'
import { stepsData } from '../assets/assets'

const Steps = () => {

  const handleClick = (title) => {
    if (title === 'Watch the Magic') {
      window.open(
        'https://youtu.be/9YrYDqhJdPw?si=x1-wj_Nc8zPDMDk5'
      )
    }
  }

  return (
    <div className='flex flex-col items-center justify-center my-32'>
      <h1 className='text-3xl font-semibold mb-2'>How It Works</h1>
      <p className='text-lg text-gray-600 mb-8'>
        Transform words into images
      </p>

      <div className='space-y-4 w-full max-w-3xl text-sm'>
        {stepsData.map((item, index) => (
          <div
            key={index}
            onClick={() => handleClick(item.title)}
            className={`flex items-center gap-4 p-5 px-8 bg-white/20 shadow-md border rounded-lg transition-all duration-300
              ${item.title === 'Watch the Magic' ? 'cursor-pointer hover:scale-[1.02]' : ''}`}
          >
            <img width={40} src={item.icon} alt="" />

            <div>
              <h2 className='text-xl font-medium'>
                {item.title}
              </h2>
              <p className='text-gray-500'>
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Steps
