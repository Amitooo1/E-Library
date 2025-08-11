import React from 'react'
import list from '../list.json'
import Cards from './Cards'
import { Link } from 'react-router-dom';
function Course() {
  console.log(list);
  return (
    <>
      <div className='max-w-screen-2xl container mx-auto px-4 md:px-20 pt-20'>
  <div className='mt-14 items-center justify-center text-center'>
    <h1 className='text-2xl font-semibold md:text-4xl'>
            We're delighted to have you {" "} <span className='text-pink-500'> here!</span>
          </h1>
          <p className='mt-12'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not 
            only five centuries, 
          </p>
          <Link to="/">
            <button className='bg-pink-500 text-white px-6 p-2  rounded-md hover:bg-pink-700 duration-300'> Back</button>
        
          </Link>
          </div>
        <div className='mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'>
          {
            list.map((item)=>(
              <Cards key={item.id} item={item} />
            ))
          }
        </div>
      </div>
    </>
  )
}

export default Course