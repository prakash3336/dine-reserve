// src/components/TableForm.jsx (New: Form for create/edit table)
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import * as restaurantService from '../services/restaurantService';

function TableForm() {
  const { restaurantId, tableId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    tableNumber: 1,
    seatingCapacity: 2,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (tableId) {
      setLoading(true);
      // Assume getTableById method added to service if needed; for simplicity, fetch all tables and find.
      restaurantService.getTables(restaurantId)
        .then((tables) => {
          const table = tables.find(t => t.id === Number(tableId));
          if (table) {
            setFormData({
              tableNumber: table.tableNumber,
              seatingCapacity: table.seatingCapacity,
            });
          } else {
            setError('Table not found');
          }
        })
        .catch((err) => setError('Failed to load table'))
        .finally(() => setLoading(false));
    }
  }, [restaurantId, tableId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const serviceCall = tableId ? restaurantService.updateTable(restaurantId, tableId, formData) : restaurantService.createTable(restaurantId, formData);
    serviceCall
      .then(() => navigate('/owner-dashboard'))
      .catch((err) => setError('Failed to save table'))
      .finally(() => setLoading(false));
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">{tableId ? 'Edit' : 'Add'} Table</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="tableNumber" type="number" value={formData.tableNumber} onChange={handleChange} min="1" placeholder="Table Number" className="w-full p-2 border rounded" required />
        <input name="seatingCapacity" type="number" value={formData.seatingCapacity} onChange={handleChange} min="1" placeholder="Seating Capacity" className="w-full p-2 border rounded" required />
        <button type="submit" disabled={loading} className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          {loading ? 'Saving...' : tableId ? 'Update' : 'Add'}
        </button>
      </form>
    </div>
  );
}

export default TableForm;