import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { logos } from "../assets/assets";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";

// ignore capitals and spaces, so "Top Wear", "Topwear" and "top wear" all match
const normalize = (s) => (s || "").toLowerCase().replace(/\s+/g, "");

const categoryOptions = ["Men", "Women", "Kids"];
const subCategoryOptions = ["Top Wear", "Bottom Wear", "Office Wear", "Full Set"];

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);

  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);

  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);

  const [sortType, setSortType] = useState("relevant");

  const toggleCategory = (e) => {
    const value = e.target.value;
    setCategory((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const toggleSubCategory = (e) => {
    const value = e.target.value;
    setSubCategory((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const applyFilter = () => {
    let productsCopy = [...products];

    // SEARCH
    if (showSearch && search) {
      productsCopy = productsCopy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // CATEGORY
    if (category.length > 0) {
      const wanted = category.map(normalize);
      productsCopy = productsCopy.filter((item) =>
        wanted.includes(normalize(item.category))
      );
    }

    // SUB CATEGORY
    if (subCategory.length > 0) {
      const wanted = subCategory.map(normalize);
      productsCopy = productsCopy.filter((item) =>
        wanted.includes(normalize(item.subCategory))
      );
    }

    // SORT
    if (sortType === "low-high") {
      productsCopy.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
      productsCopy.sort((a, b) => b.price - a.price);
    }

    setFilterProducts(productsCopy);
  };

  useEffect(() => {
    applyFilter();
  }, [products, category, subCategory, sortType, search, showSearch]);

  return (
    <div className="flex flex-col sm:flex-row gap-10 pt-10 border-t">
      {/* LEFT FILTER */}
      <div className="min-w-60">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 text-xl flex items-center cursor-pointer gap-2 text-black"
        >
          FILTERS
          <img
            className={`h-3 sm:hidden ${showFilter ? "rotate-90" : ""}`}
            src={logos.dropdown}
            alt="dropdown"
          />
        </p>

        {/* CATEGORY */}
        <div
          className={`border border-black pl-5 py-3 mt-6 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm text-black font-medium">CATEGORIES</p>

          <div className="flex flex-col gap-2 text-sm font-light text-black">
            {categoryOptions.map((option) => (
              <label key={option} className="flex gap-2">
                <input type="checkbox" value={option} onChange={toggleCategory} />
                {option}
              </label>
            ))}
          </div>
        </div>

        {/* SUB CATEGORY */}
        <div
          className={`border border-black pl-5 py-3 mt-5 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm text-black font-medium">TYPE</p>

          <div className="flex flex-col gap-2 text-sm font-light text-black">
            {subCategoryOptions.map((option) => (
              <label key={option} className="flex gap-2">
                <input
                  type="checkbox"
                  value={option}
                  onChange={toggleSubCategory}
                />
                {option}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={"ALL"} text2={"COLLECTIONS"} />

          <select
            className="border-2 border-black text-black text-sm px-2"
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/* PRODUCTS */}
        {filterProducts.length === 0 ? (
          <p className="py-10 text-center text-gray-500">No products found</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 gap-y-8">
            {filterProducts.map((item) => (
              <ProductItem
                key={item._id}
                id={item._id}
                image={item.image}
                name={item.name}
                price={item.price}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;