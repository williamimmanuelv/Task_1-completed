// import second_image_sec from '/second_image_sec.jpg';
import third_image_section from '../../assets/third_image_section.jpg'
import fourth_image_sec from '../../assets/fourth_image_sec.jpg'
// import fifth_image_sec from '/fifth_image_sec.jpg'
import sixth_image_sec from '../../assets/sixth_image_sec.jpg'
import seventh_image_sec from '../../assets/seventh_image_sec.jpg'

import eigth_image_sec from '../../assets/eigth_image_sec.jpg'
import New from './New'



import './Homepage.css'
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.min.js';
// import Navbar from './Navbar';
// import MultiImage_below_feature from './MultiImage_below_feature';
// import MultiImage_1 from './MultiImage_1';
// import MultiImage_top from './MultiImage_top';
// import MultiImage_2_from_last from './MultiImage_2_from_last';
// import MultiImage_2_from_top from './MultiImage_2_from_top'
// import OverlayCupon from './OverlayCupon';

import ImageDis from './ImageDis';
import Grid_3 from './Grid_3';
import Grid_1 from './Grid_1';
import Grid_2 from './Grid_2';
import Black from './Black';
import Grid_5 from './Grid_5';
import Last_part from './Last_part';
import Image_sec_1 from './Image_sec_1';
import First_text from './First_text'


function Homepage() {
  return (
    <>
      {/* <Navbar /> */}
      <New />
      <ImageDis />
      <Image_sec_1/>
      <First_text/>

      {/* <MultiImage_below_feature/> */}
      <Grid_5 sliderId={1} />

      <img src={third_image_section} className="third_image_sec" />

      <div className='first-text-sec' >
        <h2 className='text1'>Explore Our Premium Categories</h2>
        <h5 className='text1_2'> A handpicked selection of premium projects, plots, and homes </h5>
      </div>
      {/* <MultiImage_2_from_top/> */}
      <Grid_2 sliderId={2} />

      <div className='first-text-sec' >
        <img src={fourth_image_sec} className="third_image_secc" alt="logo" />
      </div>

      {/* <OverlayCupon/> */}
      <Black />


      <img src={sixth_image_sec} className="third_image_sec" alt="logo" />

      <div className='first-text-sec' >
        <h2 className='text1'>Best Investment Properties</h2>
      </div>

      {/* <MultiImage_top /> */}

      <Grid_3 sliderId={3} />
      <div className='first-text-sec' >
        <img src={seventh_image_sec} className="third_image_secc" alt="logo" /></div>
      <div className='first-text-sec' >
        <h2 className='text1'>Recommended for You</h2>
      </div>
      {/* <MultiImage_2_from_last/> */}
      <Grid_1 sliderId={4} />

      <img src={eigth_image_sec} className="third_image_sec" alt="logo" />
      <div className='first-text-sec' >
        <h2 className='text1'>Discover Verified Properties Near You</h2>
      </div>
      {/* <MultiImage_1 /> */}
      <Grid_1 sliderId={5} />
      <Last_part />
    </>
  )
}

export default Homepage;
