import React from 'react'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";


import list from "../../src/list.json"
import Cards from './Cards';

function Freebooks() {
    const filteredData= list.filter((data)=>data.category==="Free");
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
                <h1 className='font-bold text-xl pb-2 '>Free Books</h1>
                <p>All the below books are for free of cost you can read we believe youll come back again and again. We also have a subscription option for more intersting and knowledgable books which you can checkout after signup with us. </p>
            </div>
            <div className='mt-4'>
                
                <Slider {...settings}>
                    {filteredData.map((item)=>(
                        <Cards item={item} key={item.id} />
                    ))} 
                                
                </Slider>
            </div>
            
        </div>
        
    </>
  )
}

export default Freebooks