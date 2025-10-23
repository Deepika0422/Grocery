import { useParams } from "react-router-dom";
import { AppUseContext } from "../Context/AppContext";
import { categories } from "../assets/images/assets";
import ProductCard from "../components/ProductCard";

const ProductCategory = () => {
  const { products } = AppUseContext();
  const { category } = useParams();

  const searchCategory = categories.find(
    (item) => item.path.toLowerCase() === category
  );
  const filteredProducts = products.filter(
    (item) => item.category.toLowerCase() === category
  );
  return (
    <div className="mt-16 flex flex-col">
      {searchCategory && (
        <div className="flex flex-col items-end w-max">
          <p className="text-2xl font-medium">
            {searchCategory.text.toUpperCase()}
          </p>
          <div
            className="w-16 h-0.5 bg-primary rounded-full"
            style={{ marginBottom: 30 }}
          ></div>
        </div>
      )}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6 mt-6">
          {filteredProducts.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h=[60vh]">
          <p>No products found in this category</p>
        </div>
      )}
    </div>
  );
};

export default ProductCategory;
