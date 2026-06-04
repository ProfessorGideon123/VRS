import React, { useState, useEffect } from 'react';
import api from '../api';

const StockStatus = () => {
  const [stock, setStock] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    ProductName: '', AvailableQuantity: '', SoldQuantity: '', RemainingQuantity: '',
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => { fetchStock(); }, []);

  const fetchStock = async () => {
    try {
      const res = await api.get('/stock-status');
      setStock(res.data);
    } catch (err) {
      console.error('Failed to fetch stock status:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/stock-status/${editingId}`, formData);
        setMessage({ type: 'success', text: 'Stock status updated successfully' });
      } else {
        await api.post('/stock-status', formData);
        setMessage({ type: 'success', text: 'Stock status added successfully' });
      }
      resetForm();
      fetchStock();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Operation failed' });
    }
  };

  const handleEdit = (item) => {
    setFormData({
      ProductName: item.ProductName,
      AvailableQuantity: item.AvailableQuantity,
      SoldQuantity: item.SoldQuantity,
      RemainingQuantity: item.RemainingQuantity,
    });
    setEditingId(item._id);
    setShowForm(true);
    setDeleteId(null);
    setMessage({ type: '', text: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/stock-status/${id}`);
      setMessage({ type: 'success', text: 'Stock status deleted successfully' });
      setDeleteId(null);
      fetchStock();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to delete record' });
    }
  };

  const resetForm = () => {
    setFormData({ ProductName: '', AvailableQuantity: '', SoldQuantity: '', RemainingQuantity: '' });
    setEditingId(null);
    setShowForm(false);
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
          <h1 className="text-2xl font-semibold text-gray-800">Stock Status</h1>
          <p className="text-gray-500 mt-1">Manage stock status records (Full CRUD)</p>
        </div>
        <button onClick={() => { resetForm(); setShowForm(!showForm); setDeleteId(null); }} className="btn-primary">
          {showForm ? 'Cancel' : '+ Add Stock Record'}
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
          <h3 className="font-medium text-gray-800 mb-1">
            {editingId ? 'Edit Stock Status' : 'Add New Stock Status'}
          </h3>
          <p className="text-sm text-gray-500 mb-5">
            {editingId ? 'Update the stock status details below' : 'Fill in the stock status information below'}
          </p>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                <input type="text" value={formData.ProductName} onChange={(e) => setFormData({ ...formData, ProductName: e.target.value })} className="input-field" placeholder="Laptop HP" required disabled={!!editingId} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Available Quantity</label>
                <input type="number" value={formData.AvailableQuantity} onChange={(e) => setFormData({ ...formData, AvailableQuantity: e.target.value })} className="input-field" placeholder="100" min="0" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sold Quantity</label>
                <input type="number" value={formData.SoldQuantity} onChange={(e) => setFormData({ ...formData, SoldQuantity: e.target.value })} className="input-field" placeholder="30" min="0" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Remaining Quantity</label>
                <input type="number" value={formData.RemainingQuantity} onChange={(e) => setFormData({ ...formData, RemainingQuantity: e.target.value })} className="input-field" placeholder="70" min="0" required />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button type="button" onClick={resetForm} className="btn-secondary">Cancel</button>
              <button type="submit" className="btn-primary">{editingId ? 'Save Changes' : 'Add Record'}</button>
            </div>
          </form>
        </div>
      )}

      <div className="table-container">
        <div className="px-5 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-800">Stock Status Records</h3>
            <span className="text-sm text-gray-500">{stock.length} record{stock.length !== 1 ? 's' : ''}</span>
          </div>
        </div>

        {stock.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header">Product Name</th>
                  <th className="table-header">Available Qty</th>
                  <th className="table-header">Sold Qty</th>
                  <th className="table-header">Remaining Qty</th>
                  <th className="table-header text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {stock.map((s) => (
                  <tr key={s._id} className="hover:bg-gray-50">
                    <td className="table-cell font-medium text-primary-600">{s.ProductName}</td>
                    <td className="table-cell">{s.AvailableQuantity}</td>
                    <td className="table-cell">{s.SoldQuantity}</td>
                    <td className="table-cell">{s.RemainingQuantity}</td>
                    <td className="table-cell text-right">
                      <div className="flex items-center justify-end gap-1">
                        {deleteId === s._id ? (
                          <>
                            <button onClick={() => handleDelete(s._id)} className="p-1.5 text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors" title="Confirm delete">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            </button>
                            <button onClick={() => setDeleteId(null)} className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors" title="Cancel">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                          </>
                        ) : (
                          <>
                            <button onClick={() => handleEdit(s)} className="p-1.5 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="Edit">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                            </button>
                            <button onClick={() => setDeleteId(s._id)} className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-12 text-center">
            <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p className="text-gray-500 text-sm">No stock status records yet</p>
            <p className="text-gray-400 text-xs mt-1">Click "Add Stock Record" above to create one</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StockStatus;
