import React from 'react'
import myImg from '../assets/pana.png'  
function About() {  
  return (
    <>
<div className=' px-20 py-20'>
<h1 className=' text-black font-sans font-bold text-3xl sm:text-4xl md:text-5xl flex justify-center pb-10 '>WHAT WE DO</h1>
<div className=' flex flex-col lg:flex-row'>
{/* <img  className='w-400 object-contain ml-20'  src={myImg} alt="About" /> */}
<img
  className="w-[60%] max-w-[300px] object-contain mx-auto md:ml-20 sm:w-[20%] md:w-[50%] lg:w-[80%]"
  src={myImg}
  alt="About"
/>
<div className='sm:px-20'>
<h1 className='text-3xl font-bold'>About Me</h1>
<p className=' sm:py-0 md:py-2 lg:py-5 overflow-hidden'>
   Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore dicta a commodi impedit iusto blanditiis ratione tempore sapiente odio, aut quae, deserunt nesciunt repellendus aspernatur quisquam veritatis animi voluptatibus. Ratione.
    </p>
    <button className='bg-dblue text-white rounded-full p-2 px-3 py-1 max-w-28 '>Contant Me</button>
    </div>
</div>
</div>
</>
  )
}

export default About
