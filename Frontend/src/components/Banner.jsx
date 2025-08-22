import React from 'react'
import banner from '../../src/banner.jpg'


function Banner() {
  return (
    <>
        <div className='max-w-screen-2xl container mx-auto lg:px-20 px-6 flex flex-col lg:flex-row'>
            <div className='lg:order-1 order-2 w-full lg:w-1/2 mt-12 lg:mt-32'>
                <div className='space-y-12'>
                    <h1 className='text-4xl font-bold'>Instantly read free eBooks or subscribe for more power-packed content. <br /> <span className='text-pink-500'>"No ads. Just books."</span></h1>
                    <p className='text-xl'>
                        Discover a curated library of eBooks designed to help you learn, grow, and thrive.
                        Whether you're just exploring or ready to go deep, your reading journey starts here...
                    </p>
                    <label className="input w-full validator  dark:bg-slate-900">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                        >
                        <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                        </g>
                    </svg>
                    <input type="email" placeholder="Enter your e-mail to login" required />
                    </label>
                    <div className="validator-hint hidden">Enter valid email address</div>
                    
                    <button className="btn btn-secondary">Get started</button>
                    
                </div>
            </div>
            <div  className='order-1 lg:w-1/2 w-full'>
                <img src={banner} className='w-132 h-132  dark:bg-slate-900 dark:text-white' alt="" />
            </div>
        </div>
    </>
  )
}

export default Banner