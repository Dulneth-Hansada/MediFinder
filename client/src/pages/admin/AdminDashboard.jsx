import { useState } from 'react';
import { pharmacies as initial, users, medicines } from '../../api/adminData.js';

function Table({ title, head, rows }) {
  return (
    <div className="card" style={{ marginTop: 20 }}>
      <div className="table-wrap">
        <table className="pt">
          <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r, i) => <tr key={i} aria-label={title}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [pharmacies, setPharmacies] = useState(initial);
  const approve = (id) =>
    setPharmacies((list) => list.map((p) => (p.ph_id === id ? { ...p, registrationStatus: 'approved' } : p)));
  const pending = pharmacies.filter((p) => p.registrationStatus === 'pending').length;

  return (
    <section className="view">
      <div className="wrap">
        <div className="ph">
          <h1>Admin Panel</h1>
          <p>Approve pharmacies and manage users and medicine records. Sample data.</p>
        </div>
        <div className="pt-stats">
          <div className="pt-stat"><small>Total Users</small><b>{users.length}</b></div>
          <div className="pt-stat"><small>Pharmacies</small><b>{pharmacies.length}</b></div>
          <div className="pt-stat"><small>Pending Approval</small><b style={{ color: 'var(--bad)' }}>{pending}</b></div>
        </div>
        <Table title="Pharmacy accounts" head={['Pharmacy', 'City', 'Status', 'Action']}
          rows={pharmacies.map((p) => [p.pharmacyName, p.city, p.registrationStatus,
            p.registrationStatus === 'pending'
              ? <button type="button" className="btn sm" onClick={() => approve(p.ph_id)}>Approve</button>
              : '—'])} />
        <Table title="Users" head={['Name', 'Email', 'Role']} rows={users.map((u) => [u.fullName, u.email, u.role])} />
        <Table title="Medicine records" head={['Medicine', 'Generic', 'Source']}
          rows={medicines.map((m) => [m.medicineName, m.genericName, m.source])} />
      </div>
    </section>
  );
}
