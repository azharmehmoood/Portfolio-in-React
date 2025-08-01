import React from 'react'
import myPort from '../assets/Contact.jpg'
import myPort1 from '../assets/pic2.webp'

function Portflio() {
  return (
    <>
  
    <div className='bg-dblue  px-10 py-10 md:px-20 md:py-20'>
    <h1 className='text-white font-sans font-bold text-3xl sm:text-4xl md:text-5xl flex justify-center pb-10 '>Portfolio</h1>
<div className='grid grid-cols-1 md:grid-cols-2 gap-4 '>
    <div className='relative'>
<img className='h-full object-contain ' src={myPort} alt="Portfolio"/>
<div className='absolute bg-black/50 text-white h-30   w-[100%] p-3 bottom-0 flex flex-col justify-center items-center '><h1 className='font-bold'>Heading</h1><p className='text-sm'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptatibus doloremque .</p>
<a href='https://www.google.co.uk/' target='blank'>
<button className="text-white bg-blue-600 rounded-full  px-1 py-1  max-w-28  ">visit site</button>
</a></div>
</div>



<div className='relative'>
<img className='h-full object-contain ' src={myPort1} alt="Portfolio"/>
<div className='absolute bg-black/50 text-white  h-30  w-[100%] p-3 bottom-0 flex flex-col justify-center items-center '><h1 className='font-bold'>Heading</h1><p className='text-sm'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptatibus doloremque </p>
<a href='https://www.google.co.uk/' target='blank'>
<button className="text-white bg-blue-600 rounded-full  px-1 py-1  max-w-28  ">visit site</button>
</a></div>
</div>

</div>
</div>
  </>
      )
}

export default Portflio    

























