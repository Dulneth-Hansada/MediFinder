import { useState } from 'react';
import { sampleStock } from '../../api/stock.js';

const status = (q) => (q <= 0 ? ['Out of stock', 'bad'] : q <= 50 ? ['Low stock', 'warn'] : ['In stock', 'ok']);

function StockRow({ item, onSave, onRemove }) {
  const [price, setPrice] = useState(item.price);
  const [quantity, setQuantity] = useState(item.quantity);
  const [label, tone] = status(item.quantity);
  const save = () => {
    const p = Number(price);
    const q = Number(quantity);
    if (!(p > 0) || !Number.isInteger(q) || q < 0) return window.alert('Enter a price above 0 and a whole quantity of 0 or more.');
    onSave({ ...item, price: p, quantity: q, lastUpdated: new Date().toISOString() });
  };
  return (
    <tr>
      <td><b>{item.medicineName}</b></td>
      <td><input type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} aria-label="Price" /></td>
      <td><input type="number" min="0" value={quantity} onChange={(e) => setQuantity(e.target.value)} aria-label="Quantity" /></td>
      <td><span className={`b ${tone}`}>{label}</span></td>
      <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
        <button type="button" className="btn line sm" onClick={save}>Save</button>{' '}
        <button type="button" className="btn line sm" onClick={onRemove}>Remove</button>
      </td>
    </tr>
  );
}

export default function PortalPage() {
  const [stock, setStock] = useState(sampleStock);
  const listed = stock.filter((s) => s.isListed);
  const update = (next) => setStock((all) => all.map((s) => (s.ps_id === next.ps_id ? next : s)));
  const add = () => {
    const medicineName = window.prompt('Enter medicine name (e.g. Vitamin C 500mg):')?.trim();
    if (medicineName) setStock((all) => [...all, { ps_id: crypto.randomUUID(), medicineName, price: 0, quantity: 0, isListed: true }]);
  };
  return (
    <section className="view">
      <div className="wrap">
        <div className="pt-head">
          <div className="ph" style={{ margin: 0 }}>
            <h1>Pharmacy Portal</h1>
            <p>Uva Care Pharmacy · Badulla. Update stock and prices, then save.</p>
          </div>
          <button type="button" className="btn sm" onClick={add}>+ Add Medicine</button>
        </div>
        <div className="pt-stats">
          <div className="pt-stat"><small>Total Medicines</small><b>{listed.length}</b></div>
          <div className="pt-stat"><small>In Stock</small><b style={{ color: 'var(--ok)' }}>{listed.filter((s) => s.quantity > 50).length}</b></div>
          <div className="pt-stat"><small>Out of Stock / Low</small><b style={{ color: 'var(--bad)' }}>{listed.filter((s) => s.quantity <= 50).length}</b></div>
        </div>
        <div className="card">
          <div className="table-wrap">
            <table className="pt">
              <thead><tr><th>Medicine</th><th>Price (LKR)</th><th>Quantity</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
              <tbody>
                {listed.map((s) => <StockRow key={s.ps_id} item={s} onSave={update} onRemove={() => update({ ...s, isListed: false })} />)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
