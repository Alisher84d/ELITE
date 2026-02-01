import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import './slider.css'
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation } from 'swiper/modules';

export default function Slider() {
  return (
    <>
      <Swiper
        pagination={{
          type: 'fraction',
        }}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="mySwiper">
        <SwiperSlide>
            <div className='swiper-div'>
 <div className="div-card">
    <h3>Квартира в Санкт-Петербурге</h3>
    <a href="/">Подробнее</a>
 </div>
  <div className="div-card2">
    <h3>Квартира в Санкт-Петербурге</h3>
    <a href="/">Подробнее</a>
 </div></div>
        </SwiperSlide>
          <SwiperSlide>
            <div className='swiper-div'>
 <div className="div-card">
    <h3>Квартира в Санкт-Петербурге</h3>
    <a href="/">Подробнее</a>
 </div>
  <div className="div-card2">
    <h3>Квартира в Санкт-Петербурге</h3>
    <a href="/">Подробнее</a>
 </div></div>
        </SwiperSlide>
      </Swiper>
    </>
  );
}
