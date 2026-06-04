import React, { useState, useEffect } from 'react';
import api from '../api';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    ProductName: '', Category: '', Quantity: '', UnitPrice: '', TotalPrice: '',
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/products', formData);
      setMessage({ type: 'success', text: 'Product added successfully' });
      setFormData({ ProductName: '', Category: '', Quantity: '', UnitPrice: '', TotalPrice: '' });
      setShowForm(false);
      fetchProducts();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Operation failed' });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Products</h1>
          <p className="text-gray-500 mt-1">Manage product inventory (Insert only)</p>
        </div>
        <button onClick={() => { setShowForm(!showForm); setMessage({ type: '', text: '' }); }} className="btn-primary">
          {showForm ? 'Cancel' : '+ Add Product'}
        </button>
      </div>

      {message.text && (
        <div className={`mb-4 p-3 rounded-lg text-sm ${
          message.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {message.text}
        </div>
      )}

      {showForm && (
        <div className="card p-6 mb-6 border-l-4 border-l-primary-500">
          <h3 className="font-medium text-gray-800 mb-1">Add New Product</h3>
          <p className="text-sm text-gray-500 mb-5">Fill in the product details below</p>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                <input type="text" value={formData.ProductName} onChange={(e) => setFormData({ ...formData, ProductName: e.target.value })} className="input-field" placeholder="Laptop HP" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input type="text" value={formData.Category} onChange={(e) => setFormData({ ...formData, Category: e.target.value })} className="input-field" placeholder="Electronics" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                <input type="number" value={formData.Quantity} onChange={(e) => setFormData({ ...formData, Quantity: e.target.value })} className="input-field" placeholder="50" min="0" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Unit Price (RWF)</label>
                <input type="number" value={formData.UnitPrice} onChange={(e) => setFormData({ ...formData, UnitPrice: e.target.value })} className="input-field" placeholder="850000" min="0" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Total Price (RWF)</label>
                <input type="number" value={formData.TotalPrice} onChange={(e) => setFormData({ ...formData, TotalPrice: e.target.value })} className="input-field" placeholder="42500000" min="0" required />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
              <button type="submit" className="btn-primary">Add Product</button>
            </div>
          </form>
        </div>
      )}

      <div className="table-container">
        <div className="px-5 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-800">Product List</h3>
            <span className="text-sm text-gray-500">{products.length} product{products.length !== 1 ? 's' : ''}</span>
          </div>
        </div>

        {products.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header">Product Name</th>
                  <th className="table-header">Category</th>
                  <th className="table-header">Quantity</th>
                  <th className="table-header">Unit Price</th>
                  <th className="table-header">Total Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((p) => (
                  <tr key={p._id} className="hover:bg-gray-50">
                    <td className="table-cell font-medium text-primary-600">{p.ProductName}</td>
                    <td className="table-cell">{p.Category}</td>
                    <td className="table-cell">{p.Quantity}</td>
                    <td className="table-cell">{p.UnitPrice?.toLocaleString()}</td>
                    <td className="table-cell">{p.TotalPrice?.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-12 text-center">
            <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <p className="text-gray-500 text-sm">No products yet</p>
            <p className="text-gray-400 text-xs mt-1">Click "Add Product" above to create one</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
