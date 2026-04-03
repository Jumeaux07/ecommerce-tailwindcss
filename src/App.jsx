import logo from './assets/logos/logo.png'
import heroImage from './assets/heroimage.png'
import hm from './assets/logos/hm.png'
import laconste from './assets/logos/laconste.png'
import lebis from './assets/logos/levis.png'
import obey from './assets/logos/obey.png'
import sale from './assets/sale.png'
import amazone from './assets/logos/amazone.png'
import vectortitle from './assets/vectortitle.png'
import arrrival1 from './assets/arrivals/ar-1.png'
import arrrival2 from './assets/arrivals/ar-2.png'
import arrrival3 from './assets/arrivals/ar-3.png'
import yf1 from './assets/favorites/yf-1.png'
import yf2 from './assets/favorites/yf-2.png'
import arrowright from './assets/icons/arrow-right.svg'
import fb from './assets/socials/fb.png'
import ig from './assets/socials/insta.png'
import tw from './assets/socials/x.png'
import ln from './assets/socials/in.png'


export default function App() {
  return (
    <>
      <div className="w-full">
        {/* Navbar */}
        <div className="flex items-center justify-between h-15  mx-10 ">
          {/* Logo */}
          <div className="flex  items-center">
            <img src={logo} className="p-2" logo width={50} height={50} alt="" />
            <span className='font-black text-3xl ' >FASHION</span>
          </div>

          {/* Menu */}
          <div className="flex justify-between  uppercase">
            <div className='flex  items-center gap-2 mr-15' >
              <a href="">Catalogue</a>
              <a href="">Fashion</a>
              <a href="">Favorite</a>
              <a href="">Lifestyle</a>
            </div>
            {/* Boutton Singup */}
            <div className="h-10 w-20 cursor-pointer bg-black text-white text-center flex justify-center rounded-md items-center ">
              SINGUP
            </div>
          </div>
        </div>

        {/* Hero */}
        <div className="flex rounded-2xl  bg-[#F4F6F5]  justify-between h-160 px-15 pt-10 mx-10 ">
          <div className=' w-1/3'>
            <div className="relative bg-white w-70 h-20 transform -rotate-2 mb-2">
            </div>
            <span className='absolute font-black text-6xl ml-5 top-28 ' >LET'S</span>
            <div className="mb-2">
              <span className='font-black text-6xl ml-5  ' >EXPLORE</span>
            </div>

            <div className="relative bg-[#EBD96B] w-70 h-20 transform -rotate-2  mb-2">
            </div>
            <span className='absolute font-black text-6xl ml-5 top-68 ' >UNIQUE</span>

            <span className='font-black text-6xl ml-5 ' >CLOTHES.</span> <br />


            <div className='font-normal text-lg  mt-20' >Live for Influential and Innovative fashion!</div>
            {/* Boutton Shop now */}
            <div className="h-10 w-30 mt-7  cursor-pointer  hover:scale-105 bg-black text-white text-center flex justify-center rounded-md items-center ">
              SHOP NOW
            </div>
          </div>

          {/* HeroImage */}
          <div className=' '>
            <img src={heroImage} alt="Hero Image" className="w-full h-full object-cover" />
          </div>

        </div>


        {/* Partenaires */}
        <div className="w-full flex gap-3 justify-center items-center h-20 bg-[#EBD96B] my-10 ">
          <img src={hm} alt="Partner Logo" />
          <img src={laconste} alt="Partner Logo" />
          <img src={lebis} alt="Partner Logo" />
          <img src={obey} alt="Partner Logo" />
          <img src={amazone} alt="Partner Logo" />
        </div>

        {/* New arrival section */}

        <div className=" mx-10 flex">
          <img className='absolute ' src={vectortitle} alt="" />
          <h2 className="relative text-2xl font-black mb-5">NEW ARRIVALS</h2>
        </div>

        {/* Arrivals articles */}
        <div className="grid grid-cols-3 gap-10 mx-10 my-10 ">
          <div className="h-175 rounded-2xl  ">
            <img src={arrrival1} alt="New Arrival 1" />
            <h4 className='text-lg font-bold' >Hoodies & Sweetshirt</h4>
            <div className='flex justify-between'>
              <span>Explore Now!</span>
              <img src={arrowright} alt="Arrow Right" className='cursor-pointer' width={20} height={5} />
            </div>
          </div>

          <div className="h-175 rounded-2xl  ">
            <img src={arrrival2} alt="New Arrival 2" />
            <h4 className='text-lg font-bold' >Coats & Parkas</h4>
            <div className='flex justify-between'>
              <span>Explore Now!</span>
              <img src={arrowright} alt="Arrow Right" className='cursor-pointer' width={20} height={5} />
            </div>
          </div>

          <div className="h-175 rounded-2xl  ">
            <img src={arrrival3} alt="New Arrival 3" />
            <h4 className='text-lg font-bold' >Tees & T-Shirt</h4>
            <div className='flex justify-between'>
              <span>Explore Now!</span>
              <img src={arrowright} alt="Arrow Right" className='cursor-pointer' width={20} height={5} />
            </div>
          </div>

        </div>

        {/* PAYDAY section */}
        <div className='w-full grid grid-cols-2 h-150 bg-[#F9DF56]  my-10 '>
          <div>
            <img src={sale} alt="" width={613} />
          </div>
          <div className='grid grid-cols-1   ' >
            <div className='w-3/4 p-20' >
              <div className="relative bg-white w-70 h-20 transform -rotate-2 ">
              </div>
              <span className='absolute font-black text-6xl ml-5  top-445 ' >PAYDAY</span>
              <span className=' font-black text-6xl ml-5   ' >SALE NOW</span>
              <div className="font-medium text-2xl mt-10">
                Spend minimal $100 get 30% off
                voucher code for your next purchase
              </div>
              <div className="font-bold mt-10 text-2xl ">
                1 June - 10 June 2021
              </div>
              <div className="font-light text-2xl">
                *Terms & Conditions apply
              </div>
              {/* Boutton Shop now */}
              <div className="h-10 w-30  cursor-pointer mt-5  hover:scale-105 bg-black text-white text-center flex justify-center rounded-md items-center ">
                SHOP NOW
              </div>
            </div>
          </div>
        </div>

        {/* Favorites section */}

        <div className=" mx-10 flex">
          <img className='absolute ' src={vectortitle} alt="" />
          <h2 className="relative text-2xl font-black mb-5">Young's Favourite</h2>
        </div>

        {/* Arrivals articles */}
        <div className="grid grid-cols-2 gap-10 mx-10 my-10 ">
          <div className="h-175 rounded-2xl  ">
            <img src={yf1} alt="New Arrival 1" />
            <h4 className='text-lg font-bold' >Trending on instagram</h4>
            <div className='flex justify-between'>
              <span>Explore Now!</span>
              <img src={arrowright} alt="Arrow Right" className='cursor-pointer' width={20} height={5} />
            </div>
          </div>

          <div className="h-175 rounded-2xl">
            <img src={yf2} alt="New Arrival 2" />
            <h4 className='text-lg font-bold' >All Under $40</h4>
            <div className='flex justify-between'>
              <span>Explore Now!</span>
              <img src={arrowright} alt="Arrow Right" className='cursor-pointer' width={20} height={5} />
            </div>
          </div>
        </div>

        {/* Newsletter secteur */}
        <div className='w-full flex justify-center px-100 items-center h-150 bg-[#F9DF56]  mt-10 '>
          <div className="grid grid-cols-1 ">
            <h3 className='text-5xl font-black text-center text-white' >
              JOIN SHOPPING COMMUNITY TO GET MONTHLY PROMO
            </h3>
            <h3 className='text-xl font-light text-center text-white mt-5 ' >
              Type your email down below and be young wild generation
            </h3>
            <div className="w-full flex justify-between items-center rounded-lg bg-white h-20 p-3 mt-10">
              <input type="email" placeholder="Enter your email" className="w-2/3 h-full border-none focus:outline-none" />
              <div className="h-full w-40 rounded-lg flex justify-center items-center cursor-pointer bg-black ">
                <span className=' text-white' > SEND</span>
              </div>

            </div>
          </div>
        </div>


        {/* Footer */}
        <div className='w-full flex  px-20 py-20 items-center h-100 text-white bg-[#000000]  '>
          <div className="h-full w-70 mr-80">
            <div className=' grid grid-cols-1'>
              <span className='text-2xl font-black' >FASHION</span>
              <p className='font-light mt-4 text-gray-400'>Complete your style with awesome clothes from us.</p>
              <div className="flex mt-5">
                <img src={fb} alt="Facebook" className='mr-2 cursor-pointer' width={30} height={30} />
                <img src={ig} alt="Instagram" className='mr-2 cursor-pointer' width={30} height={30} />
                <img src={tw} alt="Twitter" className='mr-2 cursor-pointer' width={30} height={30} />
                <img src={ln} alt="LinkedIn" className='mr-2 cursor-pointer' width={30} height={30} />
              </div>
            </div>
          </div>

          <div className="h-full w-full">
            <div className="grid grid-cols-3">
              <div className='grid grid-cols-1 gap-3'>
                <span className='font-bold' >Company</span>
                <span className='font-light text-gray-400' >About</span>
                <span className='font-light text-gray-400' >Contact us</span>
                <span className='font-light text-gray-400' >Support</span>
                <span className='font-light text-gray-400' >Careers</span>
              </div>
              <div className='grid grid-cols-1 gap-3'>
                <span className='font-bold' >Quick Link</span>
                <span className='font-light text-gray-400' >Share Location</span>
                <span className='font-light text-gray-400' >Orders Tracking</span>
                <span className='font-light text-gray-400' >Size Guide</span>
                <span className='font-light text-gray-400' >FAQs</span>
              </div>
              <div className='grid grid-cols-1 gap-2'>
                <span className='font-  bold' >Legal</span>
                <span className='font-light text-gray-400' >Terms & conditions</span>
                <span className='font-light text-gray-400' >Privacy Policy</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}