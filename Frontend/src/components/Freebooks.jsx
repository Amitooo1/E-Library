import React,{useState,useEffect} from 'react'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import axios from 'axios';
import Cards from './Cards';

function Freebooks() {
    
    const [book,setBook]=useState([]);
    useEffect(()=>{
        const getBook=async()=>{
        try{
            const res=await axios.get("http://localhost:3000/book");
            const dat=res.data.filter((data)=>data.category==="Free")
            setBook(dat);
        }catch(error){
            console.log(error);
        }
        }
        getBook();
    },[])
    //console.log(filteredData);
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToScroll: 2,
        slidesToShow: 4, // Default for large screens
        responsive: [
            {
            breakpoint: 1536, // 2xl screens
            settings: {
                slidesToShow: 4,
            },
            },
            {
            breakpoint: 1280, // xl screens
            settings: {
                slidesToShow: 3,
            },
            },
            {
            breakpoint: 1024, // lg screens
            settings: {
                slidesToShow: 2,
            },
            },
            {
            breakpoint: 768, // md screens
            settings: {
                slidesToShow: 1,
            },
            },
            {
            breakpoint: 480, // mobile
            settings: {
                slidesToShow: 1,
            },
            },
        ],
    };

    return (
    <>
        <div className='max-w-screen-2xl container mx-auto lg:px-20 px-6'>
            <div>
                <h1 className='font-bold text-2xl pb-2 pt-6'>Read Without Limits</h1>
                <p className='text-xl text-gray-700'>We’re sure you’ll keep coming back for more! Want even more insightful reads? 
                    Explore our premium collection available with a simple subscription after signup.
                </p>
            </div>
            <div className='mt-4'>
                
                <Slider {...settings}>
                    {book.map((item)=>(
                        <Cards item={item} key={item.id} />
                    ))} 
                                
                </Slider>
            </div>
            
        </div>
        
    </>
  )
}

export default Freebooks