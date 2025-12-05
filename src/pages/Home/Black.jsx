import React, { useState, useEffect } from "react";

import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import "./Black.css";

import img1 from "../../assets/black/Black_right_1.jpg";
import img2 from "../../assets/black/Black_right_2.jpg";
import img3 from "../../assets/black/Black_left.jpg";



const images = [img2,img1,img2,img2,img1,img2,
  // "black/Black_right_2.jpg",
  // "black/Black_right_1.jpg",
  // "black/Black_right_2.jpg",
  // "black/Black_right_1.jpg",
  // "black/Black_right_2.jpg",
];

export default function Black() {
  const [index, setIndex] = useState(0);

  const moveNext = () => {
    setIndex((prev) => (prev < images.length - 2 ? prev + 1 : 0));
  };

  const movePrev = () => {
    setIndex((prev) => (prev > 0 ? prev - 1 : images.length - 2));
  };

  useEffect(() => {
    const id = setInterval(moveNext, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="black-screen">

      <div className="title-section">
        <h2 className="title">Coupens Corner</h2>
      </div>

      <div className="content-area">

        <div className="left-section">
          <img src={img3} className="main-img" alt="Main" />
        </div>

        <div className="right-section">

          <button className="arrow-btn" onClick={movePrev}>
            
            <IoIosArrowUp size={24}/>
          </button>

          <div className="carousel-window">
            <div
              className="carousel-inner"
              style={{ transform: `translateY(-${index * 150}px)` }}
            >
              {images.map((src, i) => (
                <img key={i} src={src} className="carousel-img" alt="" />
              ))}
            </div>
          </div>

          <button className="arrow-btn" onClick={moveNext}>
            <IoIosArrowDown size={24}/>
            </button>

        </div>
      </div>
    </div>
  );
}