import { assets, features } from "../assets/images/assets";

const BottomBanner = () => {
  return (
    <div className="relative mt-24" style={{ marginTop: 70 }}>
      <img
        src={assets.bottom_banner_image}
        alt="banner"
        className="w-full hidden md:block"
      />
      <img
        src={assets.bottom_banner_image_sm}
        alt="banner"
        className="w-full  md:hidden"
      />

      <div className="absolute inset-0 flex flex-col items-center md:items-end md:justify-center pt-16 md:pt-0 md:pr-24 features">
        <div
          style={{
            padding: 10,
          }}
        >
          <h1
            className="text-2xl md:text-3xl font-semibold text-primary mt-6"
            style={{ marginBottom: 20 }}
          >
            Why we are the Best?
          </h1>
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-2 mt-2 "
              style={{
                marginBottom: 10,
              }}
            >
              <img
                src={feature.icon}
                alt={feature.title}
                className="md:w-11 w-9"
              />
              <div style={{ marginBottom: 10 }}>
                <h3 className="text-lg md:text-xl font-semibold">
                  {feature.title}
                </h3>
                <p className="text-gray-500/70 text-xs md:text-sm">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BottomBanner;
