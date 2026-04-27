import React, { useState } from 'react'
import SearchFilter from '../Components/SearchFilter'
import CategoryFilter from '../Components/CategoryFilter'
import { useCart } from '../Context/CartContext'
import ProductCard from '../Components/ProductCard'

const ProductList = () => {
  const { product } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");

  const filterProducts = product.filter((product) => {
    const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCat = selectedCat === "All" || product.category === selectedCat;

    return matchSearch && matchesCat;
  });
  return (
    <>
      <div className="container mx-auto px-4 md:px-8 pt-8 ">
        <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <CategoryFilter selectedCat={selectedCat} setSelectedCat={setSelectedCat} />
        <h2 className='text-2xl font-extrabold mx-auto px-4 md:px-8 pt-4'>Featured Gear({product.length} Items)</h2>
        <div className='grid  mt-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-center items-center'>
          {filterProducts.map((p, index) => <ProductCard key={index} product={p} />)}
        </div>
      </div>
    </>
  );
};

export default ProductList
