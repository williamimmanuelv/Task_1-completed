import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./Grid_5.css";
import img1 from "../../assets/grid_3/grid_3_1.jpg";
import img2 from "../../assets/grid_3/grid_3_2.jpg";
import img3 from "../../assets/grid_3/grid_3_3.jpg";
import img4 from "../../assets/grid_3/grid_3_4.jpg";


import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const properties = [
  { id: 1, image: img1, title: "Agricultural Land", offer: "10 - 20% off" },
  { id: 2, image: img2, title: "Residential Plot", offer: "10 - 20% off" },
  { id: 3, image: img3, title: "Serviced Apartment", offer: "10 - 20% off" },
  { id: 4, image: img4, title: "Beach View Land", offer: "10 - 20% off" },
  { id: 5, image: img1, title: "Agricultural Land", offer: "10 - 20% off" },
  { id: 6, image: img4, title: "Residential Plot", offer: "10 - 20% off" },
  { id: 7, image: img1, title: "Serviced Apartment", offer: "10 - 20% off" },
  { id: 8, image: img3, title: "Beach View Land", offer: "10 - 20% off" },


];

export default function Grid_5({ sliderId }) {
  const prevClass = `prev-${sliderId}`;
  const nextClass = `next-${sliderId}`;

  return (
    <div className="carousel-wrapper">

      <button className={`arrow left ${prevClass}`}>
        <FaChevronLeft size={20} />
      </button>

      <Swiper
        modules={[Navigation, Autoplay]}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        navigation={{
          prevEl: `.${prevClass}`,
          nextEl: `.${nextClass}`,
        }}
        spaceBetween={6}
        slidesPerView={4}
        breakpoints={{
          768: { slidesPerView: 2.2 },
          1024: { slidesPerView: 4},
        }}
      >
        {properties.map(item => (
          <SwiperSlide key={item.id}>
            <div className="card_1 hoverLift">
              <div className="imgBox3">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="contentCenterr">

                <p className="favm">{item.offer}</p>
                <h3 className="til">{item.title}</h3>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button className={`arrow right ${nextClass}`}>
        <FaChevronRight size={20} />
      </button>

    </div>
  );
}