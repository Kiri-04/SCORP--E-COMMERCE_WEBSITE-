import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets, logos } from "../assets/assets";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";

const Cart = () => {
  const { products, currency, cartItem, updateQuantity, navigate } =
    useContext(ShopContext);

  const [cartData, setCartData] = useState([]);

  // ================= PREPARE CART DATA =================
  
  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      for (const itemId in cartItem) {
        for (const size in cartItem[itemId]) {
          if (cartItem[itemId][size] > 0) {
            tempData.push({
              _id: itemId,
              size,
              quantity: cartItem[itemId][size],
            });
          }
        }
      }
      setCartData(tempData);
    }
  }, [cartItem, products]);

  return (
    <div className="border-t pt-14 pb-16 px-4 sm:px-[5vw] lg:px-[7vw]">
      {/* TITLE */}

      <div className="text-2xl mb-3">
        <Title text1={"Your"} text2={"Cart"} />
      </div>

      {/* CART ITEMS */}

      <div>
        {cartData.map((item, index) => {
          const productData = products.find(
            (product) => product._id === item._id,
          );

          if (!productData) return null;

          return (
            <div
              key={index}
              className="py-4 border-t border-b text-gray-600 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4"
            >
              {/* PRODUCT INFORMATION */}

              <div className="flex items-start gap-6">
                <img
                  className="w-16 sm:w-20"
                  src={productData.image[0]}
                  alt={productData.name}
                />

                <div>
                  <p className="text-xs sm:text-lg font-medium">
                    {productData.name}
                  </p>

                  <div className="flex items-center gap-5 mt-2">
                    <p>
                      {currency}
                      {productData.price}
                    </p>

                    <p className="px-2 sm:px-3 sm:py-1 border bg-slate-50">
                      {item.size}
                    </p>
                  </div>
                </div>
              </div>

              {/* QUANTITY */}

              <input
                onChange={(e) => {
                  const value = e.target.value;

                  if (value === "" || value === "0") {
                    return;
                  }

                  updateQuantity(item._id, item.size, Number(value));
                }}
                className="border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1"
                type="number"
                min={1}
                defaultValue={item.quantity}
              />

              {/* DELETE */}

              <img
                onClick={() => updateQuantity(item._id, item.size, 0)}
                className="w-4 mr-4 sm:w-5 cursor-pointer"
                src={logos.bin}
                alt="Delete"
              />
            </div>
          );
        })}

        {/* CART TOTAL + CHECKOUT */}

        <div className="flex justify-end my-16">
          <div className="w-full sm:w-112.5">
            <CartTotal />

            <div className="w-full text-end">
              <button
                onClick={() => navigate("/place-order")}
                className="bg-[#2F7BFF] text-white text-sm mt-8 px-10 py-3 hover:bg-[#1F5FD6] transition"
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
