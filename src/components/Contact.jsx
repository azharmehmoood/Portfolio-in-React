import React from 'react'
import myContact from '../assets/rafiki.png';
function Contact() {
  return (
    <>
    <div className=''>
     <div className='bg-dblue  px-10 py-10 md:px-20 md:py-20'> 
     <h1 className='text-white font-sans font-bold text-3xl sm:text-4xl md:text-5xl flex justify-center '>Contact Us</h1>
     <div className=''>
     <div className='flex flex-col-reverse md:flex-row md:justify-center'>
 
     <div className="">
        
      <form className="  bg-transparent py-1 px-3">
        <div className="mb-6">
          <label className="block text-white text-lg mb-2">Full Name</label>
          <input
            type="text"
            className="w-full bg-transparent border-b border-white text-white outline-none py-2" />
        </div>
        <div className="mb-6">
          <label className="block text-white text-lg mb-2">E-mail</label>
          <input
            type="email"
            className="w-full bg-transparent border-b border-white text-white outline-none py-2"/>
        </div>
<div className="mb-6">
          <label className="block text-white text-lg mb-2">Message</label>
          <textarea
            className="w-full bg-transparent border-b border-white text-white outline-none py-2 resize-none"
    
            // rows="3"
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-white text-dblue rounded-full text-xs md:text-sm px-3 py-2 w-full md:w-80 transition duration-300 hover:bg-gray-100"
        >
          Contact Us
        </button>
      </form>
    </div>

    <div className=' flex justify-center md:flex md:justify-end'>

    <img className=" max-w-[60%] md:w-full md:max-w-[80%] md:h-auto md:object-contain " src={myContact} alt="Contact" />
    </div>
    </div>

     </div>
     </div>
     </div>
    </>
)}

export default Contact
