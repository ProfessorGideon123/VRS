import React, { useState, useEffect } from 'react';
import api from '../api';

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    ProductName: '', SoldQuantity: '', SoldUnitPrice: '', SoldTotalPrice: '', SalesDate: new Date().toISOString().split('T')[0],
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => { fetchSales(); }, []);

  const fetchSales = async () => {
    try {
      const res = await api.get('/sales');
      setSales(res.data);
    } catch (err) {
      console.error('Failed to fetch sales:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/sales', formData);
      setMessage({ type: 'success', text: 'Sale recorded successfully' });
      setFormData({ ProductName: '', SoldQuantity: '', SoldUnitPrice: '', SoldTotalPrice: '', SalesDate: new Date().toISOString().split('T')[0] });
      setShowForm(false);
      fetchSales();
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
          <h1 className="text-2xl font-semibold text-gray-800">Sales</h1>
          <p className="text-gray-500 mt-1">Record sales transactions (Insert only)</p>
        </div>
        <button onClick={() => { setShowForm(!showForm); setMessage({ type: '', text: '' }); }} className="btn-primary">
          {showForm ? 'Cancel' : '+ Record Sale'}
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
          <h3 className="font-medium text-gray-800 mb-1">Record New Sale</h3>
          <p className="text-sm text-gray-500 mb-5">Fill in the sale details below</p>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                <input type="text" value={formData.ProductName} onChange={(e) => setFormData({ ...formData, ProductName: e.target.value })} className="input-field" placeholder="Laptop HP" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sold Quantity</label>
                <input type="number" value={formData.SoldQuantity} onChange={(e) => setFormData({ ...formData, SoldQuantity: e.target.value })} className="input-field" placeholder="5" min="1" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sold Unit Price (RWF)</label>
                <input type="number" value={formData.SoldUnitPrice} onChange={(e) => setFormData({ ...formData, SoldUnitPrice: e.target.value })} className="input-field" placeholder="850000" min="0" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sold Total Price (RWF)</label>
                <input type="number" value={formData.SoldTotalPrice} onChange={(e) => setFormData({ ...formData, SoldTotalPrice: e.target.value })} className="input-field" placeholder="4250000" min="0" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sales Date</label>
                <input type="date" value={formData.SalesDate} onChange={(e) => setFormData({ ...formData, SalesDate: e.target.value })} className="input-field" required />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
              <button type="submit" className="btn-primary">Record Sale</button>
            </div>
          </form>
        </div>
      )}

      <div className="table-container">
        <div className="px-5 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-800">Sales Records</h3>
            <span className="text-sm text-gray-500">{sales.length} record{sales.length !== 1 ? 's' : ''}</span>
          </div>
        </div>

        {sales.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header">Product Name</th>
                  <th className="table-header">Sold Qty</th>
                  <th className="table-header">Unit Price</th>
                  <th className="table-header">Total Price</th>
                  <th className="table-header">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sales.map((s) => (
                  <tr key={s._id} className="hover:bg-gray-50">
                    <td className="table-cell font-medium text-primary-600">{s.ProductName}</td>
                    <td className="table-cell">{s.SoldQuantity}</td>
                    <td className="table-cell">{s.SoldUnitPrice?.toLocaleString()}</td>
                    <td className="table-cell">{s.SoldTotalPrice?.toLocaleString()}</td>
                    <td className="table-cell text-sm text-gray-500">{new Date(s.SalesDate || s.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-12 text-center">
            <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            <p className="text-gray-500 text-sm">No sales recorded yet</p>
            <p className="text-gray-400 text-xs mt-1">Click "Record Sale" above to create one</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sales;
