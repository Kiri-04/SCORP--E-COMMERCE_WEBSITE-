import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { ShopContext } from "../context/ShopContext";
import { assets, logos } from "../assets/assets";

import RelatedProducts from "../components/Relatedproducts.jsx";

const Product = () => {
  const { productId } = useParams();

  const { products, currency, addToCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  // ================= FETCH PRODUCT =================

  const fetchProductData = () => {
    products.forEach((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  return productData ? (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
      {/* ================= PRODUCT DATA ================= */}

      <div className="flex gap-12 flex-col sm:flex-row">
        {/* ================= PRODUCT IMAGES ================= */}

        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                alt="product"
                className="w-[24%] sm:w-full sm:mb-3 shrink-0 cursor-pointer"
              />
            ))}
          </div>

          <div className="w-full sm:w-[80%]">
            <img src={image} alt="product" className="w-full h-auto" />
          </div>
        </div>

        {/* ================= PRODUCT INFO ================= */}

        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>

          {/* RATINGS */}

          <div className="flex items-center gap-2 mt-2">
            <img src={logos.star_icon} alt="star" className="w-3 h-3" />
            <img src={logos.star_icon} alt="star" className="w-3 h-3" />
            <img src={logos.star_icon} alt="star" className="w-3 h-3" />
            <img src={logos.star_icon} alt="star" className="w-3 h-3" />
            <img src={logos.half_star_icon} alt="star" className="w-3 h-3" />

            <p className="pl-2">122</p>
          </div>

          {/* PRICE */}

          <p className="mt-5 text-3xl font-medium">
            {currency}
            {productData.price}
          </p>

          {/* DESCRIPTION */}

          <p className="mt-5 text-gray-500 md:w-4/5">
            {productData.description}
          </p>

          {/* SIZE */}
          <p className="mt-5">Select Size</p>

          <div className="flex flex-wrap gap-3 mt-2">
            {productData.sizes?.map((item, index) => (
              <button
                onClick={() => setSize(item)}
                key={index}
                className={`border-2 px-4 py-2 text-sm ${
                  item === size
                    ? "border-blue-300 bg-orange-50"
                    : "border-gray-300 hover:border-blue-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* ADD TO CART */}

          <button
            onClick={() => addToCart(productData._id, size)}
            className="bg-[#2F7BFF] text-white text-sm mt-8 px-10 py-3 hover:bg-[#1F5FD6] transition"
          >
            ADD TO CART
          </button>

          <hr className="mt-8 sm:w-4/5" />

          {/* PRODUCT FEATURES */}

          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original Product</p>
            <p>Free Delivery on orders above $50</p>
            <p>Easy 30-day returns and exchanges</p>
          </div>
        </div>
      </div>

      {/* ================= DESCRIPTION & REVIEWS ================= */}

      <div className="mt-20">
        <div className="flex">
          <b className="border px-5 py-3 text-sm">Description</b>
          <p className="border px-5 py-3 text-sm">Reviews</p>
        </div>

        <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500">
          <p>
            Made from breathable, premium fabrics that feel soft against the skin
Every piece is checked for stitching, fit and finish before it ships
Built to last, so it keeps its shape and color wash after wash
          </p>

          <p>
            "Perfect fit and the linen feels amazing. Looks far more expensive than it is."
"Fast delivery and great packaging. I've already ordered a second shirt."
"The quality is outstanding, and I got compliments the first day I wore it."
          </p>
        </div>
      </div>

      {/* ================= RELATED PRODUCTS ================= */}

      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
      />
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
