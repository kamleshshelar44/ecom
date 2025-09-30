import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../redux/slice/productsSlice';
import ProductCard from '../components/ProductCard';

export default function ProductList() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector(state => state.products);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
  }, [status, dispatch]);

  if (status === 'loading') return <div className="text-center py-10">Loading products...</div>;
  if (status === 'failed') return <div className="text-center py-10 text-red-600">Error: {error}</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
      {items.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
