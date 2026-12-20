import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "$";
  const delivery_fee = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItem, setCartItem] = useState({});
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState("");
  const navigate = useNavigate();

  // ================= ADD TO CART =================

  const addToCart = async (itemId, size) => {
    if (!size) {
      toast.error("Please select a size");
      return;
    }

    let cartData = structuredClone(cartItem);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    setCartItem(cartData);

    if (token) {
      try {
        await axios.post(
          backendUrl + "/api/cart/add",
          { itemId, size },
          { headers: { token } }
        );
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
    }
  };

  // ================= CART COUNT =================

  const getCartCount = () => {
    let totalCount = 0;

    for (const itemId in cartItem) {
      for (const size in cartItem[itemId]) {
        if (cartItem[itemId][size] > 0) {
          totalCount += cartItem[itemId][size];
        }
      }
    }

    return totalCount;
  };

  // ================= UPDATE QUANTITY =================

  const updateQuantity = async (itemId, size, quantity) => {
    let cartData = structuredClone(cartItem);

    if (!cartData[itemId]) return;

    if (quantity <= 0) {
      delete cartData[itemId][size];

      if (Object.keys(cartData[itemId]).length === 0) {
        delete cartData[itemId];
      }
    } else {
      cartData[itemId][size] = quantity;
    }

    setCartItem(cartData);

    if (token) {
      try {
        await axios.post(
          backendUrl + "/api/cart/update",
          { itemId, size, quantity },
          { headers: { token } }
        );
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
    }
  };

  // ================= CART AMOUNT =================

  const getCartAmount = () => {
    let totalAmount = 0;

    for (const itemId in cartItem) {
      const itemInfo = products.find((product) => product._id === itemId);

      if (!itemInfo) continue;

      for (const size in cartItem[itemId]) {
        if (cartItem[itemId][size] > 0) {
          totalAmount += itemInfo.price * cartItem[itemId][size];
        }
      }
    }

    return totalAmount;
  };

  // ================= GET PRODUCTS =================

  const getProductsData = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list");
      if (response.data.success) {
        setProducts(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // ================= GET USER CART =================

  const getUsercart = async (userToken) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/cart/get",
        {},
        { headers: { token: userToken } }
      );
      if (response.data.success) {
        setCartItem(response.data.cartData || {});
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // ================= EFFECTS =================

  useEffect(() => {
    getProductsData();
  }, []);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (!token && savedToken) {
      setToken(savedToken);
      getUsercart(savedToken);
    }
  }, []);

  // ================= CONTEXT VALUE =================

  const value = {
    products,
    currency,
    delivery_fee,

    search,
    setSearch,
    showSearch,
    setShowSearch,

    cartItem,
    setCartItem,

    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,

    navigate,
    backendUrl,
    token,
    setToken,
    getUsercart,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;