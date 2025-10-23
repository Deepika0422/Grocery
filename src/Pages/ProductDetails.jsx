import { useEffect, useState } from "react";
import { AppUseContext } from "../Context/AppContext";
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/images/assets";

const ProductDetails = () => {
  const { products, navigate, currency, addCart } = AppUseContext();
  const { id } = useParams();

  const [relatedProducts, setRelatedProducts] = useState([]);

  const product = products && products.find((item) => item._id === id);
  const [thumbnail, setThumbnail] = useState(product?.image[0]);
  useEffect(() => {
    if (products && products.length > 0 && product) {
      let productCopy = products.slice();
      productCopy = productCopy.filter(
        (item) => product.category === item.category
      );
      setRelatedProducts(productCopy.slice(0, 5));
    }
  }, [products, product]);

  useEffect(() => {
    setThumbnail(product?.image[0] ? product.image[0] : null);
  }, [product]);

  return (
    product && (
      <div className="mt-12 px-4 md:px-8 lg:px-16">
        <p>
          <Link to={"/"}>Home</Link> /<Link to={"/products"}> Products</Link> /
          <Link to={`/products/${product.category.toLowerCase()}`}>
            {" "}
            {product.category}
          </Link>{" "}
          /<span className="text-indigo-500"> {product.name}</span>
        </p>

        <div className="flex flex-col md:flex-row gap-20 mt-6 items-start md:items-center">
          <div className="flex gap-3 md:w-1/2 items-center">
            <div className="flex flex-col gap-3 items-center">
              {product.image.map((image, index) => (
                <div
                  key={index}
                  onClick={() => setThumbnail(image)}
                  className={`border w-14 h-14 md:w-16 md:h-16 border-gray-500/30 rounded overflow-hidden cursor-pointer flex-shrink-0 ${
                    thumbnail === image ? "ring-2 ring-indigo-400" : ""
                  }`}
                >
                  <img
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="border border-gray-500/30 rounded overflow-hidden w-full md:h-96 flex items-center justify-center">
              <img
                src={thumbnail}
                alt="Selected product"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="text-sm w-full md:w-1/2 flex flex-col gap-3 justify-center px-2 md:px-6 lg:px-8">
            <h1 className="text-3xl font-medium">{product.name}</h1>

            <div className="flex items-center gap-0.5 mt-1">
              {Array(5)
                .fill("")
                .map((_, i) => (
                  <img
                    src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                    className="md:w-4 w-3.5"
                  />
                ))}
              <p className="text-base ml-2">({4})</p>
            </div>

            <div className="mt-6">
              <p className="text-gray-500/70 line-through">
                MRP: {currency}
                {product.price}
              </p>
              <p className="text-2xl font-medium">
                MRP: {currency}
                {product.offerPrice}
              </p>
              <span className="text-gray-500/70">(inclusive of all taxes)</span>
            </div>

            <p className="text-base font-medium mt-6">About Product</p>
            <ul className="list-disc ml-4 text-gray-500/70">
              {product.description.map((desc, index) => (
                <li key={index} style={{ fontSize: 16 }}>
                  {desc}
                </li>
              ))}
            </ul>

            <div className="flex flex-col md:flex-row items-center md:items-stretch mt-10 gap-4 text-base">
              <button
                className="w-full md:w-1/2 py-5 px-3 md:px-4 cursor-pointer font-medium bg-gray-100 text-gray-800/80 hover:bg-gray-200 transition rounded-md"
                style={{ height: 45 }}
                onClick={() => addCart(product._id)}
              >
                Add to Cart
              </button>
              <button
                className="w-full md:w-1/2 py-5 px-3 md:px-4 cursor-pointer font-medium bg-indigo-500 text-white hover:bg-indigo-600 transition rounded-md"
                onClick={() => {
                  addCart(product._id);
                  navigate("/cart");
                }}
              >
                Buy now
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default ProductDetails;
