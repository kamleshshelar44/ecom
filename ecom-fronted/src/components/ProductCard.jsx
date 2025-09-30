import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slice/cartSlice';
import { toast } from 'react-toastify';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`);
  };

  const description =
    product.description.length > 40
      ? product.description.slice(0, 40) + '...'
      : product.description;
  return (
    <div className="border border-gray-200 rounded-lg p-4 transform hover:scale-105 hover:shadow-xl transition duration-300">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover rounded-md mb-4"
      />
      <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-4" title={product.description}>{description}</p>
      <div className="flex justify-between items-center">
        <strong className="text-blue-600 text-lg">₹ {product.price.toFixed(2)}</strong>
        <button
          onClick={handleAddToCart}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow hover:shadow-lg transition duration-300"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
