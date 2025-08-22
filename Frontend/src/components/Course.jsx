import React, { useEffect, useState } from 'react'

import Cards from './Cards'
import axios from 'axios'
import { Link } from 'react-router-dom';
function Course() {
  const [book,setBook]=useState([]);
  useEffect(()=>{
    const getBook=async()=>{
      try{
        const res=await axios.get("http://localhost:3000/book");
        console.log(res.data);
        setBook(res.data)
      }catch(error){
        console.log(error);
      }
    }
    getBook();
  },[])
  return (
    <>
      <div className='max-w-screen-2xl container mx-auto px-4 md:px-20 pt-20'>
  <div className='mt-14 items-center justify-center text-center'>
    <h1 className='text-2xl font-semibold md:text-4xl'>
            Welcome to the premium reads!!!
          </h1>
          <p className='mt-12 text-xl'>
            You’ve unlocked access to powerful books designed to challenge your thinking 
            and inspire progress. Welcome to your premium reading experience. 
          </p>
          <Link to="/">
            <button className='bg-pink-500 text-white px-6 p-2 mt-5 rounded-md hover:bg-pink-700 duration-300'> Back</button>
        
          </Link>
          </div>
        <div className='mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'>
          {
            book.map((item)=>(
              <Cards key={item.id} item={item} />
            ))
          }
        </div>
      </div>
    </>
  )
}

export default Course