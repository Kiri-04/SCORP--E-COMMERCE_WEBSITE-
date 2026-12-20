import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";

const Order = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);

  const [orderData, setOrderData] = useState([]);

  const loadOrderData = async () => {
  try {
    if (!token) {
      console.log("No token yet");
      return;
    }

    const response = await axios.post(
      backendUrl + "/api/order/userorders",
      {},
      { headers: { token } }
    );

    console.log("userorders response:", response.data);

    if (response.data.success) {
      const allOrdersItem = [];

      response.data.orders.forEach((order) => {
        order.items.forEach((item) => {
          allOrdersItem.push({
            ...item,
            status: order.status,
            payment: order.payment,
            paymentMethod: order.paymentMethod,
            date: order.date,
          });
        });
      });

      setOrderData(allOrdersItem.reverse());
    } else {
      toast.error(response.data.message);
    }
  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
};

  useEffect(() => {
    loadOrderData();
  }, [token]);

  return (
    <div className="border-t pt-16">
      <div className="text-2xl">
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      <div>
        {orderData.length === 0 && (
          <p className="py-10 text-center text-gray-500">No orders yet</p>
        )}

        {orderData.map((item, index) => (
          <div
            key={index}
            className="py-4 border-t border-b text-gray-600 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            {/* PRODUCT IMAGE */}
            <div className="flex items-start gap-6 text-sm">
              <img
                className="w-16 sm:w-20"
                src={item.image?.[0]}
                alt={item.name}
              />
            </div>

            {/* PRODUCT DETAILS */}
            <div>
              <p className="sm:text-base font-medium">{item.name}</p>

              <div className="flex items-center gap-3 mt-2 text-base">
                <p>
                  {currency}
                  {item.price}
                </p>
                <p>Quantity: {item.quantity}</p>
                <p>Size: {item.size}</p>
              </div>

              <p className="mt-1">
                Date: {new Date(item.date).toDateString()}
              </p>
              <p className="mt-1">Payment Method: {item.paymentMethod}</p>
            </div>

            {/* ORDER STATUS */}
            <div className="md:w-1/2 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <p className="min-w-2 h-2 rounded-full bg-green-500"></p>
                <p className="text-sm md:text-base">{item.status}</p>
              </div>

              <button
                onClick={loadOrderData}
                className="border px-4 py-2 text-sm font-medium rounded-sm"
              >
                Track Order
              </button>
            
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Order;