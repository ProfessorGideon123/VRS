import React, { useState } from 'react';
import api from '../api';

const Reports = () => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [salesReport, setSalesReport] = useState(null);
  const [stockReport, setStockReport] = useState(null);
  const [loading, setLoading] = useState({ sales: false, stock: false });
  const [error, setError] = useState({ sales: '', stock: '' });

  const fetchDailySales = async () => {
    setLoading({ ...loading, sales: true });
    setError({ ...error, sales: '' });
    try {
      const res = await api.get(`/reports/daily-sales?date=${date}`);
      setSalesReport(res.data);
    } catch (err) {
      setError({ ...error, sales: 'Failed to fetch sales report' });
    } finally {
      setLoading({ ...loading, sales: false });
    }
  };

  const fetchDailyStock = async () => {
    setLoading({ ...loading, stock: true });
    setError({ ...error, stock: '' });
    try {
      const res = await api.get('/reports/daily-stock');
      setStockReport(res.data);
    } catch (err) {
      setError({ ...error, stock: 'Failed to fetch stock report' });
    } finally {
      setLoading({ ...loading, stock: false });
    }
  };

  const printReport = () => {
    window.print();
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Reports</h1>
          <p className="text-gray-500 mt-1">Daily sales and stock status reports</p>
        </div>
        <button onClick={printReport} className="btn-primary flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Print Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="font-medium text-gray-800 mb-4">Daily Sales Report</h3>
          <div className="flex items-center gap-3 mb-4">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input-field flex-1" />
            <button onClick={fetchDailySales} disabled={loading.sales} className="btn-primary">
              {loading.sales ? 'Loading...' : 'Generate'}
            </button>
          </div>

          {error.sales && (
            <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm mb-4">{error.sales}</div>
          )}

          {salesReport && (
            <div>
              <p className="text-sm text-gray-500 mb-3">Date: {salesReport.date} | {salesReport.count} sale{salesReport.count !== 1 ? 's' : ''}</p>
              {salesReport.records.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr>
                        <th className="text-left px-3 py-2 font-semibold text-gray-600 bg-gray-50">Product</th>
                        <th className="text-left px-3 py-2 font-semibold text-gray-600 bg-gray-50">Qty</th>
                        <th className="text-left px-3 py-2 font-semibold text-gray-600 bg-gray-50">Unit Price</th>
                        <th className="text-left px-3 py-2 font-semibold text-gray-600 bg-gray-50">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {salesReport.records.map((s) => (
                        <tr key={s._id} className="hover:bg-gray-50">
                          <td className="px-3 py-2 text-primary-600 font-medium">{s.ProductName}</td>
                          <td className="px-3 py-2">{s.SoldQuantity}</td>
                          <td className="px-3 py-2">{s.SoldUnitPrice?.toLocaleString()}</td>
                          <td className="px-3 py-2">{s.SoldTotalPrice?.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-400 text-sm py-4 text-center">No sales for this date</p>
              )}
            </div>
          )}
        </div>

        <div className="card p-6">
          <h3 className="font-medium text-gray-800 mb-4">Daily Stock Status Report</h3>
          <button onClick={fetchDailyStock} disabled={loading.stock} className="btn-primary mb-4">
            {loading.stock ? 'Loading...' : 'Generate Stock Report'}
          </button>

          {error.stock && (
            <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm mb-4">{error.stock}</div>
          )}

          {stockReport && (
            <div>
              <p className="text-sm text-gray-500 mb-3">{stockReport.count} product{stockReport.count !== 1 ? 's' : ''}</p>
              {stockReport.records.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr>
                        <th className="text-left px-3 py-2 font-semibold text-gray-600 bg-gray-50">Product Name</th>
                        <th className="text-left px-3 py-2 font-semibold text-gray-600 bg-gray-50">Stored Qty</th>
                        <th className="text-left px-3 py-2 font-semibold text-gray-600 bg-gray-50">Sold Qty</th>
                        <th className="text-left px-3 py-2 font-semibold text-gray-600 bg-gray-50">Remaining Qty</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {stockReport.records.map((r, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-3 py-2 text-primary-600 font-medium">{r.ProductName}</td>
                          <td className="px-3 py-2">{r.StoredQuantity}</td>
                          <td className="px-3 py-2">{r.SoldQuantity}</td>
                          <td className="px-3 py-2">{r.RemainingQuantity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-400 text-sm py-4 text-center">No stock data available</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
