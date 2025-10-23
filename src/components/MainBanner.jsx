import { assets } from "../assets/images/assets";
import { Link } from "react-router-dom";

const MainBanner = () => {
  return (
    <div className="relative">
      <img
        src={assets.main_banner_bg}
        alt="banner"
        className="w-full hidden md:block"
      />
      <img
        src={assets.main_banner_bg_sm}
        alt="small banner"
        className="w-full md:hidden"
      />

      <div className="absolute inset-0 flex flex-col items-center md:items-start justify-end md:justify-center pb-40 md:pb-0 px-4 md:pl-16 lg:pl-24 banner-line">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center md:text-left max-w-72 md:max-w-80 lg:max-w-190 leading-tight lg:leading-15 banner-content ">
          Buy Healthy, Stay Healthy with GreenGrocer Shopping!
        </h1>

        <div className="flex items-center mt-6 font-medium">
          <Link
            to={"/products"}
            className="group flex items-center gap-2 px-7 md:px-9 py-3  bg-primary hover:bg-primary-dull transition rounded text-white cursor-pointer shop-btn"
          >
            Shop now!
            <img
              src={assets.white_arrow_icon}
              alt="white-arrow"
              className="md:hidden transition group-focus:translate-x-1"
            />
          </Link>
          <Link
            to={"/products"}
            className="group hidden md:flex items-center gap-2 px-9 py-3 cursor-pointer explore-btn"
          >
            Explore deals!
            <img
              src={assets.black_arrow_icon}
              alt="black-arrow"
              className=" transition group-focus:translate-x-1 "
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainBanner;
